export type CropType = string;

export type CropCategory = 'grain' | 'vegetable' | 'plant';

export interface CropCatalogEntry {
  id: string;
  emoji: string;
  category: CropCategory;
  names: Record<LanguageCode, string>;
  subtitles: Record<LanguageCode, string>;
  relativeReference: 'wheat' | 'tulsi' | 'paddy' | 'succulent';
  relativeNote: Record<LanguageCode, string>;
  thresholds: CropMoistureThresholds;
}

export interface AIReviewReport {
  overallStatus: 'good' | 'attention' | 'critical';
  headline: string;
  summary: string;
  whatsGood: string[];
  whatsBad: string[];
  actionPlan: string[];
  irrigationAdvice: string;
  weatherImpactNote: string;
}

export type LanguageCode = 'en' | 'hi' | 'pa';

export type ThemeMode = 'forest-glass' | 'dark-forest' | 'light-natural';

export type AlertSeverity = 'good' | 'attention' | 'critical' | 'water';

export interface FieldAlert {
  id: string;
  kind: 'soil' | 'rain' | 'wind' | 'sun' | 'air';
  severity: AlertSeverity;
  titleKey: string;
  bodyKey: string;
}

export type LightSourceType = 'bh1750' | 'open_meteo_fallback' | 'unavailable';

export type MoistureStatusKey =
  | 'very_dry'
  | 'dry'
  | 'suitable'
  | 'wet'
  | 'very_wet';

export interface CalibrationConfig {
  airThresholdRaw: number;
  dryRaw: number;
  wetRaw: number;
}

export interface SensorReading {
  id: number | string;
  created_at: string;
  device_id: string;
  soil_raw: number;
  soil_moisture: number;
  light_lux: number | null;
  light_source: LightSourceType;
  is_simulated: boolean;
}

export interface CropMoistureThresholds {
  crop: CropType;
  veryDryMax: number;
  dryMax: number;
  suitableMin: number;
  suitableMax: number;
  wetMax: number;
  rootDepthCm: string;
  scientificName: string;
}

export interface MoistureAssessment {
  moisturePct: number;
  rawAdc: number;
  isAirExposed: boolean;
  status: MoistureStatusKey;
  thresholds: CropMoistureThresholds;
}

export type DaylightPhase = 'daylight' | 'nighttime' | 'twilight';

export interface ResolvedLightState {
  mode: 'measured_bh1750' | 'open_meteo_fallback';
  lux: number | null;
  phase: DaylightPhase;
  intensityBand: 'dark' | 'low_light' | 'moderate_daylight' | 'bright_sunlight' | 'estimated_day' | 'estimated_night';
  sunriseIso: string | null;
  sunsetIso: string | null;
  isEstimated: boolean;
}

export interface MergedHistoryPoint {
  timestamp: string;
  label: string;
  dayKey: string;
  soilMoisture: number;
  soilRaw: number;
  lightLux: number | null;
  isSimulated: boolean;
  sampleCount: number;
  daylightEstimated: boolean;
}

export interface DailyAggregate {
  dayKey: string;
  dateLabel: string;
  avgMoisture: number;
  minMoisture: number;
  maxMoisture: number;
  deltaFromPrevDay: number | null;
  avgLux: number | null;
  maxLux: number | null;
  realCount: number;
  simulatedCount: number;
}

export interface LocationInfo {
  name: string;
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  source: 'default' | 'search' | 'geolocation';
}

export interface DailyForecastItem {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipitationSum: number;
  precipitationProbMax: number;
  windSpeedMax: number;
  uvIndexMax: number;
  sunrise: string;
  sunset: string;
}

export interface HourlyWeatherPoint {
  time: string;
  temperature: number;
  humidity: number;
  precipitationProb: number;
  precipitation: number;
  shortwaveRadiation: number | null;
}

export interface AirQualityData {
  usAqi: number | null;
  europeanAqi: number | null;
  pm25: number | null;
  pm10: number | null;
  no2: number | null;
  o3: number | null;
  so2: number | null;
  co: number | null;
  fetchedAt: string;
}

export interface WeatherBundle {
  location: LocationInfo;
  fetchedAt: string;
  isCached: boolean;
  isFallback: boolean;
  current: {
    temperature: number;
    apparentTemperature: number;
    humidity: number;
    precipitation: number;
    precipitationProbability: number | null;
    windSpeed: number;
    windDirection: number;
    surfacePressure: number;
    uvIndex: number;
    weatherCode: number;
    isDay: boolean;
  };
  todaySunrise: string | null;
  todaySunset: string | null;
  hourly: HourlyWeatherPoint[];
  daily: DailyForecastItem[];
  airQuality: AirQualityData | null;
}
