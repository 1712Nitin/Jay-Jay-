import type {
  AIReviewReport,
  CalibrationConfig,
  CropCatalogEntry,
  DailyAggregate,
  LanguageCode,
  MoistureAssessment,
  ResolvedLightState,
  SensorReading,
  WeatherBundle,
} from '../types/telemetry';

export interface AIReviewClientResult {
  report: AIReviewReport;
  generatedAt: string;
  model: string;
}

export class AIReviewApiError extends Error {
  readonly code: string;
  readonly status: number;

  constructor(code: string, message: string, status: number) {
    super(message);
    this.name = 'AIReviewApiError';
    this.code = code;
    this.status = status;
  }
}

export interface RequestAIReviewInput {
  language: LanguageCode;
  cropEntry: CropCatalogEntry;
  latestReading: SensorReading | null;
  moistureAssessment: MoistureAssessment | null;
  calibration: CalibrationConfig;
  lightState: ResolvedLightState;
  weather: WeatherBundle | null;
  dailyAggregates: DailyAggregate[];
}

export async function requestFieldAIReview(
  input: RequestAIReviewInput
): Promise<AIReviewClientResult> {
  const {
    language,
    cropEntry,
    latestReading,
    moistureAssessment,
    calibration,
    lightState,
    weather,
    dailyAggregates,
  } = input;

  const payload = {
    language,
    crop: {
      id: cropEntry.id,
      name: cropEntry.names[language],
      category: cropEntry.category,
      scientificName: cropEntry.thresholds.scientificName,
      rootDepthCm: cropEntry.thresholds.rootDepthCm,
      relativeReference: cropEntry.relativeReference,
      relativeNote: cropEntry.relativeNote[language],
      thresholds: {
        veryDryMax: cropEntry.thresholds.veryDryMax,
        dryMax: cropEntry.thresholds.dryMax,
        suitableMin: cropEntry.thresholds.suitableMin,
        suitableMax: cropEntry.thresholds.suitableMax,
        wetMax: cropEntry.thresholds.wetMax,
      },
    },
    soil: {
      moisturePct: moistureAssessment?.moisturePct ?? null,
      rawAdc: latestReading?.soil_raw ?? moistureAssessment?.rawAdc ?? null,
      isAirExposed: moistureAssessment?.isAirExposed ?? false,
      status: moistureAssessment?.status ?? null,
      measuredAt: latestReading?.created_at ?? null,
      isSimulated: latestReading?.is_simulated ?? false,
      calibration: {
        airThresholdRaw: calibration.airThresholdRaw,
        dryRaw: calibration.dryRaw,
        wetRaw: calibration.wetRaw,
      },
    },
    light: {
      lux: lightState.lux,
      phase: lightState.phase,
      intensityBand: lightState.intensityBand,
      mode: lightState.mode,
      isEstimated: lightState.isEstimated,
      sunriseIso: lightState.sunriseIso,
      sunsetIso: lightState.sunsetIso,
    },
    weather: {
      locationName: weather?.location.name ?? 'Ludhiana, Punjab',
      latitude: weather?.location.latitude ?? 30.901,
      longitude: weather?.location.longitude ?? 75.8573,
      isFallback: weather?.isFallback ?? true,
      current: weather?.current ?? null,
      airQuality: weather?.airQuality
        ? {
            usAqi: weather.airQuality.usAqi,
            pm25: weather.airQuality.pm25,
            pm10: weather.airQuality.pm10,
          }
        : null,
      dailyForecast: (weather?.daily ?? []).slice(0, 6).map((day) => ({
        date: day.date,
        tempMin: day.tempMin,
        tempMax: day.tempMax,
        precipitationSum: day.precipitationSum,
        precipitationProbMax: day.precipitationProbMax,
        windSpeedMax: day.windSpeedMax,
        uvIndexMax: day.uvIndexMax,
        weatherCode: day.weatherCode,
      })),
    },
    recentDailyTrends: dailyAggregates.slice(-6).map((day) => ({
      dateLabel: day.dateLabel,
      avgMoisture: day.avgMoisture,
      minMoisture: day.minMoisture,
      maxMoisture: day.maxMoisture,
      deltaFromPrevDay: day.deltaFromPrevDay,
    })),
  };

  const response = await fetch('/api/ai-review', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => null)) as
    | {
        ok?: boolean;
        report?: AIReviewReport;
        generatedAt?: string;
        model?: string;
        error?: string;
        message?: string;
      }
    | null;

  if (!response.ok || !data?.ok || !data.report) {
    throw new AIReviewApiError(
      data?.error ?? 'REQUEST_FAILED',
      data?.message ?? `AI review request failed (${response.status}).`,
      response.status
    );
  }

  return {
    report: data.report,
    generatedAt: data.generatedAt ?? new Date().toISOString(),
    model: data.model ?? 'gemini-4-hydrogen',
  };
}
