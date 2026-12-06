import type {
  AirQualityData,
  DailyForecastItem,
  HourlyWeatherPoint,
  LocationInfo,
  WeatherBundle,
} from '../types/telemetry';

export const DEFAULT_LOCATION: LocationInfo = {
  name:
    (import.meta.env.VITE_DEFAULT_LOCATION_NAME as string | undefined) ||
    'Ludhiana, Punjab',
  admin1: 'Punjab',
  country: 'India',
  latitude: Number(import.meta.env.VITE_DEFAULT_LAT) || 30.901,
  longitude: Number(import.meta.env.VITE_DEFAULT_LON) || 75.8573,
  timezone: 'Asia/Kolkata',
  source: 'default',
};

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const CACHE_PREFIX = 'mk_weather_cache_v1_';
const memoryCache = new Map<string, { storedAt: number; bundle: WeatherBundle }>();

function cacheKey(lat: number, lon: number): string {
  return `${lat.toFixed(2)}_${lon.toFixed(2)}`;
}

function readCachedWeather(lat: number, lon: number): { storedAt: number; bundle: WeatherBundle } | null {
  const key = cacheKey(lat, lon);
  const mem = memoryCache.get(key);
  if (mem) return mem;

  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { storedAt: number; bundle: WeatherBundle };
    if (parsed && parsed.bundle && Number.isFinite(parsed.storedAt)) {
      memoryCache.set(key, parsed);
      return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return null;
}

function writeCachedWeather(lat: number, lon: number, bundle: WeatherBundle): void {
  const key = cacheKey(lat, lon);
  const entry = { storedAt: Date.now(), bundle };
  memoryCache.set(key, entry);
  try {
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry));
  } catch {
    // ignore quota errors
  }
}

export async function searchLocations(query: string): Promise<LocationInfo[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const results: LocationInfo[] = [];

  // 1. Primary: Open-Meteo Geocoding API
  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      trimmed,
    )}&count=8&language=en&format=json`;
    const res = await fetch(geoUrl);
    if (res.ok) {
      const json = (await res.json()) as {
        results?: Array<{
          name: string;
          admin1?: string;
          country?: string;
          latitude: number;
          longitude: number;
          timezone?: string;
        }>;
      };
      if (Array.isArray(json.results)) {
        for (const item of json.results) {
          results.push({
            name: item.name,
            admin1: item.admin1,
            country: item.country,
            latitude: item.latitude,
            longitude: item.longitude,
            timezone: item.timezone,
            source: 'search',
          });
        }
      }
    }
  } catch (err) {
    console.warn('[Master Kissan] Open-Meteo geocoding error:', err);
  }

  // 2. PIN / Postal code fallback via OpenStreetMap Nominatim when numeric PIN yields no hits
  if (results.length === 0 && /^\d{4,6}$/.test(trimmed)) {
    try {
      const nomUrl = `https://nominatim.openstreetmap.org/search?postalcode=${encodeURIComponent(
        trimmed,
      )}&countrycodes=in&format=json&limit=5&addressdetails=1`;
      const res = await fetch(nomUrl, {
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        const rows = (await res.json()) as Array<{
          display_name: string;
          lat: string;
          lon: string;
          address?: {
            city?: string;
            town?: string;
            village?: string;
            state_district?: string;
            state?: string;
            country?: string;
          };
        }>;
        for (const row of rows) {
          const addr = row.address ?? {};
          const place =
            addr.village ||
            addr.town ||
            addr.city ||
            addr.state_district ||
            `PIN ${trimmed}`;
          results.push({
            name: `${place} (${trimmed})`,
            admin1: addr.state,
            country: addr.country || 'India',
            latitude: Number(row.lat),
            longitude: Number(row.lon),
            source: 'search',
          });
        }
      }
    } catch (err) {
      console.warn('[Master Kissan] PIN lookup fallback error:', err);
    }
  }

  return results;
}

export async function reverseLookupCoordinates(
  lat: number,
  lon: number,
): Promise<LocationInfo> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat.toFixed(
      4,
    )}&lon=${lon.toFixed(4)}&format=json&addressdetails=1`;
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (res.ok) {
      const data = (await res.json()) as {
        address?: {
          village?: string;
          town?: string;
          city?: string;
          county?: string;
          state?: string;
          country?: string;
        };
      };
      const a = data.address ?? {};
      const city = a.village || a.town || a.city || a.county || 'Current Location';
      return {
        name: city,
        admin1: a.state,
        country: a.country,
        latitude: lat,
        longitude: lon,
        source: 'geolocation',
      };
    }
  } catch {
    // Fall back to coordinate label
  }
  return {
    name: `${lat.toFixed(2)}°N, ${lon.toFixed(2)}°E`,
    latitude: lat,
    longitude: lon,
    source: 'geolocation',
  };
}

