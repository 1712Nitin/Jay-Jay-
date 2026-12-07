import test from 'node:test';
import assert from 'node:assert/strict';
import {
  assessSoilReading,
  calibrateSoilMoisture,
  classifyMoistureForCrop,
  smoothSoilSeries,
} from './calibration';
import { CROP_CATALOG, getCropById, searchCropCatalog } from './cropCatalog';
import { buildFieldAlerts } from './alerts';
import { resolveLightState } from './lightLogic';
import {
  exportHistoryToCsv,
  generateSimulatedSixDayHistory,
  mergeSixDayHistory,
} from './historyMerge';
import type { SensorReading } from '../types/telemetry';

test('calibrateSoilMoisture handles air reading 4095 cleanly without negative values', () => {
  const air = calibrateSoilMoisture(4095);
  assert.equal(air.isAirExposed, true);
  assert.equal(air.moisturePct, 0);

  const dry = calibrateSoilMoisture(4000);
  assert.equal(dry.isAirExposed, false);
  assert.equal(dry.moisturePct, 0);

  const tenPct = calibrateSoilMoisture(3750);
  assert.equal(tenPct.moisturePct, 10);

  const fiftyPct = calibrateSoilMoisture(2750);
  assert.equal(fiftyPct.moisturePct, 50);

  const wet100 = calibrateSoilMoisture(1500);
  assert.equal(wet100.moisturePct, 100);

  const overSaturated = calibrateSoilMoisture(1200);
  assert.equal(overSaturated.moisturePct, 100);
});

test('crop-specific classification reflects Tulsi, Wheat, and extended catalog thresholds', () => {
  // 77% (raw ~2400): Wet for Tulsi (irrigation should pause), Suitable for Wheat
  assert.equal(classifyMoistureForCrop(77, 'tulsi'), 'wet');
  assert.equal(classifyMoistureForCrop(77, 'wheat'), 'suitable');

  // 95% (raw ~2000): Very wet for both
  assert.equal(classifyMoistureForCrop(95, 'tulsi'), 'very_wet');
  assert.equal(classifyMoistureForCrop(95, 'wheat'), 'very_wet');

  // 46%: Suitable for Tulsi (45-72%), Dry for Wheat (30-49%)
  assert.equal(classifyMoistureForCrop(46, 'tulsi'), 'suitable');
  assert.equal(classifyMoistureForCrop(46, 'wheat'), 'dry');

  // Relative catalog crops: Aloe Vera (22-48% suitable) vs Rice Paddy (70-94% suitable)
  assert.equal(classifyMoistureForCrop(35, 'aloe_vera'), 'suitable');
  assert.equal(classifyMoistureForCrop(77, 'aloe_vera'), 'very_wet');
  assert.equal(classifyMoistureForCrop(77, 'rice'), 'suitable');
  assert.equal(classifyMoistureForCrop(55, 'rice'), 'dry');
});

test('crop catalog contains grains, vegetables, and plants and supports multilingual search', () => {
  assert.ok(CROP_CATALOG.length >= 25);
  assert.ok(getCropById('tomato'));
  assert.equal(searchCropCatalog('टमाटर', 'vegetable').length, 1);
  assert.equal(searchCropCatalog('aloe', 'plant')[0]?.id, 'aloe_vera');
});

test('smoothSoilSeries damps minor noise without hiding real irrigation jumps', () => {
  const noisy = [42, 43.2, 41.8, 42.5, 78];
  const smoothed = smoothSoilSeries(noisy, 0.35, 12);
  assert.ok(smoothed[3] > 41 && smoothed[3] < 44);
  assert.equal(smoothed[4], 78);
});

test('resolveLightState uses BH1750 when available and falls back to Open-Meteo sunrise/sunset when null', () => {
  const sunrise = '2026-12-06T07:05:00+05:30';
  const sunset = '2026-12-06T17:25:00+05:30';
  const middayMs = Date.parse('2026-12-06T12:30:00+05:30');
  const nightMs = Date.parse('2026-12-06T22:00:00+05:30');

  const fallbackDay = resolveLightState({
    latestReading: {
      id: 1,
      created_at: new Date(middayMs).toISOString(),
      device_id: 'esp32-field-01',
      soil_raw: 2800,
      soil_moisture: 58.6,
      light_lux: null,
      light_source: 'open_meteo_fallback',
      is_simulated: false,
    },
    sunriseIso: sunrise,
    sunsetIso: sunset,
    nowMs: middayMs,
  });
  assert.equal(fallbackDay.mode, 'open_meteo_fallback');
  assert.equal(fallbackDay.phase, 'daylight');
  assert.equal(fallbackDay.isEstimated, true);

  const fallbackNight = resolveLightState({
    latestReading: null,
    sunriseIso: sunrise,
    sunsetIso: sunset,
    nowMs: nightMs,
  });
  assert.equal(fallbackNight.phase, 'nighttime');

  const realSensor = resolveLightState({
    latestReading: {
      id: 2,
      created_at: new Date(middayMs).toISOString(),
      device_id: 'esp32-field-01',
      soil_raw: 2800,
      soil_moisture: 58.6,
      light_lux: 28450,
      light_source: 'bh1750',
      is_simulated: false,
    },
    sunriseIso: sunrise,
    sunsetIso: sunset,
    nowMs: middayMs,
  });
  assert.equal(realSensor.mode, 'measured_bh1750');
  assert.equal(realSensor.lux, 28450);
  assert.equal(realSensor.intensityBand, 'bright_sunlight');
  assert.equal(realSensor.isEstimated, false);
});

test('mergeSixDayHistory progressively replaces simulated buckets with real ESP32 readings and exports CSV', () => {
  const nowMs = Date.parse('2026-12-06T12:00:00.000Z');
  const sim = generateSimulatedSixDayHistory(nowMs, 'esp32-field-01');
  assert.ok(sim.length >= 70);

  const realReading: SensorReading = {
    id: 999,
    created_at: '2026-12-06T10:30:00.000Z',
    device_id: 'esp32-field-01',
    soil_raw: 2400,
    soil_moisture: 77.01,
    light_lux: 14200,
    light_source: 'bh1750',
    is_simulated: false,
  };

  const merged = mergeSixDayHistory([realReading], sim, nowMs);
  assert.equal(merged.realCountInWindow, 1);
  assert.ok(merged.simulatedCountInWindow > 0);
  assert.ok(merged.dailySummaries.length >= 6);

  const replacedPoint = merged.timeline.find((p) => !p.isSimulated);
  assert.ok(replacedPoint);
  assert.equal(replacedPoint.soilRaw, 2400);
  assert.equal(replacedPoint.lightLux, 14200);

  const csv = exportHistoryToCsv(merged.timeline);
  assert.ok(csv.includes('esp32_measured'));
  assert.ok(csv.includes('simulated_demo'));
});

test('buildFieldAlerts derives grounded soil and weather advisories including generic catalog crops', () => {
  const assessment = assessSoilReading({ soil_raw: 4095, soil_moisture: 0 }, 'tulsi');
  const alerts = buildFieldAlerts({
    assessment,
    crop: 'tulsi',
    weather: null,
  });
  assert.equal(alerts.length, 1);
  assert.equal(alerts[0].id, 'soil-air');
  assert.equal(alerts[0].severity, 'attention');

  const tomatoDry = assessSoilReading({ soil_raw: 3300, soil_moisture: 36 }, 'tomato');
  const tomatoAlerts = buildFieldAlerts({
    assessment: tomatoDry,
    crop: 'tomato',
    weather: null,
  });
  assert.equal(tomatoAlerts[0]?.bodyKey, 'recCropDry');
});
