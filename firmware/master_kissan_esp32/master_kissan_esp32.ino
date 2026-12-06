/*
 * ============================================================================
 * MASTER KISSAN | ESP32 DevKit V1 Agricultural Telemetry Firmware
 * ============================================================================
 * Hardware:
 *   - Board: ESP32 DevKit V1
 *   - Capacitive Soil Moisture Sensor v1.2 / v2.0 -> GPIO 34 (ADC1_CH6)
 *     (Using ADC1 is critical on ESP32 because ADC2 cannot be used with Wi-Fi)
 *   - BH1750 Ambient Light Sensor (I2C) -> Configurable SDA/SCL (Default 21/22)
 *     Supports both I2C addresses: 0x23 (ADDR=LOW) and 0x5C (ADDR=HIGH).
 *     If BH1750 is disconnected/faulty, firmware automatically sends
 *     light_lux = null and light_source = "open_meteo_fallback", while continuing
 *     to probe I2C on every cycle so plugging in a working BH1750 later switches
 *     to real lux measurements automatically with zero code changes.
 *
 * Security:
 *   - Uses ONLY the Supabase Publishable/Anon Key (protected by RLS).
 *   - NEVER place the Supabase service_role key in firmware.
 * ============================================================================
 */

#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <HTTPClient.h>
#include <Wire.h>
#include <time.h>

// ============================================================================
// 1. USER CONFIGURATION (Replace placeholders before flashing)
// ============================================================================
const char* WIFI_SSID         = "YOUR_WIFI_SSID";
const char* WIFI_PASSWORD     = "YOUR_WIFI_PASSWORD";

// Example: "https://abcdefghijklmno.supabase.co" (no trailing slash)
const char* SUPABASE_URL      = "https://YOUR_PROJECT_REF.supabase.co";
// Public anon/publishable key ONLY — never use service_role key
const char* SUPABASE_ANON_KEY = "YOUR_SUPABASE_PUBLISHABLE_ANON_KEY";
// Must match an active demo device_id registered in public.devices
const char* DEVICE_ID         = "esp32-field-01";

// ============================================================================
// 2. PIN & SENSOR CALIBRATION CONFIGURATION
// ============================================================================
const int SOIL_ADC_PIN        = 34;     // GPIO 34 (ADC1 input-only, Wi-Fi safe)
const int I2C_SDA_PIN         = 21;     // Configurable I2C SDA pin
const int I2C_SCL_PIN         = 22;     // Configurable I2C SCL pin

// Capacitive Soil Moisture Calibration (User's empirical observations)
// - 4095 = sensor exposed to air (handled cleanly as 0% without error)
// - 4075 = very dry soil
// - 2400 = wet enough for Tulsi (~77% calibrated scale)
// - 2000 = very wet soil in Wheat plantation (~95% calibrated scale)
// - 1900 = saturated wet floor (100%)
const int SOIL_AIR_THRESHOLD  = 4090;   // Above this is air-exposed
const int SOIL_DRY_RAW        = 4075;   // 0% calibrated dry baseline
const int SOIL_WET_RAW        = 1900;   // 100% calibrated wet baseline

// Sampling & Smoothing
const int   ADC_SAMPLES       = 15;     // Burst sample count for noise rejection
const float EMA_ALPHA         = 0.35f;  // Exponential smoothing factor (0.1 - 0.5)
const unsigned long SEND_INTERVAL_MS = 30000UL; // 30 seconds

// BH1750 I2C Addresses & Commands
const uint8_t BH1750_ADDR_LOW  = 0x23;
const uint8_t BH1750_ADDR_HIGH = 0x5C;
const uint8_t BH1750_POWER_ON  = 0x01;
const uint8_t BH1750_RESET     = 0x07;
const uint8_t BH1750_CONT_HRES = 0x10;  // Continuous High Resolution Mode (1 lx)

// ============================================================================
// 3. RUNTIME STATE
// ============================================================================
unsigned long lastSendMs      = 0;
unsigned long lastWifiAttempt = 0;
bool          hasEmaBaseline  = false;
float         smoothedRaw     = 0.0f;
uint8_t       activeBh1750Addr = 0;     // 0 = unavailable/not detected

