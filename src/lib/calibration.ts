import type {
  CalibrationConfig,
  CropMoistureThresholds,
  CropType,
  MoistureAssessment,
  MoistureStatusKey,
  SensorReading,
} from '../types/telemetry';
import {
  getCropById,
  getCropThresholds,
  NEUTRAL_BASELINE_THRESHOLDS,
} from './cropCatalog';

export const DEFAULT_CALIBRATION: CalibrationConfig = {
  airThresholdRaw: 4090,
  dryRaw: 4000,
  wetRaw: 1500,
};

export const CROP_THRESHOLDS: Record<'tulsi' | 'wheat', CropMoistureThresholds> = {
  tulsi: getCropById('tulsi')?.thresholds ?? NEUTRAL_BASELINE_THRESHOLDS,
  wheat: getCropById('wheat')?.thresholds ?? NEUTRAL_BASELINE_THRESHOLDS,
};

/**
 * Converts a 12-bit ESP32 ADC soil reading (0..4095) into calibrated estimated
 * sensor moisture percentage (0..100%).
 *
 * Air reading (~4095) cleanly returns 0% with `isAirExposed: true` rather than
 * producing negative numbers or false errors.
 */
export function calibrateSoilMoisture(
  rawAdc: number,
  config: CalibrationConfig = DEFAULT_CALIBRATION,
): { moisturePct: number; clampedRaw: number; isAirExposed: boolean } {
  const safeRaw = Number.isFinite(rawAdc) ? Math.round(rawAdc) : config.dryRaw;
  const clampedRaw = Math.min(4095, Math.max(0, safeRaw));
  const isAirExposed = clampedRaw >= config.airThresholdRaw;

  if (isAirExposed) {
    return { moisturePct: 0, clampedRaw, isAirExposed: true };
  }

  const span = config.dryRaw - config.wetRaw;
  if (span <= 0) {
    return { moisturePct: 0, clampedRaw, isAirExposed: false };
  }

  const rawPct = ((config.dryRaw - clampedRaw) / span) * 100;
  const moisturePct = Math.round(Math.min(100, Math.max(0, rawPct)) * 100) / 100;

  return { moisturePct, clampedRaw, isAirExposed: false };
}

/**
 * Smooths minor ADC/capacitive noise fluctuations using Exponential Moving Average
 * while immediately tracking meaningful irrigation or drying jumps above jumpThresholdPct.
 */
export function smoothSoilSeries(
  values: number[],
  alpha = 0.35,
  jumpThresholdPct = 12,
): number[] {
  if (values.length === 0) return [];
  const result: number[] = [Math.min(100, Math.max(0, values[0]))];

  for (let i = 1; i < values.length; i++) {
    const curr = Math.min(100, Math.max(0, values[i]));
    const prev = result[i - 1];
    if (Math.abs(curr - prev) >= jumpThresholdPct) {
      result.push(Math.round(curr * 100) / 100);
    } else {
      const ema = alpha * curr + (1 - alpha) * prev;
      result.push(Math.round(ema * 100) / 100);
    }
  }
  return result;
}

export function classifyMoistureForCrop(
  moisturePct: number,
  crop: CropType | null,
): MoistureStatusKey {
  const t = getCropThresholds(crop);
  if (moisturePct < t.veryDryMax) return 'very_dry';
  if (moisturePct <= t.dryMax) return 'dry';
  if (moisturePct <= t.suitableMax) return 'suitable';
  if (moisturePct <= t.wetMax) return 'wet';
  return 'very_wet';
}

export function assessSoilReading(
  reading: Pick<SensorReading, 'soil_raw' | 'soil_moisture'>,
  crop: CropType | null,
  config: CalibrationConfig = DEFAULT_CALIBRATION,
): MoistureAssessment {
  const calibrated = calibrateSoilMoisture(reading.soil_raw, config);
  const moisturePct =
    Number.isFinite(reading.soil_moisture) &&
    reading.soil_moisture >= 0 &&
    reading.soil_moisture <= 100
      ? reading.soil_moisture
      : calibrated.moisturePct;

  return {
    moisturePct: Math.round(moisturePct * 10) / 10,
    rawAdc: calibrated.clampedRaw,
    isAirExposed: calibrated.isAirExposed,
    status: classifyMoistureForCrop(moisturePct, crop),
    thresholds: getCropThresholds(crop),
  };
}

/**
 * Computes smoothed current moisture from recent chronological readings so minor
 * 30s sensor jitter does not cause flickering status labels.
 */
export function getSmoothedLatestMoisture(
  readingsDesc: SensorReading[],
  config: CalibrationConfig = DEFAULT_CALIBRATION,
): { moisturePct: number; rawAdc: number; isAirExposed: boolean } {
  if (readingsDesc.length === 0) {
    return { moisturePct: 0, rawAdc: config.dryRaw, isAirExposed: false };
  }

  const latest = readingsDesc[0];
  const latestCal = calibrateSoilMoisture(latest.soil_raw, config);
  if (latestCal.isAirExposed) {
    return {
      moisturePct: latestCal.moisturePct,
      rawAdc: latestCal.clampedRaw,
      isAirExposed: true,
    };
  }

  const windowChronological = readingsDesc
    .slice(0, 6)
    .reverse()
    .map((r) => calibrateSoilMoisture(r.soil_raw, config))
    .filter((cal) => !cal.isAirExposed)
    .map((cal) => cal.moisturePct);
  const smoothed = smoothSoilSeries(windowChronological, 0.35, 12);

  return {
    moisturePct: Math.round((smoothed[smoothed.length - 1] ?? latestCal.moisturePct) * 10) / 10,
    rawAdc: latestCal.clampedRaw,
    isAirExposed: false,
  };
}
