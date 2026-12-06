import { GoogleGenAI, Type } from '@google/genai';
import type { AIReviewReport } from '../src/types/telemetry.ts';

export interface AIReviewRequestPayload {
  language: 'en' | 'hi' | 'pa';
  crop: {
    id: string;
    name: string;
    category: string;
    scientificName: string;
    rootDepthCm: string;
    relativeReference: string;
    relativeNote: string;
    thresholds: {
      veryDryMax: number;
      dryMax: number;
      suitableMin: number;
      suitableMax: number;
      wetMax: number;
    };
  };
  soil: {
    moisturePct: number | null;
    rawAdc: number | null;
    isAirExposed: boolean;
    status: string | null;
    measuredAt: string | null;
    isSimulated: boolean;
    calibration: {
      airThresholdRaw: number;
      dryRaw: number;
      wetRaw: number;
    };
  };
  light: {
    lux: number | null;
    phase: string;
    intensityBand: string;
    mode: string;
    isEstimated: boolean;
    sunriseIso: string | null;
    sunsetIso: string | null;
  };
  weather: {
    locationName: string;
    latitude: number;
    longitude: number;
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
    } | null;
    airQuality: {
      usAqi: number | null;
      pm25: number | null;
      pm10: number | null;
    } | null;
    dailyForecast: Array<{
      date: string;
      tempMin: number;
      tempMax: number;
      precipitationSum: number;
      precipitationProbMax: number;
      windSpeedMax: number;
      uvIndexMax: number;
      weatherCode: number;
    }>;
  };
  recentDailyTrends?: Array<{
    dateLabel: string;
    avgMoisture: number;
    minMoisture: number;
    maxMoisture: number;
    deltaFromPrevDay: number | null;
  }>;
}

export interface AIReviewServiceResult {
  status: number;
  body:
    | {
        ok: true;
        report: AIReviewReport;
        generatedAt: string;
        model: string;
      }
    | {
        ok: false;
        error: string;
        message: string;
      };
}

const LANGUAGE_LABELS: Record<'en' | 'hi' | 'pa', string> = {
  en: 'English (simple, warm, clear farmer-friendly English)',
  hi: 'Hindi in Devanagari script (सरल और स्पष्ट किसान-अनुकूल हिन्दी)',
  pa: 'Punjabi in Gurmukhi script (ਸਰਲ ਅਤੇ ਸਪਸ਼ਟ ਕਿਸਾਨ-ਪੱਖੀ ਪੰਜਾਬੀ)',
};

const SYSTEM_INSTRUCTION = [
  'You are Master Kissan AI Agronomist, an experienced, empathetic Indian agricultural advisor helping Indian farmers (kissans) make safe, practical daily field decisions.',
  'You receive complete raw field telemetry: calibrated soil moisture %, raw ESP32 ADC reading, probe air-exposure status, light/lux sensor or daylight estimate, live weather, 6-day forecast, air quality, and the farmer’s confirmed crop/vegetable/plant with its assumed optimal soil moisture thresholds relative to Wheat and Tulsi baselines.',
  'CRITICAL RULES:',
  '1. Translate raw telemetry into crystal-clear, practical farmer guidance. Do NOT dump raw ADC numbers, GPIO pins, or confusing engineering jargon inside your farmer-facing advice unless briefly clarifying that the soil sensor probe looks unplugged or held in air (when isAirExposed is true).',
  '2. Always explain clearly: (a) what is currently GOOD in the field, (b) what is BAD or needs attention right now, and (c) concrete step-by-step actions the farmer should take today and over the next 2-3 days.',
  '3. Compare soil moisture directly against the selected crop’s suitableMin–suitableMax range and relative baseline, AND cross-check with upcoming rain probability, temperature, wind, UV, and humidity before recommending irrigation or spraying.',
  '4. If soil data is missing or isAirExposed is true, clearly tell the farmer that the soil sensor appears placed above soil / not receiving live wet-soil readings yet, and give weather/crop advice based on the remaining live weather and forecast data without fabricating soil readings.',
  '5. Write the ENTIRE JSON string output values strictly in the requested target language.',
  '6. Keep bullet items concise (1-2 short sentences each): 2-4 items in whatsGood, 1-4 items in whatsBad (if everything looks great, explain minor watch-outs like upcoming heat/rain or state no critical issues), and 2-4 concrete steps in actionPlan.',
].join('\n');

