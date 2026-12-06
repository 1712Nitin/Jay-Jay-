import type {
  DaylightPhase,
  ResolvedLightState,
  SensorReading,
} from '../types/telemetry';

/**
 * Resolves light intensity & day/night state automatically:
 * 1. When a BH1750 reading is present (`light_source === 'bh1750'` and numeric `light_lux`),
 *    uses real measured lux to classify daylight / low light / night.
 * 2. When BH1750 is unavailable or disconnected (`light_lux === null`), transparently
 *    falls back to Open-Meteo sunrise and sunset timestamps for the selected location.
 */
export function resolveLightState(params: {
  latestReading: SensorReading | null;
  sunriseIso: string | null;
  sunsetIso: string | null;
  nowMs?: number;
}): ResolvedLightState {
  const { latestReading, sunriseIso, sunsetIso, nowMs = Date.now() } = params;

  const hasValidBh1750 =
    latestReading !== null &&
    latestReading.light_source === 'bh1750' &&
    latestReading.light_lux !== null &&
    Number.isFinite(latestReading.light_lux) &&
    latestReading.light_lux >= 0;

  if (hasValidBh1750 && latestReading && latestReading.light_lux !== null) {
    const lux = Math.round(latestReading.light_lux * 10) / 10;
    let phase: DaylightPhase = 'nighttime';
    let intensityBand: ResolvedLightState['intensityBand'] = 'dark';

    if (lux >= 10000) {
      phase = 'daylight';
      intensityBand = 'bright_sunlight';
    } else if (lux >= 500) {
      phase = 'daylight';
      intensityBand = 'moderate_daylight';
    } else if (lux >= 20) {
      phase = 'twilight';
      intensityBand = 'low_light';
    } else {
      phase = 'nighttime';
      intensityBand = 'dark';
    }

    return {
      mode: 'measured_bh1750',
      lux,
      phase,
      intensityBand,
      sunriseIso,
      sunsetIso,
      isEstimated: false,
    };
  }

  // Fallback to Open-Meteo sunrise & sunset
  const phase = computePhaseFromSunTimes(sunriseIso, sunsetIso, nowMs);
  return {
    mode: 'open_meteo_fallback',
    lux: null,
    phase,
    intensityBand: phase === 'nighttime' ? 'estimated_night' : 'estimated_day',
    sunriseIso,
    sunsetIso,
    isEstimated: true,
  };
}

export function computePhaseFromSunTimes(
  sunriseIso: string | null,
  sunsetIso: string | null,
  nowMs: number,
): DaylightPhase {
  if (sunriseIso && sunsetIso) {
    const sunriseMs = Date.parse(sunriseIso);
    const sunsetMs = Date.parse(sunsetIso);
    if (Number.isFinite(sunriseMs) && Number.isFinite(sunsetMs)) {
      const twilightMarginMs = 25 * 60 * 1000; // 25 min civil twilight window
      if (nowMs >= sunriseMs && nowMs <= sunsetMs) {
        return 'daylight';
      }
      if (
        (nowMs >= sunriseMs - twilightMarginMs && nowMs < sunriseMs) ||
        (nowMs > sunsetMs && nowMs <= sunsetMs + twilightMarginMs)
      ) {
        return 'twilight';
      }
      return 'nighttime';
    }
  }

  // Secondary fallback if Open-Meteo is offline: local clock 06:00-18:30
  const hour = new Date(nowMs).getHours();
  return hour >= 6 && hour < 19 ? 'daylight' : 'nighttime';
}