export async function fetchOpenMeteoWeather(
  location: LocationInfo,
  options?: { forceRefresh?: boolean },
): Promise<{
  weather: WeatherBundle | null;
  error: string | null;
}> {
  const cached = readCachedWeather(location.latitude, location.longitude);
  const isFresh = cached && Date.now() - cached.storedAt < CACHE_TTL_MS;

  if (isFresh && !options?.forceRefresh) {
    return {
      weather: {
        ...cached.bundle,
        location,
        isCached: true,
        isFallback: false,
      },
      error: null,
    };
  }

  try {
    const forecastParams = new URLSearchParams({
      latitude: String(location.latitude),
      longitude: String(location.longitude),
      timezone: 'auto',
      forecast_days: '7',
      current: [
        'temperature_2m',
        'relative_humidity_2m',
        'apparent_temperature',
        'is_day',
        'precipitation',
        'weather_code',
        'surface_pressure',
        'wind_speed_10m',
        'wind_direction_10m',
      ].join(','),
      hourly: [
        'temperature_2m',
        'relative_humidity_2m',
        'precipitation_probability',
        'precipitation',
        'shortwave_radiation',
        'uv_index',
      ].join(','),
      daily: [
        'weather_code',
        'temperature_2m_max',
        'temperature_2m_min',
        'sunrise',
        'sunset',
        'uv_index_max',
        'precipitation_sum',
        'precipitation_probability_max',
        'wind_speed_10m_max',
      ].join(','),
    });

    const aqiParams = new URLSearchParams({
      latitude: String(location.latitude),
      longitude: String(location.longitude),
      timezone: 'auto',
      current: [
        'us_aqi',
        'european_aqi',
        'pm10',
        'pm2_5',
        'carbon_monoxide',
        'nitrogen_dioxide',
        'sulphur_dioxide',
        'ozone',
      ].join(','),
    });

    const [forecastRes, aqiRes] = await Promise.all([
      fetch(`https://api.open-meteo.com/v1/forecast?${forecastParams.toString()}`),
      fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${aqiParams.toString()}`),
    ]);

    if (!forecastRes.ok) {
      throw new Error(`Open-Meteo forecast HTTP ${forecastRes.status}`);
    }

    const forecastJson = await forecastRes.json();
    let airQuality: AirQualityData | null = null;

    if (aqiRes.ok) {
      const aqiJson = await aqiRes.json();
      const c = aqiJson.current ?? {};
      airQuality = {
        usAqi: typeof c.us_aqi === 'number' ? Math.round(c.us_aqi) : null,
        europeanAqi:
          typeof c.european_aqi === 'number' ? Math.round(c.european_aqi) : null,
        pm25: typeof c.pm2_5 === 'number' ? c.pm2_5 : null,
        pm10: typeof c.pm10 === 'number' ? c.pm10 : null,
        no2: typeof c.nitrogen_dioxide === 'number' ? c.nitrogen_dioxide : null,
        o3: typeof c.ozone === 'number' ? c.ozone : null,
        so2: typeof c.sulphur_dioxide === 'number' ? c.sulphur_dioxide : null,
        co: typeof c.carbon_monoxide === 'number' ? c.carbon_monoxide : null,
        fetchedAt: new Date().toISOString(),
      };
    }

    const cur = forecastJson.current ?? {};
    const hourlyObj = forecastJson.hourly ?? {};
    const dailyObj = forecastJson.daily ?? {};

    const hourlyTimes: string[] = hourlyObj.time ?? [];
    const nowHourIndex = findNearestHourIndex(hourlyTimes);
    const hourly: HourlyWeatherPoint[] = hourlyTimes
      .slice(Math.max(0, nowHourIndex), Math.max(0, nowHourIndex) + 24)
      .map((time, idx) => {
        const i = Math.max(0, nowHourIndex) + idx;
        return {
          time,
          temperature: Number(hourlyObj.temperature_2m?.[i] ?? cur.temperature_2m ?? 0),
          humidity: Number(
            hourlyObj.relative_humidity_2m?.[i] ?? cur.relative_humidity_2m ?? 0,
          ),
          precipitationProb: Number(hourlyObj.precipitation_probability?.[i] ?? 0),
          precipitation: Number(hourlyObj.precipitation?.[i] ?? 0),
          shortwaveRadiation:
            typeof hourlyObj.shortwave_radiation?.[i] === 'number'
              ? hourlyObj.shortwave_radiation[i]
              : null,
        };
      });

    const dailyTimes: string[] = dailyObj.time ?? [];
    const daily: DailyForecastItem[] = dailyTimes.map((date, i) => ({
      date,
      weatherCode: Number(dailyObj.weather_code?.[i] ?? 0),
      tempMax: Number(dailyObj.temperature_2m_max?.[i] ?? 0),
      tempMin: Number(dailyObj.temperature_2m_min?.[i] ?? 0),
      precipitationSum: Number(dailyObj.precipitation_sum?.[i] ?? 0),
      precipitationProbMax: Number(dailyObj.precipitation_probability_max?.[i] ?? 0),
      windSpeedMax: Number(dailyObj.wind_speed_10m_max?.[i] ?? 0),
      uvIndexMax: Number(dailyObj.uv_index_max?.[i] ?? 0),
      sunrise: String(dailyObj.sunrise?.[i] ?? ''),
      sunset: String(dailyObj.sunset?.[i] ?? ''),
    }));

    const currentUv =
      typeof hourlyObj.uv_index?.[nowHourIndex] === 'number'
        ? hourlyObj.uv_index[nowHourIndex]
        : daily[0]?.uvIndexMax ?? 0;

    const currentRainProb =
      typeof hourlyObj.precipitation_probability?.[nowHourIndex] === 'number'
        ? hourlyObj.precipitation_probability[nowHourIndex]
        : daily[0]?.precipitationProbMax ?? null;

    const bundle: WeatherBundle = {
      location: {
        ...location,
        timezone: forecastJson.timezone || location.timezone,
      },
      fetchedAt: new Date().toISOString(),
      isCached: false,
      isFallback: false,
      current: {
        temperature: Number(cur.temperature_2m ?? 0),
        apparentTemperature: Number(cur.apparent_temperature ?? cur.temperature_2m ?? 0),
        humidity: Number(cur.relative_humidity_2m ?? 0),
        precipitation: Number(cur.precipitation ?? 0),
        precipitationProbability: currentRainProb,
        windSpeed: Number(cur.wind_speed_10m ?? 0),
        windDirection: Number(cur.wind_direction_10m ?? 0),
        surfacePressure: Number(cur.surface_pressure ?? 1013),
        uvIndex: Number(currentUv),
        weatherCode: Number(cur.weather_code ?? 0),
        isDay: Boolean(cur.is_day),
      },
      todaySunrise: daily[0]?.sunrise || null,
      todaySunset: daily[0]?.sunset || null,
      hourly,
      daily,
      airQuality,
    };

    writeCachedWeather(location.latitude, location.longitude, bundle);
    return { weather: bundle, error: null };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Weather API unreachable';
    console.warn('[Master Kissan] Open-Meteo fetch failed:', msg);

    if (cached) {
      return {
        weather: {
          ...cached.bundle,
          location,
          isCached: true,
          isFallback: true,
        },
        error: msg,
      };
    }

    return { weather: null, error: msg };
  }
}

function findNearestHourIndex(times: string[]): number {
  if (times.length === 0) return 0;
  const now = Date.now();
  let bestIdx = 0;
  let bestDiff = Infinity;
  for (let i = 0; i < times.length; i++) {
    const t = Date.parse(times[i]);
    if (!Number.isFinite(t)) continue;
    const diff = Math.abs(t - now);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIdx = i;
    }
  }
  return bestIdx;
}

export function windDegreesToCompassKey(deg: number): 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW' {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const;
  const idx = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
  return dirs[idx];
}
