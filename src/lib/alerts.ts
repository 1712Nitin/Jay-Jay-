import type {
  CropType,
  FieldAlert,
  MoistureAssessment,
  WeatherBundle,
} from '../types/telemetry';

/**
 * Generates grounded, farmer-friendly agricultural field alerts from
 * real crop soil moisture assessment and live Open-Meteo weather/AQI data.
 */
export function buildFieldAlerts(params: {
  assessment: MoistureAssessment;
  crop: CropType | null;
  weather: WeatherBundle | null;
}): FieldAlert[] {
  const { assessment, crop, weather } = params;
  const alerts: FieldAlert[] = [];

  // 1. Soil moisture alert
  if (assessment.isAirExposed) {
    alerts.push({
      id: 'soil-air',
      kind: 'soil',
      severity: 'attention',
      titleKey: 'alertSoilAirTitle',
      bodyKey: 'alertSoilAirBody',
    });
  } else if (crop) {
    const suffix = crop === 'tulsi' ? 'Tulsi' : crop === 'wheat' ? 'Wheat' : 'Crop';
    if (assessment.status === 'very_dry') {
      alerts.push({
        id: 'soil-very-dry',
        kind: 'soil',
        severity: 'critical',
        titleKey: 'alertSoilVeryDryTitle',
        bodyKey: `rec${suffix}VeryDry`,
      });
    } else if (assessment.status === 'dry') {
      alerts.push({
        id: 'soil-dry',
        kind: 'soil',
        severity: 'attention',
        titleKey: 'alertSoilDryTitle',
        bodyKey: `rec${suffix}Dry`,
      });
    } else if (assessment.status === 'suitable') {
      alerts.push({
        id: 'soil-good',
        kind: 'soil',
        severity: 'good',
        titleKey: 'alertSoilGoodTitle',
        bodyKey: `rec${suffix}Suitable`,
      });
    } else if (assessment.status === 'wet') {
      alerts.push({
        id: 'soil-wet',
        kind: 'soil',
        severity: 'water',
        titleKey: 'alertSoilWetTitle',
        bodyKey: `rec${suffix}Wet`,
      });
    } else {
      alerts.push({
        id: 'soil-very-wet',
        kind: 'soil',
        severity: 'critical',
        titleKey: 'alertSoilVeryWetTitle',
        bodyKey: `rec${suffix}VeryWet`,
      });
    }
  }

  if (weather) {
    // 2. Rain forecast alert (next 48h)
    const rainExpected = weather.daily
      .slice(0, 2)
      .some((d) => d.precipitationProbMax >= 50 || d.precipitationSum >= 4);
    if (rainExpected) {
      alerts.push({
        id: 'weather-rain',
        kind: 'rain',
        severity: 'water',
        titleKey: 'alertRainTitle',
        bodyKey: 'alertRainBody',
      });
    }

    // 3. Wind spraying alert
    if (weather.current.windSpeed > 15) {
      alerts.push({
        id: 'weather-wind',
        kind: 'wind',
        severity: 'attention',
        titleKey: 'alertWindHighTitle',
        bodyKey: 'alertWindHighBody',
      });
    }

    // 4. Temperature / UV field work alert
    const maxUv = weather.daily[0]?.uvIndexMax ?? weather.current.uvIndex;
    if (weather.current.temperature >= 36 || maxUv >= 7) {
      alerts.push({
        id: 'weather-heat',
        kind: 'sun',
        severity: 'attention',
        titleKey: 'alertHeatTitle',
        bodyKey: 'alertHeatBody',
      });
    } else if (weather.current.temperature <= 5) {
      alerts.push({
        id: 'weather-cold',
        kind: 'sun',
        severity: 'water',
        titleKey: 'alertColdTitle',
        bodyKey: 'alertColdBody',
      });
    }

    // 5. Poor Air Quality advisory
    if (
      weather.airQuality?.usAqi !== null &&
      weather.airQuality?.usAqi !== undefined &&
      weather.airQuality.usAqi > 150
    ) {
      alerts.push({
        id: 'air-poor',
        kind: 'air',
        severity: 'attention',
        titleKey: 'alertAirPoorTitle',
        bodyKey: 'alertAirPoorBody',
      });
    }
  }

  return alerts;
}
