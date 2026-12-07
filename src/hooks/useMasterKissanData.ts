import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  CropCatalogEntry,
  CropType,
  LanguageCode,
  LocationInfo,
  SensorReading,
  ThemeMode,
  WeatherBundle,
} from '../types/telemetry';
import {
  DEFAULT_DEVICE_ID,
  clearLocalDemoReadings,
  fetchLatestReading,
  fetchSixDayReadings,
  submitTestEsp32Reading,
  subscribeToSensorReadings,
  type SupabaseDiagnostics,
} from '../services/supabaseService';
import {
  DEFAULT_LOCATION,
  fetchOpenMeteoWeather,
  reverseLookupCoordinates,
} from '../services/openMeteoService';
import {
  assessSoilReading,
  getSmoothedLatestMoisture,
} from '../lib/calibration';
import { getCropById } from '../lib/cropCatalog';
import { resolveLightState } from '../lib/lightLogic';
import {
  generateSimulatedSixDayHistory,
  mergeSixDayHistory,
} from '../lib/historyMerge';
import { buildFieldAlerts } from '../lib/alerts';

const PREFS_KEY = 'mk_user_prefs_v2';
const LEGACY_PREFS_KEY = 'mk_user_prefs_v1';

interface StoredPrefs {
  crop?: CropType | null;
  language?: LanguageCode;
  location?: LocationInfo;
  theme?: ThemeMode;
  farmerName?: string;
  fieldName?: string;
}

function loadPrefs(): StoredPrefs {
  try {
    const rawV2 = localStorage.getItem(PREFS_KEY);
    if (rawV2) {
      return JSON.parse(rawV2) as StoredPrefs;
    }
    const rawV1 = localStorage.getItem(LEGACY_PREFS_KEY);
    if (rawV1) {
      const legacy = JSON.parse(rawV1) as StoredPrefs;
      // Preserve theme, language, location, and profile; keep crop unselected until farmer confirms
      return {
        language: legacy.language,
        location: legacy.location,
        theme: legacy.theme,
        farmerName: legacy.farmerName,
        fieldName: legacy.fieldName,
        crop: null,
      };
    }
    return {};
  } catch {
    return {};
  }
}

function savePrefs(prefs: StoredPrefs): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage errors
  }
}

