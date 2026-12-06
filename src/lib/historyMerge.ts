import type {
  DailyAggregate,
  MergedHistoryPoint,
  SensorReading,
} from '../types/telemetry';
import { calibrateSoilMoisture } from './calibration';

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
const SIX_DAYS_MS = 6 * 24 * 60 * 60 * 1000;

export function toLocalDayKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function alignToTwoHourBucket(ms: number): number {
  return Math.floor(ms / TWO_HOURS_MS) * TWO_HOURS_MS;
}

/**
 * Generates a deterministic 6-day simulated baseline (72 buckets at 2-hour intervals)
 * representing realistic irrigation + gradual evapotranspiration curves so visitors
 * can evaluate 6-day trends before 6 days of real hardware history accumulate.
 * Every point is explicitly marked `is_simulated: true`.
 */
export function generateSimulatedSixDayHistory(
  nowMs: number,
  deviceId = 'esp32-field-01',
): SensorReading[] {
  const endBucket = alignToTwoHourBucket(nowMs);
  const startBucket = endBucket - SIX_DAYS_MS + TWO_HOURS_MS;
  const rows: SensorReading[] = [];

  let idx = 0;
  for (let ts = startBucket; ts <= endBucket; ts += TWO_HOURS_MS) {
    const daysAgo = (nowMs - ts) / (24 * 60 * 60 * 1000);
    // Two simulated irrigation cycles over 6 days (~day 4.5 and ~day 1.6 ago)
    let rawBase: number;
    if (daysAgo > 4.3) {
      rawBase = 2480 + (6.0 - daysAgo) * 410;
    } else if (daysAgo > 1.7) {
      rawBase = 2180 + (4.3 - daysAgo) * 490;
    } else {
      rawBase = 2120 + (1.7 - daysAgo) * 440;
    }

    // Subtle deterministic diurnal moisture drift (evaporation peaks afternoon)
    const hour = new Date(ts).getHours();
    const diurnalShift = Math.sin((hour / 24) * Math.PI * 2 - Math.PI / 2) * 32;
    const raw = Math.round(Math.min(4075, Math.max(2000, rawBase + diurnalShift)));
    const { moisturePct } = calibrateSoilMoisture(raw);

    rows.push({
      id: `sim-${idx++}`,
      created_at: new Date(ts).toISOString(),
      device_id: deviceId,
      soil_raw: raw,
      soil_moisture: moisturePct,
      light_lux: null,
      light_source: 'open_meteo_fallback',
      is_simulated: true,
    });
  }

  return rows;
}

/**
 * Merges real ESP32 readings with the simulated 6-day demonstration baseline.
 * - Real readings (`is_simulated === false`) ALWAYS take precedence and replace
 *   simulated points in the same 2-hour bucket.
 * - Real readings are preserved permanently and never overwritten.
 */
