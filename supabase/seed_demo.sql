-- =============================================================================
-- MASTER KISSAN | Optional 6-Day Simulated Exhibition History Seed
-- =============================================================================
-- Run this AFTER schema.sql in Supabase SQL Editor if you want the database
-- itself to hold 6 days of realistic simulated readings marked is_simulated = true.
--
-- Notes:
--   - All rows inserted here are explicitly flagged is_simulated = TRUE.
--   - Real ESP32 inserts always arrive with is_simulated = FALSE.
--   - The frontend automatically replaces simulated hourly buckets whenever real
--     ESP32 readings exist for that time window, and preserves real data permanently.
--   - To clear simulated rows after collecting 6 days of real data:
--       DELETE FROM public.sensor_readings WHERE is_simulated = TRUE;
-- =============================================================================

DELETE FROM public.sensor_readings
WHERE device_id = 'esp32-field-01'
  AND is_simulated = TRUE
  AND created_at >= (now() - INTERVAL '7 days');

INSERT INTO public.sensor_readings (
  created_at,
  device_id,
  farm_id,
  soil_raw,
  soil_moisture,
  light_lux,
  light_source,
  is_simulated
)
SELECT
  ts AS created_at,
  'esp32-field-01' AS device_id,
  '11111111-1111-4111-8111-111111111111'::uuid AS farm_id,
  -- Simulate realistic gradual soil drying between irrigation events (~2200 wet to ~3550 drier)
  ROUND(
    LEAST(4075, GREATEST(2000,
      CASE
        WHEN EXTRACT(EPOCH FROM (now() - ts)) / 86400.0 > 4.2 THEN 2350 + (5.8 - EXTRACT(EPOCH FROM (now() - ts)) / 86400.0) * 420
        WHEN EXTRACT(EPOCH FROM (now() - ts)) / 86400.0 > 1.8 THEN 2150 + (4.2 - EXTRACT(EPOCH FROM (now() - ts)) / 86400.0) * 510
        ELSE 2100 + (1.8 - EXTRACT(EPOCH FROM (now() - ts)) / 86400.0) * 430
      END
      + (SIN(EXTRACT(HOUR FROM ts) * 0.26) * 35)
    ))
  )::integer AS soil_raw,
  ROUND(
    LEAST(100, GREATEST(0,
      ((4075.0 - LEAST(4075.0, GREATEST(1900.0,
        CASE
          WHEN EXTRACT(EPOCH FROM (now() - ts)) / 86400.0 > 4.2 THEN 2350 + (5.8 - EXTRACT(EPOCH FROM (now() - ts)) / 86400.0) * 420
          WHEN EXTRACT(EPOCH FROM (now() - ts)) / 86400.0 > 1.8 THEN 2150 + (4.2 - EXTRACT(EPOCH FROM (now() - ts)) / 86400.0) * 510
          ELSE 2100 + (1.8 - EXTRACT(EPOCH FROM (now() - ts)) / 86400.0) * 430
        END
        + (SIN(EXTRACT(HOUR FROM ts) * 0.26) * 35)
      ))) / (4075.0 - 1900.0)) * 100.0
    ))::numeric, 2
  ) AS soil_moisture,
  NULL AS light_lux,
  'open_meteo_fallback' AS light_source,
  TRUE AS is_simulated
FROM generate_series(
  date_trunc('hour', now() - INTERVAL '6 days'),
  date_trunc('hour', now() - INTERVAL '1 hour'),
  INTERVAL '2 hours'
) AS ts;