function isValidPayload(value: unknown): value is AIReviewRequestPayload {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  if (v.language !== 'en' && v.language !== 'hi' && v.language !== 'pa') return false;
  if (!v.crop || typeof v.crop !== 'object') return false;
  const crop = v.crop as Record<string, unknown>;
  if (typeof crop.id !== 'string' || !crop.id.trim()) return false;
  if (typeof crop.name !== 'string' || !crop.name.trim()) return false;
  if (!v.soil || typeof v.soil !== 'object') return false;
  if (!v.light || typeof v.light !== 'object') return false;
  if (!v.weather || typeof v.weather !== 'object') return false;
  return true;
}

function normalizeStatus(status: unknown): AIReviewReport['overallStatus'] {
  if (status === 'good' || status === 'attention' || status === 'critical') {
    return status;
  }
  return 'attention';
}

function normalizeStringArray(arr: unknown, fallback: string[] = []): string[] {
  if (!Array.isArray(arr)) return fallback;
  return arr
    .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
    .map((item) => item.trim())
    .slice(0, 6);
}

export async function generateFieldAIReview(rawBody: unknown): Promise<AIReviewServiceResult> {
  if (!isValidPayload(rawBody)) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'INVALID_REQUEST_PAYLOAD',
        message: 'Select a valid crop and provide telemetry data before requesting an AI review.',
      },
    };
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return {
      status: 503,
      body: {
        ok: false,
        error: 'GEMINI_API_KEY_NOT_CONFIGURED',
        message: 'AI Review server key is not configured yet.',
      },
    };
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const targetLanguage = LANGUAGE_LABELS[rawBody.language];
    const prompt = [
      `Target output language: ${targetLanguage}`,
      'Analyze the following live Master Kissan field telemetry JSON and produce a complete agronomic review:',
      JSON.stringify(rawBody, null, 2),
    ].join('\n\n');

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            overallStatus: {
              type: Type.STRING,
              description: "Overall field health status: strictly one of 'good', 'attention', or 'critical'.",
            },
            headline: {
              type: Type.STRING,
              description: 'Short 4-9 word verdict headline in the target language.',
            },
            summary: {
              type: Type.STRING,
              description: '2-3 sentence plain-language summary of current soil, weather, and crop readiness in the target language.',
            },
            whatsGood: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of 2-4 positive observations about soil, light, temperature, or upcoming weather in the target language.',
            },
            whatsBad: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of 1-4 risks, stresses, sensor issues, or unfavorable conditions in the target language.',
            },
            actionPlan: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'List of 2-4 concrete, prioritized next steps for the farmer in the target language.',
            },
            irrigationAdvice: {
              type: Type.STRING,
              description: 'Clear watering / drainage recommendation factoring in crop moisture thresholds and rain forecast in the target language.',
            },
            weatherImpactNote: {
              type: Type.STRING,
              description: 'Brief note on how temperature, wind, UV, humidity, and air quality affect the crop over the next few days in the target language.',
            },
          },
          required: [
            'overallStatus',
            'headline',
            'summary',
            'whatsGood',
            'whatsBad',
            'actionPlan',
            'irrigationAdvice',
            'weatherImpactNote',
          ],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      return {
        status: 502,
        body: {
          ok: false,
          error: 'EMPTY_AI_RESPONSE',
          message: 'Gemini returned an empty response. Please try again.',
        },
      };
    }

    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    const report: AIReviewReport = {
      overallStatus: normalizeStatus(parsed.overallStatus),
      headline: typeof parsed.headline === 'string' && parsed.headline.trim() ? parsed.headline.trim() : rawBody.crop.name,
      summary: typeof parsed.summary === 'string' ? parsed.summary.trim() : '',
      whatsGood: normalizeStringArray(parsed.whatsGood),
      whatsBad: normalizeStringArray(parsed.whatsBad),
      actionPlan: normalizeStringArray(parsed.actionPlan),
      irrigationAdvice: typeof parsed.irrigationAdvice === 'string' ? parsed.irrigationAdvice.trim() : '',
      weatherImpactNote: typeof parsed.weatherImpactNote === 'string' ? parsed.weatherImpactNote.trim() : '',
    };

    return {
      status: 200,
      body: {
        ok: true,
        report,
        generatedAt: new Date().toISOString(),
        model: 'gemini-4-hydrogen',
      },
    };
  } catch (error) {
    const errObj = error as { status?: number; code?: string; message?: string };
    const statusCode = typeof errObj?.status === 'number' && errObj.status >= 400 && errObj.status < 600 ? errObj.status : 502;
    const message =
      error instanceof Error && error.message
        ? error.message
        : 'Unable to generate AI field review right now.';
    return {
      status: statusCode,
      body: {
        ok: false,
        error: typeof errObj?.code === 'string' ? errObj.code : 'GEMINI_API_ERROR',
        message,
      },
    };
  }
}
