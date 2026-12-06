# Master Kissan | Agricultural IoT Monitoring Dashboard

**Master Kissan** is a real-time agricultural telemetry and weather intelligence web application built for an ESP32 DevKit V1 prototype, Supabase PostgreSQL backend, Open-Meteo meteorological & air-quality APIs, and Vercel deployment.

```
ESP32 DevKit V1 (Wi-Fi) ──HTTPS POST──▶ Supabase (PostgreSQL + RLS) ──▶ Master Kissan Web App (Vercel)
                                                                              ▲
                                                      Open-Meteo Weather/AQI ─┘
```

---

## 1. Key Capabilities

- **Calibrated Capacitive Soil Moisture**: Converts ESP32 GPIO 34 ADC readings using empirical calibration anchors (`4095` air-exposed handled cleanly as `0%` without false errors, `4075` very dry, `2400` Tulsi wet, `2000` Wheat very wet), applies jitter smoothing without hiding irrigation jumps, and provides crop-specific recommendations for **Tulsi** (*Ocimum tenuiflorum*) and **Wheat** (*Triticum aestivum*).
- **Automatic BH1750 / Open-Meteo Day-Night Fallback**: Supports BH1750 I2C addresses `0x23` and `0x5C` on configurable SDA/SCL pins. When the BH1750 is unavailable, the dashboard automatically uses Open-Meteo sunrise and sunset times for the selected location and switches to live lux readings automatically as soon as a working BH1750 is connected.
- **6-Day Progressive History & CSV Export**: Displays a realistic 6-day simulated baseline (`is_simulated = true`) that is progressively replaced bucket-by-bucket by permanent ESP32 readings (`is_simulated = false`), plus daily min/avg/max summaries and CSV export.
- **Open-Meteo Weather & Air Quality**: Supports village/city/PIN code search and browser geolocation, showing temperature, feels-like temperature, humidity, US/European AQI, pollutants (PM2.5, PM10, NO₂, O₃, SO₂, CO), rain probability, precipitation, wind speed & direction, pressure, UV index, sunrise/sunset, 24-hour trends, and 7-day forecasts with 15-minute caching.
- **Full Multilingual Interface**: Complete user-facing translations in **English**, **Hindi (हिन्दी)**, and **Punjabi (ਪੰਜਾਬੀ)**.
- **Embeddable Architecture**: `MasterKissanDashboard` (`src/components/MasterKissanDashboard.tsx`) is decoupled from any parent portal and accepts optional `deviceId` and `embedded` props.

---

## 2. Required Environment Variables

Create a `.env` file locally (or configure in Vercel Project Settings → Environment Variables):

```bash
VITE_SUPABASE_URL="https://YOUR_PROJECT_REF.supabase.co"
VITE_SUPABASE_ANON_KEY="YOUR_SUPABASE_PUBLISHABLE_ANON_KEY"
VITE_DEFAULT_DEVICE_ID="esp32-field-01"
VITE_DEFAULT_LAT="30.9010"
VITE_DEFAULT_LON="75.8573"
VITE_DEFAULT_LOCATION_NAME="Ludhiana, Punjab"
```

> **Security Rule:** Only use the Supabase **publishable/anon key** in `VITE_SUPABASE_ANON_KEY` and ESP32 firmware. **Never** expose the `service_role` key in frontend code, `.env` `VITE_` variables, or Arduino sketches.

---

## 3. Supabase Setup

1. Create a new project in [Supabase](https://supabase.com).
2. Open **SQL Editor** in the Supabase dashboard and run `/supabase/schema.sql`.
   - This creates `farms`, `devices`, and `sensor_readings` tables, indexes, the `esp32-field-01` exhibition device, rate-limiting trigger, and strict Row Level Security (RLS) policies.
   - Public visitors (`anon`) can read demonstration rows and the prototype ESP32 can insert valid `is_simulated = false` rows within sensor bounds (`0..4095`, `0..100%`). Public deletes and updates are denied.
3. *(Optional)* To seed 6 days of flagged simulated baseline rows inside Supabase itself, also run `/supabase/seed_demo.sql`.
4. Copy your **Project URL** and **anon/publishable key** from **Settings → API** into `.env` and into the ESP32 sketch.

---

## 4. ESP32 DevKit V1 Wiring & Firmware

### Hardware Wiring

| Component | Pin | ESP32 DevKit V1 Pin | Notes |
| --- | --- | --- | --- |
| Capacitive Soil Moisture Sensor | `AOUT` | **GPIO 34** | ADC1 channel (safe to use alongside Wi-Fi; ADC2 conflicts with Wi-Fi) |
| Capacitive Soil Moisture Sensor | `VCC` / `GND` | `3.3V` / `GND` | Power at 3.3V so output stays within ESP32 ADC range |
| BH1750 Light Sensor (when installed) | `SDA` | **GPIO 21** (configurable) | Defined by `I2C_SDA_PIN` in firmware |
| BH1750 Light Sensor (when installed) | `SCL` | **GPIO 22** (configurable) | Defined by `I2C_SCL_PIN` in firmware |
| BH1750 Light Sensor | `ADDR` | `GND` (`0x23`) or `3.3V` (`0x5C`) | Firmware auto-detects both addresses |
| BH1750 Light Sensor | `VCC` / `GND` | `3.3V` / `GND` | Standard 3.3V I2C logic |

### Flashing the Firmware

1. Open `/firmware/master_kissan_esp32/master_kissan_esp32.ino` in Arduino IDE (with the **ESP32 by Espressif Systems** board package installed, selecting **DOIT ESP32 DEVKIT V1**).
2. Update the configuration constants at the top of the sketch:
   - `WIFI_SSID`
   - `WIFI_PASSWORD`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `DEVICE_ID` (default `"esp32-field-01"`)
3. Upload to the ESP32 and open Serial Monitor at `115200` baud to verify readings are sent every 30 seconds.

---

## 5. Replacing the BH1750 Sensor Later (Zero Code Changes)

- While the BH1750 is unavailable, the ESP32 automatically detects no I2C response at `0x23`/`0x5C` and sends `light_lux: null` and `light_source: "open_meteo_fallback"` while continuing to report soil moisture every 30 seconds.
- When you wire a working BH1750 to `GPIO 21` (SDA) and `GPIO 22` (SCL) (`ADDR` tied to `GND` for `0x23` or `3.3V` for `0x5C`), the ESP32 probes both addresses on every 30-second cycle, automatically switches `light_source` to `"bh1750"`, and the dashboard begins plotting real lux readings immediately—no firmware or website edits required.

---

## 6. Migrating from Demonstration History to Real Historical Data

1. Every simulated baseline point is flagged internally with `is_simulated = true`.
2. Every real ESP32 reading is inserted with `is_simulated = false` and preserved permanently.
3. For any 2-hour window where at least one real ESP32 reading exists, the dashboard automatically replaces the simulated baseline point with the real ESP32 measurement.
4. After 6 days of continuous ESP32 operation (or if you seeded `seed_demo.sql` and want to remove simulated rows), run the following in the Supabase SQL Editor as an administrator:
   ```sql
   DELETE FROM public.sensor_readings WHERE is_simulated = TRUE;
   ```

---

## 7. Local Development & Vercel Deployment

### Local Development

```bash
npm install
npm run dev
```

Run pure logic unit tests:

```bash
npx --yes tsx --test src/lib/agronomy.test.ts
```

### Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the repository into [Vercel](https://vercel.com) (framework preset: **Vite**).
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under **Project Settings → Environment Variables**.
4. Deploy (`npm run build` outputs `dist/`, with `vercel.json` handling SPA routing).