export function useMasterKissanData(deviceId: string = DEFAULT_DEVICE_ID) {
  const initialPrefs = useMemo(() => loadPrefs(), []);

  const [crop, setCropState] = useState<CropType | null>(() => {
    const entry = getCropById(initialPrefs.crop);
    return entry ? entry.id : null;
  });
  const [language, setLanguageState] = useState<LanguageCode>(
    initialPrefs.language ?? 'en',
  );
  const [theme, setThemeState] = useState<ThemeMode>(
    initialPrefs.theme ?? 'forest-glass',
  );
  const [location, setLocationState] = useState<LocationInfo>(
    initialPrefs.location ?? DEFAULT_LOCATION,
  );
  const [farmerName, setFarmerNameState] = useState<string>(
    initialPrefs.farmerName ?? '',
  );
  const [fieldName, setFieldNameState] = useState<string>(
    initialPrefs.fieldName ?? '',
  );

  const [rawDbReadings, setRawDbReadings] = useState<SensorReading[]>([]);
  const [readingsLoading, setReadingsLoading] = useState<boolean>(true);
  const [diagnostics, setDiagnostics] = useState<SupabaseDiagnostics>({
    configured: false,
    status: 'local_demo_mode',
    lastFetchAt: null,
    lastError: null,
    realCount: 0,
    simulatedDbCount: 0,
    deviceId,
  });

  const [weather, setWeather] = useState<WeatherBundle | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'locating' | 'denied'>('idle');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  const setCrop = useCallback((next: CropType | null) => {
    const validId = next ? (getCropById(next)?.id ?? null) : null;
    setCropState(validId);
    savePrefs({ ...loadPrefs(), crop: validId });
  }, []);

  const setLanguage = useCallback((next: LanguageCode) => {
    setLanguageState(next);
    savePrefs({ ...loadPrefs(), language: next });
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    savePrefs({ ...loadPrefs(), theme: next });
  }, []);

  const setLocation = useCallback((next: LocationInfo) => {
    setLocationState(next);
    savePrefs({ ...loadPrefs(), location: next });
  }, []);

  const setFarmerProfile = useCallback((name: string, plot: string) => {
    setFarmerNameState(name);
    setFieldNameState(plot);
    savePrefs({ ...loadPrefs(), farmerName: name, fieldName: plot });
  }, []);

  const selectedCropEntry: CropCatalogEntry | null = useMemo(
    () => getCropById(crop),
    [crop],
  );

  // Sync theme attribute on documentElement + PWA theme-color meta tag
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute(
        'content',
        theme === 'light-natural'
          ? '#eef3ec'
          : theme === 'dark-forest'
            ? '#06110b'
            : '#113823',
      );
    }
  }, [theme]);

  const mergeIncomingReading = useCallback((incoming: SensorReading) => {
    setRawDbReadings((prev) => {
      const exists = prev.some(
        (r) => r.id === incoming.id || r.created_at === incoming.created_at,
      );
      if (exists) return prev;
      return [incoming, ...prev]
        .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
        .slice(0, 2000);
    });
    setNowMs(Date.now());
    setReadingsLoading(false);
  }, []);

  const loadReadings = useCallback(async () => {
    const res = await fetchSixDayReadings(deviceId);
    setRawDbReadings(res.readings);
    setDiagnostics(res.diagnostics);
    setNowMs(Date.now());
    setReadingsLoading(false);
  }, [deviceId]);

  const loadLatestOnly = useCallback(async () => {
    const latest = await fetchLatestReading(deviceId);
    if (latest) {
      mergeIncomingReading(latest);
    }
  }, [deviceId, mergeIncomingReading]);

  const loadWeather = useCallback(
    async (loc: LocationInfo, forceRefresh = false) => {
      setWeatherLoading(true);
      const res = await fetchOpenMeteoWeather(loc, { forceRefresh });
      setWeather(res.weather);
      setWeatherError(res.error);
      setWeatherLoading(false);
    },
    [],
  );

  // Initial telemetry + 5s lightweight latest-row check + 60s full sync + Supabase realtime
  useEffect(() => {
    void loadReadings();
    const fastPoll = window.setInterval(() => {
      void loadLatestOnly();
    }, 5_000);
    const fullSync = window.setInterval(() => {
      void loadReadings();
    }, 60_000);
    const unsubscribe = subscribeToSensorReadings(deviceId, (reading) => {
      if (reading) {
        mergeIncomingReading(reading);
      } else {
        void loadLatestOnly();
      }
    });
    return () => {
      window.clearInterval(fastPoll);
      window.clearInterval(fullSync);
      unsubscribe();
    };
  }, [deviceId, loadReadings, loadLatestOnly, mergeIncomingReading]);

  // Weather fetch on location change + 15-minute refresh
  useEffect(() => {
    void loadWeather(location, false);
    const interval = window.setInterval(() => {
      void loadWeather(location, true);
    }, 15 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, [location, loadWeather]);

  const requestGpsLocation = useCallback(() => {
    if (!('geolocation' in navigator)) {
      setGpsStatus('denied');
      return;
    }
    setGpsStatus('locating');
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const resolved = await reverseLookupCoordinates(
          pos.coords.latitude,
          pos.coords.longitude,
        );
        setGpsStatus('idle');
        setLocation(resolved);
      },
      () => {
        setGpsStatus('denied');
      },
      { enableHighAccuracy: false, timeout: 8000, maximumAge: 300_000 },
    );
  }, [setLocation]);

  const simulatedBaseline = useMemo(
    () => generateSimulatedSixDayHistory(nowMs, deviceId),
    [nowMs, deviceId],
  );

  const history = useMemo(
    () => mergeSixDayHistory(rawDbReadings, simulatedBaseline, nowMs),
    [rawDbReadings, simulatedBaseline, nowMs],
  );

  const realReadingsDesc = useMemo(
    () => rawDbReadings.filter((r) => !r.is_simulated),
    [rawDbReadings],
  );

  const latestRealReading: SensorReading | null = realReadingsDesc[0] ?? null;

  const latestDisplayReading: SensorReading | null = useMemo(() => {
    if (latestRealReading) return latestRealReading;
    return simulatedBaseline[simulatedBaseline.length - 1] ?? null;
  }, [latestRealReading, simulatedBaseline]);

  const moistureAssessment = useMemo(() => {
    if (realReadingsDesc.length > 0) {
      const smoothed = getSmoothedLatestMoisture(realReadingsDesc);
      return assessSoilReading(
        {
          soil_raw: smoothed.rawAdc,
          soil_moisture: smoothed.moisturePct,
        },
        crop,
      );
    }
    if (latestDisplayReading) {
      return assessSoilReading(latestDisplayReading, crop);
    }
    return assessSoilReading({ soil_raw: 2800, soil_moisture: 58.6 }, crop);
  }, [realReadingsDesc, latestDisplayReading, crop]);

  const lightState = useMemo(
    () =>
      resolveLightState({
        latestReading: latestRealReading,
        sunriseIso: weather?.todaySunrise ?? null,
        sunsetIso: weather?.todaySunset ?? null,
        nowMs,
      }),
    [latestRealReading, weather?.todaySunrise, weather?.todaySunset, nowMs],
  );

  const alerts = useMemo(
    () =>
      buildFieldAlerts({
        assessment: moistureAssessment,
        crop,
        weather,
      }),
    [moistureAssessment, crop, weather],
  );

  const sendTestReading = useCallback(
    async (soilRaw: number, lightLux: number | null) => {
      const result = await submitTestEsp32Reading({
        deviceId,
        soilRaw,
        lightLux,
      });
      if (result.ok) {
        await loadReadings();
      }
      return result;
    },
    [deviceId, loadReadings],
  );

  const resetLocalDemoReadings = useCallback(async () => {
    clearLocalDemoReadings();
    await loadReadings();
  }, [loadReadings]);

  return {
    crop,
    selectedCropEntry,
    setCrop,
    language,
    setLanguage,
    theme,
    setTheme,
    location,
    setLocation,
    farmerName,
    fieldName,
    setFarmerProfile,
    weather,
    weatherLoading,
    weatherError,
    refreshWeather: () => loadWeather(location, true),
    gpsStatus,
    requestGpsLocation,
    readingsLoading,
    refreshReadings: loadReadings,
    latestRealReading,
    latestDisplayReading,
    moistureAssessment,
    lightState,
    alerts,
    history,
    diagnostics,
    sendTestReading,
    resetLocalDemoReadings,
  };
}