export function mergeSixDayHistory(
  allDbReadings: SensorReading[],
  simulatedFallbackBaseline: SensorReading[],
  nowMs: number,
): {
  timeline: MergedHistoryPoint[];
  dailySummaries: DailyAggregate[];
  realCountInWindow: number;
  simulatedCountInWindow: number;
} {
  const cutoffMs = nowMs - SIX_DAYS_MS;

  // Separate real vs simulated readings within the 6-day window
  const realReadings = allDbReadings.filter((r) => {
    const t = Date.parse(r.created_at);
    return !r.is_simulated && Number.isFinite(t) && t >= cutoffMs && t <= nowMs + 60_000;
  });

  const dbSimulated = allDbReadings.filter((r) => {
    const t = Date.parse(r.created_at);
    return r.is_simulated && Number.isFinite(t) && t >= cutoffMs && t <= nowMs + 60_000;
  });

  const simSource = dbSimulated.length > 0 ? dbSimulated : simulatedFallbackBaseline;

  const buckets = new Map<
    number,
    { real: SensorReading[]; simulated: SensorReading[] }
  >();

  for (const r of simSource) {
    const t = Date.parse(r.created_at);
    if (!Number.isFinite(t) || t < cutoffMs) continue;
    const key = alignToTwoHourBucket(t);
    const entry = buckets.get(key) ?? { real: [], simulated: [] };
    entry.simulated.push(r);
    buckets.set(key, entry);
  }

  for (const r of realReadings) {
    const t = Date.parse(r.created_at);
    const key = alignToTwoHourBucket(t);
    const entry = buckets.get(key) ?? { real: [], simulated: [] };
    entry.real.push(r);
    buckets.set(key, entry);
  }

  const sortedKeys = Array.from(buckets.keys()).sort((a, b) => a - b);
  const timeline: MergedHistoryPoint[] = [];
  let realCountInWindow = 0;
  let simulatedCountInWindow = 0;

  for (const bucketMs of sortedKeys) {
    const entry = buckets.get(bucketMs)!;
    const useReal = entry.real.length > 0;
    const activeRows = useReal ? entry.real : entry.simulated;

    if (activeRows.length === 0) continue;

    if (useReal) {
      realCountInWindow += entry.real.length;
    } else {
      simulatedCountInWindow += entry.simulated.length;
    }

    const avgMoisture =
      activeRows.reduce((sum, r) => sum + Number(r.soil_moisture), 0) /
      activeRows.length;
    const avgRaw =
      activeRows.reduce((sum, r) => sum + Number(r.soil_raw), 0) /
      activeRows.length;
    const luxValues = activeRows
      .map((r) => r.light_lux)
      .filter((v): v is number => v !== null && Number.isFinite(v));
    const avgLux =
      luxValues.length > 0
        ? Math.round((luxValues.reduce((s, v) => s + v, 0) / luxValues.length) * 10) / 10
        : null;

    const dt = new Date(bucketMs);
    const hour = dt.getHours();
    const daylightEstimated = hour >= 6 && hour < 19;

    timeline.push({
      timestamp: dt.toISOString(),
      label: dt.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
      dayKey: toLocalDayKey(dt),
      soilMoisture: Math.round(avgMoisture * 10) / 10,
      soilRaw: Math.round(avgRaw),
      lightLux: avgLux,
      isSimulated: !useReal,
      sampleCount: activeRows.length,
      daylightEstimated,
    });
  }

  // Daily aggregates
  const byDay = new Map<string, MergedHistoryPoint[]>();
  for (const pt of timeline) {
    const arr = byDay.get(pt.dayKey) ?? [];
    arr.push(pt);
    byDay.set(pt.dayKey, arr);
  }

  const orderedDays = Array.from(byDay.keys()).sort();
  const dailySummaries: DailyAggregate[] = [];

  for (let i = 0; i < orderedDays.length; i++) {
    const dayKey = orderedDays[i];
    const pts = byDay.get(dayKey)!;
    const moistures = pts.map((p) => p.soilMoisture);
    const avgMoisture =
      Math.round((moistures.reduce((a, b) => a + b, 0) / moistures.length) * 10) / 10;
    const minMoisture = Math.min(...moistures);
    const maxMoisture = Math.max(...moistures);

    const luxPts = pts
      .map((p) => p.lightLux)
      .filter((v): v is number => v !== null);
    const avgLux =
      luxPts.length > 0
        ? Math.round((luxPts.reduce((a, b) => a + b, 0) / luxPts.length) * 10) / 10
        : null;
    const maxLux = luxPts.length > 0 ? Math.max(...luxPts) : null;

    const realCount = pts
      .filter((p) => !p.isSimulated)
      .reduce((s, p) => s + p.sampleCount, 0);
    const simulatedCount = pts
      .filter((p) => p.isSimulated)
      .reduce((s, p) => s + p.sampleCount, 0);

    const prev = i > 0 ? dailySummaries[i - 1] : null;
    const deltaFromPrevDay = prev
      ? Math.round((avgMoisture - prev.avgMoisture) * 10) / 10
      : null;

    const [y, m, d] = dayKey.split('-').map(Number);
    const dateObj = new Date(y, m - 1, d);
    const dateLabel = dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });

    dailySummaries.push({
      dayKey,
      dateLabel,
      avgMoisture,
      minMoisture,
      maxMoisture,
      deltaFromPrevDay,
      avgLux,
      maxLux,
      realCount,
      simulatedCount,
    });
  }

  return {
    timeline,
    dailySummaries,
    realCountInWindow,
    simulatedCountInWindow,
  };
}

export function exportHistoryToCsv(timeline: MergedHistoryPoint[]): string {
  const header = [
    'timestamp_iso',
    'soil_moisture_percent',
    'soil_raw_adc',
    'light_lux',
    'data_origin',
    'samples_in_bucket',
  ].join(',');

  const lines = timeline.map((pt) =>
    [
      pt.timestamp,
      pt.soilMoisture.toFixed(1),
      String(pt.soilRaw),
      pt.lightLux !== null ? String(pt.lightLux) : '',
      pt.isSimulated ? 'simulated_demo' : 'esp32_measured',
      String(pt.sampleCount),
    ].join(','),
  );

  return [header, ...lines].join('\n');
}