// ============================================================================
// 4. WIFI & TIME HELPERS
// ============================================================================
void ensureWiFiConnected() {
  if (WiFi.status() == WL_CONNECTED) return;

  unsigned long now = millis();
  if (now - lastWifiAttempt < 5000UL && lastWifiAttempt != 0) return;
  lastWifiAttempt = now;

  Serial.printf("[WiFi] Connecting to %s...\n", WIFI_SSID);
  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);

  unsigned long startWait = millis();
  while (WiFi.status() != WL_CONNECTED && (millis() - startWait) < 12000UL) {
    delay(250);
    Serial.print(".");
  }
  Serial.println();

  if (WiFi.status() == WL_CONNECTED) {
    Serial.print("[WiFi] Connected. IP: ");
    Serial.println(WiFi.localIP());
    // Sync UTC time via NTP for serial diagnostics
    configTime(0, 0, "pool.ntp.org", "time.nist.gov");
  } else {
    Serial.println("[WiFi] Connection attempt timed out; will retry.");
  }
}

// ============================================================================
// 5. SOIL MOISTURE READING & CALIBRATION
// ============================================================================
int readTrimmedSoilAdc() {
  int readings[ADC_SAMPLES];
  for (int i = 0; i < ADC_SAMPLES; i++) {
    readings[i] = analogRead(SOIL_ADC_PIN);
    delay(15);
  }

  // Simple insertion sort to compute trimmed mean (drop top 2 & bottom 2 outliers)
  for (int i = 1; i < ADC_SAMPLES; i++) {
    int key = readings[i];
    int j = i - 1;
    while (j >= 0 && readings[j] > key) {
      readings[j + 1] = readings[j];
      j--;
    }
    readings[j + 1] = key;
  }

  long sum = 0;
  int count = 0;
  for (int i = 2; i < ADC_SAMPLES - 2; i++) {
    sum += readings[i];
    count++;
  }
  return (int)(sum / count);
}

float calibrateSoilMoisturePercent(float rawValue) {
  if (rawValue >= (float)SOIL_AIR_THRESHOLD) {
    return 0.0f; // Exposed to air -> clean 0.00% without error
  }
  float pct = ((float)SOIL_DRY_RAW - rawValue) / (float)(SOIL_DRY_RAW - SOIL_WET_RAW) * 100.0f;
  if (pct < 0.0f) pct = 0.0f;
  if (pct > 100.0f) pct = 100.0f;
  return pct;
}

// ============================================================================
// 6. BH1750 AUTO-DETECTION & LUX MEASUREMENT (0x23 & 0x5C)
// ============================================================================
bool initBh1750At(uint8_t addr) {
  Wire.beginTransmission(addr);
  Wire.write(BH1750_POWER_ON);
  if (Wire.endTransmission() != 0) return false;

  delay(10);
  Wire.beginTransmission(addr);
  Wire.write(BH1750_CONT_HRES);
  if (Wire.endTransmission() != 0) return false;

  delay(180); // Wait for first high-resolution measurement (~120-180ms)
  return true;
}

uint8_t detectBh1750() {
  if (initBh1750At(BH1750_ADDR_LOW))  return BH1750_ADDR_LOW;
  if (initBh1750At(BH1750_ADDR_HIGH)) return BH1750_ADDR_HIGH;
  return 0;
}

bool readBh1750Lux(float& outLux) {
  // Re-probe if previously unavailable (enables plug-and-play replacement)
  if (activeBh1750Addr == 0) {
    activeBh1750Addr = detectBh1750();
    if (activeBh1750Addr == 0) {
      return false;
    }
    Serial.printf("[BH1750] Sensor detected at I2C 0x%02X\n", activeBh1750Addr);
  }

  // Verify sensor is still responsive
  Wire.beginTransmission(activeBh1750Addr);
  if (Wire.endTransmission() != 0) {
    Serial.println("[BH1750] Sensor lost connection; switching to fallback.");
    activeBh1750Addr = 0;
    return false;
  }

  uint8_t bytesRead = Wire.requestFrom(activeBh1750Addr, (uint8_t)2);
  if (bytesRead != 2) {
    activeBh1750Addr = 0;
    return false;
  }

  uint16_t raw = ((uint16_t)Wire.read() << 8) | (uint16_t)Wire.read();
  float lux = (float)raw / 1.2f;
  if (isnan(lux) || lux < 0.0f || lux > 150000.0f) {
    return false;
  }

  outLux = lux;
  return true;
}

