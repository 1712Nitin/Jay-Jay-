import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { SensorReading } from '../types/telemetry';
import { calibrateSoilMoisture } from '../lib/calibration';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const DEFAULT_DEVICE_ID =
  (import.meta.env.VITE_DEFAULT_DEVICE_ID as string | undefined) || 'esp32-field-01';

const LOCAL_REAL_KEY = 'mk_demo_real_readings_v1';

export interface SupabaseDiagnostics {
  configured: boolean;
  status: 'connected' | 'local_demo_mode' | 'error';
  lastFetchAt: string | null;
  lastError: string | null;
  realCount: number;
  simulatedDbCount: number;
  deviceId: string;
}

function isValidSupabaseEnv(): boolean {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return false;
  if (
    SUPABASE_URL.includes('YOUR_PROJECT_REF') ||
    SUPABASE_ANON_KEY.includes('YOUR_SUPABASE')
  ) {
    return false;
  }
  return SUPABASE_URL.startsWith('https://');
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isValidSupabaseEnv()) return null;
  if (!cachedClient) {
    cachedClient = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
      auth: { persistSession: false },
    });
  }
  return cachedClient;
}

function readLocalRealReadings(): SensorReading[] {
  try {
    const raw = localStorage.getItem(LOCAL_REAL_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalRealReadings(rows: SensorReading[]): void {
  try {
    localStorage.setItem(LOCAL_REAL_KEY, JSON.stringify(rows.slice(0, 500)));
  } catch {
    // Ignore storage quota issues
  }
}

export async function fetchSixDayReadings(
  deviceId: string = DEFAULT_DEVICE_ID,
): Promise<{
  readings: SensorReading[];
  diagnostics: SupabaseDiagnostics;
}> {
  const client = getSupabaseClient();
  const nowIso = new Date().toISOString();

  if (!client) {
    const localRows = readLocalRealReadings();
    return {
      readings: localRows,
      diagnostics: {
        configured: false,
        status: 'local_demo_mode',
        lastFetchAt: nowIso,
        lastError: null,
        realCount: localRows.filter((r) => !r.is_simulated).length,
        simulatedDbCount: 0,
        deviceId,
      },
    };
  }

  try {
    const sixDaysAgoIso = new Date(
      Date.now() - 6 * 24 * 60 * 60 * 1000,
    ).toISOString();

    const { data, error } = await client
      .from('sensor_readings')
      .select(
        'id, created_at, device_id, soil_raw, soil_moisture, light_lux, light_source, is_simulated',
      )
      .eq('device_id', deviceId)
      .gte('created_at', sixDaysAgoIso)
      .order('created_at', { ascending: false })
      .limit(2000);

    if (error) {
      console.error('[Master Kissan] Supabase fetch error:', error);
      const localRows = readLocalRealReadings();
      return {
        readings: localRows,
        diagnostics: {
          configured: true,
          status: 'error',
          lastFetchAt: nowIso,
          lastError: error.message,
          realCount: localRows.filter((r) => !r.is_simulated).length,
          simulatedDbCount: 0,
          deviceId,
        },
      };
    }

    const rows: SensorReading[] = (data ?? []).map((row) => ({
      id: row.id,
      created_at: row.created_at,
      device_id: row.device_id,
      soil_raw: Number(row.soil_raw),
      soil_moisture: Number(row.soil_moisture),
      light_lux: row.light_lux !== null ? Number(row.light_lux) : null,
      light_source: row.light_source,
      is_simulated: Boolean(row.is_simulated),
    }));

    return {
      readings: rows,
      diagnostics: {
        configured: true,
        status: 'connected',
        lastFetchAt: nowIso,
        lastError: null,
        realCount: rows.filter((r) => !r.is_simulated).length,
        simulatedDbCount: rows.filter((r) => r.is_simulated).length,
        deviceId,
      },
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Network error';
    console.error('[Master Kissan] Unexpected Supabase error:', err);
    const localRows = readLocalRealReadings();
    return {
      readings: localRows,
      diagnostics: {
        configured: true,
        status: 'error',
        lastFetchAt: nowIso,
        lastError: msg,
        realCount: localRows.filter((r) => !r.is_simulated).length,
        simulatedDbCount: 0,
        deviceId,
      },
    };
  }
}

/**
 * Allows developers/judges in the Diagnostics view to test the exact ESP32 JSON
 * ingestion pipeline (or local fallback when Supabase env vars are not set yet).
 */
export async function submitTestEsp32Reading(params: {
  deviceId?: string;
  soilRaw: number;
  lightLux: number | null;
}): Promise<{ ok: boolean; via: 'supabase' | 'local_demo'; error?: string; reading: SensorReading }> {
  const deviceId = params.deviceId || DEFAULT_DEVICE_ID;
  const { clampedRaw, moisturePct } = calibrateSoilMoisture(params.soilRaw);
  const hasLux = params.lightLux !== null && Number.isFinite(params.lightLux) && params.lightLux >= 0;

  const payload = {
    device_id: deviceId,
    soil_raw: clampedRaw,
    soil_moisture: moisturePct,
    light_lux: hasLux ? Math.round(params.lightLux! * 100) / 100 : null,
    light_source: hasLux ? ('bh1750' as const) : ('open_meteo_fallback' as const),
    is_simulated: false,
  };

  const client = getSupabaseClient();
  if (client) {
    const { error } = await client.from('sensor_readings').insert(payload);
    if (error) {
      console.error('[Master Kissan] Test ESP32 insert failed:', error);
      return {
        ok: false,
        via: 'supabase',
        error: error.message,
        reading: {
          ...payload,
          id: `err-${Date.now()}`,
          created_at: new Date().toISOString(),
        },
      };
    }
    return {
      ok: true,
      via: 'supabase',
      reading: {
        ...payload,
        id: `sb-${Date.now()}`,
        created_at: new Date().toISOString(),
      },
    };
  }

  const localReading: SensorReading = {
    ...payload,
    id: `local-${Date.now()}`,
    created_at: new Date().toISOString(),
  };
  const existing = readLocalRealReadings();
  writeLocalRealReadings([localReading, ...existing]);
  return {
    ok: true,
    via: 'local_demo',
    reading: localReading,
  };
}

export function clearLocalDemoReadings(): void {
  try {
    localStorage.removeItem(LOCAL_REAL_KEY);
  } catch {
    // ignore
  }
}

export async function fetchLatestReading(
  deviceId: string = DEFAULT_DEVICE_ID,
): Promise<SensorReading | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  try {
    const { data, error } = await client
      .from('sensor_readings')
      .select(
        'id, created_at, device_id, soil_raw, soil_moisture, light_lux, light_source, is_simulated',
      )
      .eq('device_id', deviceId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error || !data) return null;
    return {
      id: data.id,
      created_at: data.created_at,
      device_id: data.device_id,
      soil_raw: Number(data.soil_raw),
      soil_moisture: Number(data.soil_moisture),
      light_lux: data.light_lux !== null ? Number(data.light_lux) : null,
      light_source: data.light_source,
      is_simulated: Boolean(data.is_simulated),
    };
  } catch {
    return null;
  }
}

export function subscribeToSensorReadings(
  deviceId: string,
  onNewReading: (reading: SensorReading | null) => void,
): () => void {
  const client = getSupabaseClient();
  if (!client) return () => {};

  const channel = client
    .channel(`readings-${deviceId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'sensor_readings',
        filter: `device_id=eq.${deviceId}`,
      },
      (payload) => {
        const row = payload?.new as Record<string, unknown> | undefined;
        if (row && typeof row.created_at === 'string' && row.soil_raw !== undefined) {
          onNewReading({
            id: (row.id as number | string | undefined) ?? `rt-${Date.now()}`,
            created_at: row.created_at,
            device_id: typeof row.device_id === 'string' ? row.device_id : deviceId,
            soil_raw: Number(row.soil_raw),
            soil_moisture: Number(row.soil_moisture),
            light_lux: row.light_lux !== null && row.light_lux !== undefined ? Number(row.light_lux) : null,
            light_source:
              row.light_source === 'bh1750' ||
              row.light_source === 'open_meteo_fallback' ||
              row.light_source === 'unavailable'
                ? row.light_source
                : 'open_meteo_fallback',
            is_simulated: Boolean(row.is_simulated),
          });
          return;
        }
        onNewReading(null);
      },
    )
    .subscribe();

  return () => {
    void client.removeChannel(channel);
  };
}