// ============================================================================
// 7. SUPABASE HTTPS INGESTION
// ============================================================================
bool sendReadingToSupabase(int soilRaw, float soilMoisture, bool hasLux, float luxValue) {
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("[HTTP] Skipping upload: Wi-Fi disconnected.");
    return false;
  }

  WiFiClientSecure client;
  // For prototype simplicity; for strict production pin the Supabase root CA cert
  client.setInsecure();

  HTTPClient http;
  String endpoint = String(SUPABASE_URL) + "/rest/v1/sensor_readings";

  if (!http.begin(client, endpoint)) {
    Serial.println("[HTTP] Failed to initialize HTTPS client.");
    return false;
  }

  http.setTimeout(10000);
  http.addHeader("Content-Type", "application/json");
  http.addHeader("apikey", SUPABASE_ANON_KEY);
  if (String(SUPABASE_ANON_KEY).startsWith("eyJ")) {
    http.addHeader("Authorization", String("Bearer ") + SUPABASE_ANON_KEY);
  }
  http.addHeader("Prefer", "return=minimal");

  String lightLuxJson = hasLux ? String(luxValue, 2) : "null";
  String lightSource  = hasLux ? "bh1750" : "open_meteo_fallback";

  String payload = "{";
  payload += "\"device_id\":\"" + String(DEVICE_ID) + "\",";
  payload += "\"soil_raw\":" + String(soilRaw) + ",";
  payload += "\"soil_moisture\":" + String(soilMoisture, 2) + ",";
  payload += "\"light_lux\":" + lightLuxJson + ",";
  payload += "\"light_source\":\"" + lightSource + "\",";
  payload += "\"is_simulated\":false";
  payload += "}";

  int httpCode = http.POST(payload);
  String responseBody = http.getString();
  http.end();

  if (httpCode >= 200 && httpCode < 300) {
    Serial.printf("[Supabase] OK (%d) | Payload: %s\n", httpCode, payload.c_str());
    return true;
  } else {
    Serial.printf("[Supabase] Error (%d): %s\n", httpCode, responseBody.c_str());
    return false;
  }
}

// ============================================================================
// 8. ARDUINO LIFECYCLE
// ============================================================================
void setup() {
  Serial.begin(115200);
  delay(400);
  Serial.println("\n=== Master Kissan ESP32 Telemetry Node ===");

  // Configure ADC resolution & attenuation for 0 - ~3.3V capacitive output
  analogReadResolution(12);
  analogSetPinAttenuation(SOIL_ADC_PIN, ADC_11db);

  // Initialize I2C on configurable pins
  Wire.begin(I2C_SDA_PIN, I2C_SCL_PIN);
  activeBh1750Addr = detectBh1750();
  if (activeBh1750Addr != 0) {
    Serial.printf("[BH1750] Initialized at 0x%02X\n", activeBh1750Addr);
  } else {
    Serial.println("[BH1750] Not detected. Running with Open-Meteo sunrise/sunset fallback.");
  }

  ensureWiFiConnected();
  // Trigger first reading immediately after boot
  lastSendMs = millis() - SEND_INTERVAL_MS;
}

void loop() {
  ensureWiFiConnected();

  unsigned long now = millis();
  if ((unsigned long)(now - lastSendMs) >= SEND_INTERVAL_MS) {
    lastSendMs = now;

    int rawBurst = readTrimmedSoilAdc();
    if (rawBurst < 0 || rawBurst > 4095) {
      Serial.println("[Soil] Invalid ADC sample; skipping cycle.");
      return;
    }

    // Apply EMA smoothing without hiding sharp irrigation jumps
    if (!hasEmaBaseline || abs((float)rawBurst - smoothedRaw) > 350.0f) {
      smoothedRaw = (float)rawBurst;
      hasEmaBaseline = true;
    } else {
      smoothedRaw = (EMA_ALPHA * (float)rawBurst) + ((1.0f - EMA_ALPHA) * smoothedRaw);
    }

    int finalRaw = constrain((int)round(smoothedRaw), 0, 4095);
    float moisturePct = calibrateSoilMoisturePercent((float)finalRaw);

    float lux = 0.0f;
    bool hasLux = readBh1750Lux(lux);

    sendReadingToSupabase(finalRaw, moisturePct, hasLux, lux);
  }

  delay(100);
}
