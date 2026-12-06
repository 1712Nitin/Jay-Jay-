import type { CropType, LanguageCode, MoistureStatusKey, ThemeMode } from '../types/telemetry';

export interface TranslationPack {
  brandName: string;
  nav: {
    dashboard: string;
    weather: string;
    cropGuide: string;
    settings: string;
  };
  languages: {
    en: string;
    hi: string;
    pa: string;
  };
  themes: Record<ThemeMode, string>;
  crops: {
    tulsi: string;
    wheat: string;
    tulsiSub: string;
    wheatSub: string;
  };
  contextBar: {
    cropLabel: string;
    chooseCropBtn: string;
    chooseCropHint: string;
    changeCropBtn: string;
    aiReviewBtn: string;
    aiReviewSelectFirst: string;
    locationLabel: string;
    changeLocation: string;
    useMyLocation: string;
    latestReading: string;
    sampleTrend: string;
    liveField: string;
    refreshNow: string;
    offlineBadge: string;
    connectedBadge: string;
  };
  tiles: {
    soilTitle: string;
    soilEstimateHint: string;
    soilSelectCropPrompt: string;
    soilAllCropsLabel: string;
    soilAirTitle: string;
    soilAirBody: string;
    idealZone: string;
    tempTitle: string;
    feelsLike: string;
    tempCool: string;
    tempComfort: string;
    tempWarm: string;
    tempHot: string;
    humidityTitle: string;
    humidityDry: string;
    humidityBalanced: string;
    humidityHigh: string;
    lightTitle: string;
    lightMeasuredLabel: string;
    lightSunScheduleLabel: string;
    lightBrightSun: string;
    lightModerateDay: string;
    lightLowLight: string;
    lightDarkNight: string;
    daylightLabel: string;
    nighttimeLabel: string;
    twilightLabel: string;
    sunriseLabel: string;
    sunsetLabel: string;
    weatherTitle: string;
    rainChance: string;
    windLabel: string;
    viewForecast: string;
    aqiTitle: string;
    aqiGood: string;
    aqiModerate: string;
    aqiPoor: string;
    aqiUnhealthy: string;
    loadingText: string;
    unavailableText: string;
    retry: string;
  };
  moistureStatus: Record<MoistureStatusKey, string>;
  recommendations: {
    tulsi: Record<MoistureStatusKey, string>;
    wheat: Record<MoistureStatusKey, string>;
    crop: Record<MoistureStatusKey, string>;
  };
  alerts: {
    panelTitle: string;
    bellLabel: string;
    markAllRead: string;
    noAlerts: string;
    severityLabels: {
      good: string;
      attention: string;
      critical: string;
      water: string;
    };
    messages: {
      alertSoilAirTitle: string;
      alertSoilAirBody: string;
      alertSoilVeryDryTitle: string;
      alertSoilDryTitle: string;
      alertSoilGoodTitle: string;
      alertSoilWetTitle: string;
      alertSoilVeryWetTitle: string;
      recTulsiVeryDry: string;
      recTulsiDry: string;
      recTulsiSuitable: string;
      recTulsiWet: string;
      recTulsiVeryWet: string;
      recWheatVeryDry: string;
      recWheatDry: string;
      recWheatSuitable: string;
      recWheatWet: string;
      recWheatVeryWet: string;
      recCropVeryDry: string;
      recCropDry: string;
      recCropSuitable: string;
      recCropWet: string;
      recCropVeryWet: string;
      alertRainTitle: string;
      alertRainBody: string;
      alertWindHighTitle: string;
      alertWindHighBody: string;
      alertHeatTitle: string;
      alertHeatBody: string;
      alertColdTitle: string;
      alertColdBody: string;
      alertAirPoorTitle: string;
      alertAirPoorBody: string;
    };
  };
  history: {
    title: string;
    subtitle: string;
    exportCsv: string;
    legendLive: string;
    legendSample: string;
    legendIdeal: string;
    soilTab: string;
    lightTab: string;
    dailySummaryTitle: string;
    noLightHistoryNote: string;
    colDate: string;
    colAvg: string;
    colMinMax: string;
    colChange: string;
    colLight: string;
    colSource: string;
    sourceLive: string;
    sourceMixed: string;
    sourceSample: string;
    today: string;
  };
  weatherPage: {
    title: string;
    subtitle: string;
    backToDashboard: string;
    currentTitle: string;
    airQualityTitle: string;
    hourlyTitle: string;
    forecastTitle: string;
    agroWeatherTitle: string;
    cachedNotice: string;
    dataOriginNote: string;
    usAqi: string;
    euAqi: string;
    pressure: string;
    uvIndex: string;
    precipitation: string;
    pollutants: {
      pm25: string;
      pm10: string;
      no2: string;
      o3: string;
      so2: string;
      co: string;
    };
    agroAdvisories: {
      irrigationTitle: string;
      sprayTitle: string;
      heatUvTitle: string;
      rainExpected: string;
      dryForecast: string;
      calmWindSpray: string;
      highWindSpray: string;
      highUvWarn: string;
      moderateUvOk: string;
    };
    forecastCols: {
      day: string;
      condition: string;
      tempRange: string;
      rain: string;
      wind: string;
      uv: string;
    };
    compass: Record<'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW', string>;
    wmo: {
      clear: string;
      clearNight: string;
      partlyCloudy: string;
      overcast: string;
      fog: string;
      drizzle: string;
      rain: string;
      heavyRain: string;
      thunderstorm: string;
    };
  };
  locationModal: {
    title: string;
    searchPlaceholder: string;
    searchButton: string;
    useGpsButton: string;
    gpsDeniedNote: string;
    searching: string;
    noResults: string;
    quickPresets: string;
    close: string;
  };
  cropModal: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    grainsCategory: string;
    vegetablesCategory: string;
    plantsCategory: string;
    emptySearch: string;
    goodMoistureLabel: string;
    dryBelowLabel: string;
    wetAboveLabel: string;
    rootDepthLabel: string;
    wheatBaselineTag: string;
    tulsiBaselineTag: string;
    confirmButton: string;
    promptPickOne: string;
    close: string;
  };
  aiReviewModal: {
    title: string;
    subtitle: string;
    generatedForLabel: string;
    analyzingTitle: string;
    analyzingBody: string;
    statusGood: string;
    statusAttention: string;
    statusCritical: string;
    whatsGoodTitle: string;
    whatsBadTitle: string;
    actionPlanTitle: string;
    irrigationTitle: string;
    weatherImpactTitle: string;
    keyNotConfiguredTitle: string;
    keyNotConfiguredBody: string;
    errorTitle: string;
    retryBtn: string;
    refreshBtn: string;
    close: string;
  };
  cropGuide: {
    title: string;
    subtitle: string;
    guideTableTitle: string;
    colStage: string;
    colRange: string;
    colMeaning: string;
    fieldScienceTitle: string;
    fieldScienceP1: string;
    fieldScienceP2: string;
    sunlightScienceTitle: string;
    sunlightScienceBody: string;
    helpTitle: string;
    helpStep1Title: string;
    helpStep1Body: string;
    helpStep2Title: string;
    helpStep2Body: string;
    helpStep3Title: string;
    helpStep3Body: string;
  };
  settingsPage: {
    title: string;
    subtitle: string;
    profileTitle: string;
    farmerNameLabel: string;
    farmerNamePlaceholder: string;
    plotNameLabel: string;
    plotNamePlaceholder: string;
    saveProfile: string;
    profileSaved: string;
    appearanceTitle: string;
    themeLabel: string;
    languageLabel: string;
    fieldPrefsTitle: string;
    pwaTitle: string;
    pwaInstallBtn: string;
    pwaInstalledLabel: string;
    pwaIosGuideBtn: string;
    pwaIosInstructions: string;
    pwaBrowserHint: string;
    helpBtn: string;
    adminSectionTitle: string;
    adminSectionDesc: string;
    adminOpenBtn: string;
    adminBackBtn: string;
  };
  pwa: {
    installApp: string;
    iosInstall: string;
    iosModalTitle: string;
    iosStep1: string;
    iosStep2: string;
    close: string;
  };
  systemPage: {
    title: string;
    subtitle: string;
    diagnosticsTitle: string;
    supabaseStatus: string;
    connected: string;
    localDemo: string;
    connIssue: string;
    realRows: string;
    simRows: string;
    deviceLabel: string;
    testPayloadTitle: string;
    testPayloadDesc: string;
    rawAdcInput: string;
    luxInput: string;
    omitBh1750: string;
    sendTestReading: string;
    clearDemoReadings: string;
    firmwareTitle: string;
    downloadIno: string;
    copyCode: string;
    copied: string;
    wiringTitle: string;
    schemaTitle: string;
    downloadSql: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationPack> = {
  en: {
    brandName: 'Master Kissan',
    nav: {
      dashboard: 'Field Home',
      weather: 'Weather',
      cropGuide: 'Crop Guide',
      settings: 'Settings',
    },
    languages: {
      en: 'English',
      hi: 'हिन्दी',
      pa: 'ਪੰਜਾਬੀ',
    },
    themes: {
      'forest-glass': 'Forest Glass',
      'dark-forest': 'Dark Forest',
      'light-natural': 'Light Natural',
    },
    crops: {
      tulsi: 'Tulsi',
      wheat: 'Wheat',
      tulsiSub: 'Aromatic herb · Needs airy, well-drained soil',
      wheatSub: 'Cereal crop · Needs steady root moisture',
    },
    contextBar: {
      cropLabel: 'Crop',
      chooseCropBtn: 'Choose Crop',
      chooseCropHint: 'Pick crop, vegetable, or plant',
      changeCropBtn: 'Change',
      aiReviewBtn: 'Get AI Review',
      aiReviewSelectFirst: 'Select and confirm a crop first to unlock AI Review',
      locationLabel: 'Field Location',
      changeLocation: 'Change',
      useMyLocation: 'Use GPS',
      latestReading: 'Updated',
      sampleTrend: 'Sample Trend',
      liveField: 'Live Field Sensor',
      refreshNow: 'Refresh',
      offlineBadge: 'Offline · Saved view',
      connectedBadge: 'Live',
    },
    tiles: {
      soilTitle: 'Soil Moisture',
      soilEstimateHint: 'Estimated field moisture for your crop',
      soilSelectCropPrompt: 'Choose your crop above to unlock tailored moisture targets and AI review.',
      soilAllCropsLabel: 'General Field Soil',
      soilAirTitle: 'Sensor Placed Above Soil',
      soilAirBody:
        'The moisture probe is currently in dry air. Place it cleanly in the soil near the plant roots for a field reading.',
      idealZone: 'Best range',
      tempTitle: 'Air Temperature',
      feelsLike: 'Feels like',
      tempCool: 'Cool conditions',
      tempComfort: 'Comfortable for crop',
      tempWarm: 'Warm weather',
      tempHot: 'High heat',
      humidityTitle: 'Air Humidity',
      humidityDry: 'Dry air',
      humidityBalanced: 'Balanced air moisture',
      humidityHigh: 'High humidity',
      lightTitle: 'Sunlight',
      lightMeasuredLabel: 'Measured sunlight',
      lightSunScheduleLabel: 'Day & night cycle',
      lightBrightSun: 'Bright direct sun',
      lightModerateDay: 'Soft daylight',
      lightLowLight: 'Shaded or cloudy',
      lightDarkNight: 'Nighttime',
      daylightLabel: 'Daytime',
      nighttimeLabel: 'Nighttime',
      twilightLabel: 'Dawn / Dusk',
      sunriseLabel: 'Sunrise',
      sunsetLabel: 'Sunset',
      weatherTitle: 'Local Weather',
      rainChance: 'Rain chance',
      windLabel: 'Wind',
      viewForecast: 'View 6-day forecast',
      aqiTitle: 'Air Quality',
      aqiGood: 'Clean air',
      aqiModerate: 'Moderate',
      aqiPoor: 'Hazy / Poor',
      aqiUnhealthy: 'Unhealthy air',
      loadingText: 'Updating weather...',
      unavailableText: 'Weather update paused. Check connection.',
      retry: 'Try again',
    },
    moistureStatus: {
      very_dry: 'Very dry',
      dry: 'Dry',
      suitable: 'Good moisture',
      wet: 'Wet',
      very_wet: 'Too wet',
    },
    recommendations: {
      tulsi: {
        very_dry: 'Soil is very dry for Tulsi. Water gently right away so leaves do not wilt.',
        dry: 'Your Tulsi field may need light watering soon. Keep drainage clear.',
        suitable: 'Soil moisture is good for your Tulsi crop. Roots have water and air.',
        wet: 'Soil already has plenty of water for Tulsi. Wait before watering again.',
        very_wet: 'Too much water for Tulsi. Stop watering and let extra water drain.',
      },
      wheat: {
        very_dry: 'Wheat soil is very dry. Water soon, especially during root growth or grain filling.',
        dry: 'Wheat soil moisture is getting low. Plan your next irrigation within 1–2 days.',
        suitable: 'Soil moisture is good for your Wheat crop. Steady growth conditions.',
        wet: 'Soil is well watered from recent irrigation or rain. Hold the next watering.',
        very_wet: 'Soil is heavily soaked. Pause irrigation and drain standing surface water.',
      },
      crop: {
        very_dry: 'Soil is very dry for {crop}. Water promptly so roots stay healthy.',
        dry: 'Soil moisture is getting low for {crop}. Plan light irrigation soon.',
        suitable: 'Soil moisture is in a good, healthy range for {crop}.',
        wet: 'Soil already has ample moisture for {crop}. Wait before watering again.',
        very_wet: 'Soil is overly soaked for {crop}. Pause watering and ensure excess water drains.',
      },
    },
    alerts: {
      panelTitle: 'Field Insights & Alerts',
      bellLabel: 'Field notifications',
      markAllRead: 'Mark read',
      noAlerts: 'No urgent alerts right now.',
      severityLabels: {
        good: 'Good',
        attention: 'Attention',
        critical: 'Action Needed',
        water: 'Water Notice',
      },
      messages: {
        alertSoilAirTitle: 'Check Soil Sensor Placement',
        alertSoilAirBody: 'The field probe appears to be in open air. Insert it into moist soil near crop roots.',
        alertSoilVeryDryTitle: 'Field Needs Watering Now',
        alertSoilDryTitle: 'Watering Needed Soon',
        alertSoilGoodTitle: 'Soil Moisture Is Good',
        alertSoilWetTitle: 'Pause Watering for Now',
        alertSoilVeryWetTitle: 'Excess Water Warning',
        recTulsiVeryDry: 'Soil is very dry for Tulsi. Apply gentle irrigation soon.',
        recTulsiDry: 'Soil is drying out. Plan a light watering while keeping drainage open.',
        recTulsiSuitable: 'Soil moisture is in the healthy range for your Tulsi plants.',
        recTulsiWet: 'Soil already has enough moisture for Tulsi. Skip watering today.',
        recTulsiVeryWet: 'Soil is overly wet for Tulsi. Ensure water can drain away from roots.',
        recWheatVeryDry: 'Wheat root zone is very dry. Irrigate promptly to protect crop vigor.',
        recWheatDry: 'Moisture is dropping. Schedule your next wheat irrigation soon.',
        recWheatSuitable: 'Soil moisture is in the ideal zone for healthy Wheat growth.',
        recWheatWet: 'Topsoil is already wet. Delay the next irrigation cycle.',
        recWheatVeryWet: 'Soil is saturated. Stop irrigation and clear standing water.',
        recCropVeryDry: 'Soil is very dry for your selected crop. Water promptly to protect roots.',
        recCropDry: 'Soil moisture is dropping below the ideal zone. Plan watering soon.',
        recCropSuitable: 'Soil moisture is in the healthy range for your selected crop.',
        recCropWet: 'Soil already holds plenty of water. Skip watering today.',
        recCropVeryWet: 'Soil is overly wet. Pause irrigation and allow drainage.',
        alertRainTitle: 'Rain Expected Ahead',
        alertRainBody: 'Rain is forecast in the next 48 hours. Plan irrigation accordingly to save water.',
        alertWindHighTitle: 'Strong Wind — Avoid Spraying',
        alertWindHighBody: 'Wind speed is high today. Wait for calmer air before spraying crops.',
        alertHeatTitle: 'Strong Midday Sun & Heat',
        alertHeatBody: 'High sun and heat expected. Avoid transplanting seedlings during midday hours.',
        alertColdTitle: 'Cool Field Conditions',
        alertColdBody: 'Temperatures are cool. Monitor young or sensitive plants overnight.',
        alertAirPoorTitle: 'Hazy Air Quality',
        alertAirPoorBody: 'Air quality is poor today. Take care during extended outdoor fieldwork.',
      },
    },
    history: {
      title: '6-Day Field Moisture & Light History',
      subtitle: 'Watch how your field moisture changes over the last 6 days. Real field readings replace sample trends automatically.',
      exportCsv: 'Download CSV',
      legendLive: 'Live Field Readings',
      legendSample: 'Sample Reference',
      legendIdeal: 'Ideal Crop Zone',
      soilTab: 'Soil Moisture',
      lightTab: 'Sunlight Trend',
      dailySummaryTitle: 'Daily Summary (Last 6 Days)',
      noLightHistoryNote: 'Sunlight readings will appear here automatically once your field light sensor begins recording.',
      colDate: 'Date',
      colAvg: 'Daily Avg',
      colMinMax: 'Low / High',
      colChange: 'Change',
      colLight: 'Sunlight',
      colSource: 'Record Type',
      sourceLive: 'Field Reading',
      sourceMixed: 'Field + Sample',
      sourceSample: 'Sample Reference',
      today: 'Today',
    },
    weatherPage: {
      title: 'Weather & Field Sky Forecast',
      subtitle: 'Live local weather, sunrise and sunset times, air quality, and 6-day farming forecast.',
      backToDashboard: 'Back to Field Home',
      currentTitle: 'Current Sky & Conditions',
      airQualityTitle: 'Air Quality Details',
      hourlyTitle: 'Next 24 Hours: Temperature & Rain Chance',
      forecastTitle: '6-Day Weather Forecast',
      agroWeatherTitle: 'Weather Advisories for Your Field',
      cachedNotice: 'Showing your latest saved weather update.',
      dataOriginNote: 'Forecast provided by Open-Meteo for your selected location.',
      usAqi: 'Air Quality Index',
      euAqi: 'Regional Index',
      pressure: 'Air Pressure',
      uvIndex: 'Sun Strength (UV)',
      precipitation: 'Rainfall',
      pollutants: {
        pm25: 'Fine Dust (PM2.5)',
        pm10: 'Coarse Dust (PM10)',
        no2: 'Nitrogen Dioxide',
        o3: 'Ozone',
        so2: 'Sulfur Dioxide',
        co: 'Carbon Monoxide',
      },
      agroAdvisories: {
        irrigationTitle: 'Irrigation Planning',
        sprayTitle: 'Crop Spraying Window',
        heatUvTitle: 'Sun & Field Work',
        rainExpected: 'Rain is expected in the next 48 hours. Plan irrigation accordingly.',
        dryForecast: 'Dry skies ahead. Use your live soil moisture level to time watering.',
        calmWindSpray: 'Winds are calm right now, making it a safe window for spraying.',
        highWindSpray: 'Wind is strong today. Postpone spraying so mist does not drift away.',
        highUvWarn: 'Strong midday sun ahead. Schedule planting or transplanting for morning or evening.',
        moderateUvOk: 'Sun levels are comfortable for daytime field work.',
      },
      forecastCols: {
        day: 'Day',
        condition: 'Sky',
        tempRange: 'Low / High',
        rain: 'Rain',
        wind: 'Wind',
        uv: 'Sun UV',
      },
      compass: {
        N: 'N',
        NE: 'NE',
        E: 'E',
        SE: 'SE',
        S: 'S',
        SW: 'SW',
        W: 'W',
        NW: 'NW',
      },
      wmo: {
        clear: 'Sunny & Clear',
        clearNight: 'Clear Night',
        partlyCloudy: 'Partly Cloudy',
        overcast: 'Cloudy',
        fog: 'Foggy / Mist',
        drizzle: 'Light Drizzle',
        rain: 'Rain',
        heavyRain: 'Heavy Rain',
        thunderstorm: 'Thunderstorm',
      },
    },
    locationModal: {
      title: 'Choose Your Field Location',
      searchPlaceholder: 'Search village, town, city, or PIN code (e.g. Ludhiana or 141001)',
      searchButton: 'Search',
      useGpsButton: 'Use My Current Location (GPS)',
      gpsDeniedNote: 'Location permission was off. Search your village, city, or PIN code below instead.',
      searching: 'Finding locations...',
      noResults: 'No matching places found. Try a nearby town or 6-digit PIN code.',
      quickPresets: 'Major Farming Regions',
      close: 'Close',
    },
    cropModal: {
      title: 'Choose Your Crop, Vegetable, or Plant',
      subtitle: 'Search across major Indian field crops, vegetables, and herbs. Moisture zones are calibrated relative to Wheat and Tulsi.',
      searchPlaceholder: 'Search crop, vegetable, or plant (e.g. Tomato, Rice, Potato, Aloe Vera)...',
      allCategories: 'All',
      grainsCategory: 'Field Crops & Grains',
      vegetablesCategory: 'Vegetables',
      plantsCategory: 'Herbs, Fruits & Plants',
      emptySearch: 'No matching crop, vegetable, or plant found. Try a different spelling.',
      goodMoistureLabel: 'Good Soil Moisture',
      dryBelowLabel: 'Needs Watering',
      wetAboveLabel: 'Excess Moisture',
      rootDepthLabel: 'Root depth',
      wheatBaselineTag: 'Wheat ref: 50–78%',
      tulsiBaselineTag: 'Tulsi ref: 45–72%',
      confirmButton: 'Confirm Crop',
      promptPickOne: 'Select any crop, vegetable, or plant above to preview its moisture targets and confirm.',
      close: 'Close',
    },
    aiReviewModal: {
      title: 'AI Field Review',
      subtitle: 'Full soil, weather, forecast, and air-quality assessment for your confirmed crop.',
      generatedForLabel: 'Prepared for',
      analyzingTitle: 'Reviewing your live field conditions...',
      analyzingBody: 'Analyzing soil moisture, sunlight, air temperature, humidity, wind, AQI, and 6-day weather forecast.',
      statusGood: 'Field Looks Good',
      statusAttention: 'Needs Attention',
      statusCritical: 'Urgent Action Needed',
      whatsGoodTitle: 'What Is Good',
      whatsBadTitle: 'What Needs Attention',
      actionPlanTitle: 'Recommended Next Steps',
      irrigationTitle: 'Irrigation Advice',
      weatherImpactTitle: 'Weather & Sky Impact',
      keyNotConfiguredTitle: 'AI Review Ready Once Server Key Is Added',
      keyNotConfiguredBody: 'Your field data was packaged cleanly, and the server Gemini API key (GEMINI_API_KEY) is not set yet. Once configured on the server, tap Try Again to view the live AI review.',
      errorTitle: 'Could Not Complete AI Review',
      retryBtn: 'Try Again',
      refreshBtn: 'Refresh AI Review',
      close: 'Close',
    },
    cropGuide: {
      title: 'Crop Care & Moisture Guide',
      subtitle: 'Understand what each moisture level means for your crop and how field readings support daily watering decisions.',
      guideTableTitle: 'Moisture Guide for',
      colStage: 'Soil Condition',
      colRange: 'Moisture Level',
      colMeaning: 'What To Do',
      fieldScienceTitle: 'How Soil Moisture Estimates Work',
      fieldScienceP1:
        'Your field probe measures relative moisture around the plant roots and translates it onto a simple 0% to 100% scale tailored to your prototype soil calibration.',
      fieldScienceP2:
        'Because sandy, clay, and loamy soils hold water differently, always combine these readings with a quick hand check in the soil before making major irrigation changes.',
      sunlightScienceTitle: 'How Daylight & Sunlight Work',
      sunlightScienceBody:
        'When your field light sensor is active, Master Kissan shows live sunlight intensity. Otherwise, it smoothly tracks local sunrise and sunset times for your village or city.',
      helpTitle: 'Quick Guide for Farmers',
      helpStep1Title: '1. Choose & Confirm Your Crop',
      helpStep1Body: 'Tap Choose Crop at the top to search any crop, vegetable, or plant—safe moisture levels calibrate automatically relative to Wheat and Tulsi.',
      helpStep2Title: '2. Check Color & Words',
      helpStep2Body: 'Green means healthy moisture, Amber means watch closely or plan watering, and Red means urgent action.',
      helpStep3Title: '3. Watch Rain Before Watering',
      helpStep3Body: 'Check the Weather tab before turning on irrigation so upcoming rain can save water and power.',
    },
    settingsPage: {
      title: 'Settings & Preferences',
      subtitle: 'Customize your farm profile, visual theme, language, and app installation.',
      profileTitle: 'Farm & Farmer Profile',
      farmerNameLabel: 'Farmer Name (Optional)',
      farmerNamePlaceholder: 'e.g. Harpreet Singh',
      plotNameLabel: 'Field / Plot Name',
      plotNamePlaceholder: 'e.g. North Wheat Plot',
      saveProfile: 'Save Profile',
      profileSaved: 'Profile saved',
      appearanceTitle: 'Visual Theme & Language',
      themeLabel: 'Choose Theme',
      languageLabel: 'Choose Language',
      fieldPrefsTitle: 'Crop & Location',
      pwaTitle: 'Install Master Kissan App',
      pwaInstallBtn: 'Install App on Device',
      pwaInstalledLabel: 'App is installed on this device',
      pwaIosGuideBtn: 'How to Add on iPhone / iPad',
      pwaIosInstructions: 'Tap Share in Safari, then choose "Add to Home Screen".',
      pwaBrowserHint: 'Open in Chrome or Android browser menu to install to your home screen for quick offline access.',
      helpBtn: 'Open Farmer Quick Guide',
      adminSectionTitle: 'Administrator & Technician Tools',
      adminSectionDesc: 'Hardware wiring, firmware download, and database configuration for system technicians.',
      adminOpenBtn: 'Open Hardware & Setup',
      adminBackBtn: 'Exit Technician View',
    },
    pwa: {
      installApp: 'Install App',
      iosInstall: 'Install Guide',
      iosModalTitle: 'Install on iPhone or iPad',
      iosStep1: '1. Tap the Share icon at the bottom of Safari.',
      iosStep2: '2. Scroll down and tap "Add to Home Screen".',
      close: 'Close',
    },
    systemPage: {
      title: 'Administrator Hardware & Setup',
      subtitle: 'Technician diagnostics, ESP32 firmware sketch, wiring pinout, and Supabase schema.',
      diagnosticsTitle: 'System Diagnostics',
      supabaseStatus: 'Database Connection',
      connected: 'Connected to Supabase',
      localDemo: 'Local Exhibition Mode (env vars unset)',
      connIssue: 'Connection issue',
      realRows: 'Real Hardware Readings (6d)',
      simRows: 'Sample Baseline Points',
      deviceLabel: 'Device ID',
      testPayloadTitle: 'Test Sensor Ingestion',
      testPayloadDesc: 'Send a test reading through the Supabase pipeline to verify live updates.',
      rawAdcInput: 'Soil Raw ADC (0–4095)',
      luxInput: 'BH1750 Lux Reading',
      omitBh1750: 'Simulate BH1750 unavailable (Sun fallback)',
      sendTestReading: 'Send Test Reading',
      clearDemoReadings: 'Clear Local Test Data',
      firmwareTitle: 'ESP32 DevKit V1 Sketch (.ino)',
      downloadIno: 'Download .ino',
      copyCode: 'Copy Code',
      copied: 'Copied',
      wiringTitle: 'Hardware Pinout',
      schemaTitle: 'Supabase PostgreSQL Schema',
      downloadSql: 'Download schema.sql',
    },
  },
  hi: {
    brandName: 'मास्टर किसान',
    nav: {
      dashboard: 'खेत होम',
      weather: 'मौसम',
      cropGuide: 'फसल गाइड',
      settings: 'सेटिंग्स',
    },
    languages: {
      en: 'English',
      hi: 'हिन्दी',
      pa: 'ਪੰਜਾਬੀ',
    },
    themes: {
      'forest-glass': 'फ़ॉरेस्ट ग्लास',
      'dark-forest': 'डार्क फ़ॉरेस्ट',
      'light-natural': 'लाइट नेचुरल',
    },
    crops: {
      tulsi: 'तुलसी',
      wheat: 'गेहूँ',
      tulsiSub: 'औषधीय पौधा · अच्छी जल-निकासी वाली मिट्टी पसंद',
      wheatSub: 'अनाज की फसल · जड़ों में संतुलित नमी आवश्यक',
    },
    contextBar: {
      cropLabel: 'फसल',
      chooseCropBtn: 'फसल चुनें',
      chooseCropHint: 'फसल, सब्ज़ी या पौधा चुनें',
      changeCropBtn: 'बदलें',
      aiReviewBtn: 'AI समीक्षा पाएं',
      aiReviewSelectFirst: 'AI समीक्षा पाने के लिए पहले फसल चुनें और पुष्टि करें',
      locationLabel: 'खेत का स्थान',
      changeLocation: 'बदलें',
      useMyLocation: 'GPS स्थान',
      latestReading: 'अपडेट',
      sampleTrend: 'उदाहरण डेटा',
      liveField: 'लाइव खेत सेंसर',
      refreshNow: 'रिफ्रेश',
      offlineBadge: 'ऑफ़लाइन · सहेजा गया डेटा',
      connectedBadge: 'लाइव',
    },
    tiles: {
      soilTitle: 'मिट्टी की नमी',
      soilEstimateHint: 'आपकी फसल के लिए अनुमानित खेत नमी',
      soilSelectCropPrompt: 'सही नमी सीमा और AI सलाह देखने के लिए ऊपर अपनी फसल चुनें।',
      soilAllCropsLabel: 'सामान्य खेत मिट्टी',
      soilAirTitle: 'सेंसर मिट्टी से बाहर है',
      soilAirBody: 'नमी सेंसर अभी हवा में है। सही जानकारी के लिए इसे पौधे की जड़ों के पास मिट्टी में लगाएँ।',
      idealZone: 'सबसे अच्छा स्तर',
      tempTitle: 'हवा का तापमान',
      feelsLike: 'महसूस',
      tempCool: 'ठंडा मौसम',
      tempComfort: 'फसल के अनुकूल',
      tempWarm: 'गर्म मौसम',
      tempHot: 'तेज़ गर्मी',
      humidityTitle: 'हवा में नमी',
      humidityDry: 'सूखी हवा',
      humidityBalanced: 'संतुलित नमी',
      humidityHigh: 'अधिक नमी',
      lightTitle: 'सूरज की रोशनी',
      lightMeasuredLabel: 'मापी गई धूप',
      lightSunScheduleLabel: 'दिन और रात चक्र',
      lightBrightSun: 'तेज़ सीधी धूप',
      lightModerateDay: 'हल्का दिन का प्रकाश',
      lightLowLight: 'छांव या बादल',
      lightDarkNight: 'रात का समय',
      daylightLabel: 'दिन का समय',
      nighttimeLabel: 'रात का समय',
      twilightLabel: 'भोर / शाम',
      sunriseLabel: 'सूर्योदय',
      sunsetLabel: 'सूर्यास्त',
      weatherTitle: 'स्थानीय मौसम',
      rainChance: 'बारिश संभावना',
      windLabel: 'हवा',
      viewForecast: '6-दिन का मौसम देखें',
      aqiTitle: 'वायु गुणवत्ता',
      aqiGood: 'स्वच्छ हवा',
      aqiModerate: 'मध्यम हवा',
      aqiPoor: 'धुंधली / खराब हवा',
      aqiUnhealthy: 'अस्वस्थ हवा',
      loadingText: 'मौसम अपडेट हो रहा है...',
      unavailableText: 'मौसम जानकारी अभी रुकी है। नेटवर्क जाँचें।',
      retry: 'पुनः प्रयास करें',
    },
    moistureStatus: {
      very_dry: 'बहुत सूखी',
      dry: 'सूखी',
      suitable: 'अच्छी नमी',
      wet: 'गीली',
      very_wet: 'बहुत ज़्यादा गीली',
    },
    recommendations: {
      tulsi: {
        very_dry: 'तुलसी के लिए मिट्टी बहुत सूखी है। पत्तियों को मुरझाने से बचाने के लिए तुरंत हल्का पानी दें।',
        dry: 'आपकी तुलसी को जल्द हल्के पानी की ज़रूरत पड़ सकती है। जल-निकासी साफ़ रखें।',
        suitable: 'तुलसी के लिए मिट्टी की नमी बहुत अच्छी है। जड़ों को पानी और हवा दोनों मिल रहे हैं।',
        wet: 'तुलसी के लिए मिट्टी में पर्याप्त पानी है। अभी दोबारा पानी न दें।',
        very_wet: 'तुलसी में पानी ज़्यादा हो गया है। सिंचाई रोकें और अतिरिक्त पानी निकलने दें।',
      },
      wheat: {
        very_dry: 'गेहूँ के खेत की मिट्टी बहुत सूखी है। जड़ और दाने बनने के समय तुरंत सिंचाई करें।',
        dry: 'गेहूँ में नमी कम हो रही है। अगले 1–2 दिनों में अगली सिंचाई की योजना बनाएँ।',
        suitable: 'गेहूँ की फसल के लिए मिट्टी की नमी बिल्कुल सही है।',
        wet: 'हाल की सिंचाई या बारिश से मिट्टी गीली है। अगली सिंचाई अभी टालें।',
        very_wet: 'खेत में पानी अधिक भर गया है। सिंचाई बंद करें और खड़ा पानी निकालें।',
      },
      crop: {
        very_dry: '{crop} के लिए मिट्टी बहुत सूखी है। जड़ों को बचाने के लिए जल्द पानी दें।',
        dry: '{crop} में नमी कम हो रही है। जल्द हल्की सिंचाई की योजना बनाएँ।',
        suitable: '{crop} के लिए मिट्टी की नमी स्वस्थ और सही स्तर में है।',
        wet: '{crop} के लिए मिट्टी में पर्याप्त पानी है। अभी दोबारा सिंचाई न करें।',
        very_wet: '{crop} के लिए खेत अधिक गीला है। पानी रोकें और अतिरिक्त पानी निकलने दें।',
      },
    },
    alerts: {
      panelTitle: 'खेत सुझाव और चेतावनी',
      bellLabel: 'खेत सूचनाएँ',
      markAllRead: 'पढ़ा मानें',
      noAlerts: 'अभी कोई ज़रूरी चेतावनी नहीं है।',
      severityLabels: {
        good: 'अच्छा',
        attention: 'ध्यान दें',
        critical: 'तुरंत कार्य',
        water: 'पानी सूचना',
      },
      messages: {
        alertSoilAirTitle: 'मिट्टी सेंसर जाँचें',
        alertSoilAirBody: 'सेंसर खुली हवा में प्रतीत होता है। इसे जड़ों के पास मिट्टी में लगाएँ।',
        alertSoilVeryDryTitle: 'खेत को तुरंत पानी चाहिए',
        alertSoilDryTitle: 'जल्द पानी की आवश्यकता',
        alertSoilGoodTitle: 'मिट्टी की नमी अच्छी है',
        alertSoilWetTitle: 'अभी सिंचाई रोकें',
        alertSoilVeryWetTitle: 'अधिक पानी की चेतावनी',
        recTulsiVeryDry: 'तुलसी के लिए मिट्टी बहुत सूखी है। जल्द हल्की सिंचाई करें।',
        recTulsiDry: 'मिट्टी सूख रही है। अच्छी निकासी के साथ हल्का पानी दें।',
        recTulsiSuitable: 'तुलसी के पौधों के लिए नमी स्वस्थ सीमा में है।',
        recTulsiWet: 'तुलसी के लिए नमी पर्याप्त है। आज पानी न दें।',
        recTulsiVeryWet: 'मिट्टी बहुत गीली है। जड़ों से अतिरिक्त पानी निकलने दें।',
        recWheatVeryDry: 'गेहूँ की जड़ों में नमी बहुत कम है। फसल बचाने के लिए तुरंत सिंचाई करें।',
        recWheatDry: 'नमी घट रही है। जल्द अगली सिंचाई की तैयारी करें।',
        recWheatSuitable: 'गेहूँ के स्वस्थ विकास के लिए नमी आदर्श है।',
        recWheatWet: 'ऊपरी मिट्टी पहले से गीली है। अगली सिंचाई टालें।',
        recWheatVeryWet: 'खेत अधिक गीला है। पानी देना बंद करें और निकासी करें।',
        recCropVeryDry: 'चुनी गई फसल के लिए मिट्टी बहुत सूखी है। तुरंत सिंचाई करें।',
        recCropDry: 'मिट्टी की नमी आदर्श स्तर से कम हो रही है। जल्द सिंचाई की योजना बनाएँ।',
        recCropSuitable: 'चुनी गई फसल के लिए मिट्टी की नमी बिल्कुल सही है।',
        recCropWet: 'मिट्टी में पहले से पर्याप्त नमी है। आज पानी न दें।',
        recCropVeryWet: 'मिट्टी बहुत गीली है। सिंचाई रोकें और पानी निकासी सुनिश्चित करें।',
        alertRainTitle: 'बारिश की संभावना है',
        alertRainBody: 'अगले 48 घंटों में बारिश हो सकती है। इसके अनुसार सिंचाई की योजना बनाएँ।',
        alertWindHighTitle: 'तेज़ हवा — छिड़काव टालें',
        alertWindHighBody: 'आज हवा तेज़ है। दवा छिड़काव के लिए हवा शांत होने का इंतज़ार करें।',
        alertHeatTitle: 'दोपहर में तेज़ धूप और गर्मी',
        alertHeatBody: 'धूप तेज़ रहने की संभावना है। दोपहर में नए पौधे लगाने से बचें।',
        alertColdTitle: 'ठंडा मौसम',
        alertColdBody: 'तापमान कम है। रात में नाज़ुक पौधों का ध्यान रखें।',
        alertAirPoorTitle: 'धुंधली वायु गुणवत्ता',
        alertAirPoorBody: 'आज हवा की गुणवत्ता खराब है। लंबे समय बाहर काम करते समय सावधानी रखें।',
      },
    },
    history: {
      title: '6-दिन की मिट्टी नमी और धूप प्रवृत्ति',
      subtitle: 'पिछले 6 दिनों में खेत की नमी कैसे बदली, यहाँ देखें। खेत से आने वाली लाइव रीडिंग स्वतः जुड़ जाती हैं।',
      exportCsv: 'CSV डाउनलोड',
      legendLive: 'लाइव खेत रीडिंग',
      legendSample: 'उदाहरण आधार',
      legendIdeal: 'फसल का सही क्षेत्र',
      soilTab: 'मिट्टी की नमी',
      lightTab: 'धूप की प्रवृत्ति',
      dailySummaryTitle: 'दैनिक सारांश (पिछले 6 दिन)',
      noLightHistoryNote: 'लाइट सेंसर से डेटा आने पर यहाँ धूप का ग्राफ स्वतः दिखाई देगा।',
      colDate: 'तिथि',
      colAvg: 'औसत',
      colMinMax: 'कम / ज़्यादा',
      colChange: 'बदलाव',
      colLight: 'रोशनी',
      colSource: 'स्रोत',
      sourceLive: 'खेत रीडिंग',
      sourceMixed: 'खेत + उदाहरण',
      sourceSample: 'उदाहरण डेटा',
      today: 'आज',
    },
    weatherPage: {
      title: 'मौसम और आकाश पूर्वानुमान',
      subtitle: 'वर्तमान मौसम, सूर्योदय-सूर्यास्त, वायु गुणवत्ता और 6-दिन का कृषि पूर्वानुमान।',
      backToDashboard: 'खेत होम पर लौटें',
      currentTitle: 'वर्तमान मौसम',
      airQualityTitle: 'वायु गुणवत्ता विवरण',
      hourlyTitle: 'अगले 24 घंटे: तापमान और बारिश संभावना',
      forecastTitle: '6-दिन का मौसम पूर्वानुमान',
      agroWeatherTitle: 'मौसम के अनुसार खेती सलाह',
      cachedNotice: 'आपका हाल ही में सहेजा गया मौसम डेटा दिखाया जा रहा है।',
      dataOriginNote: 'चयनित स्थान के लिए Open-Meteo द्वारा मौसम जानकारी।',
      usAqi: 'वायु सूचकांक (AQI)',
      euAqi: 'क्षेत्रीय सूचकांक',
      pressure: 'वायुदाब',
      uvIndex: 'धूप (UV)',
      precipitation: 'वर्षा',
      pollutants: {
        pm25: 'सूक्ष्म धूल (PM2.5)',
        pm10: 'धूल कण (PM10)',
        no2: 'नाइट्रोजन डाइऑक्साइड',
        o3: 'ओज़ोन',
        so2: 'सल्फर डाइऑक्साइड',
        co: 'कार्बन मोनोऑक्साइड',
      },
      agroAdvisories: {
        irrigationTitle: 'सिंचाई योजना',
        sprayTitle: 'छिड़काव का समय',
        heatUvTitle: 'धूप और खेत कार्य',
        rainExpected: 'अगले 48 घंटों में बारिश संभावित है। इसके अनुसार सिंचाई की योजना बनाएँ।',
        dryForecast: 'आगे मौसम साफ़ है। मिट्टी की नमी देखकर सिंचाई का समय तय करें।',
        calmWindSpray: 'हवा शांत है, जो छिड़काव के लिए सुरक्षित समय है।',
        highWindSpray: 'हवा तेज़ है। दवा बहने से बचाने के लिए अभी छिड़काव न करें।',
        highUvWarn: 'दोपहर में तेज़ धूप रहेगी। रोपाई सुबह या शाम को करें।',
        moderateUvOk: 'दिन के खेत कार्यों के लिए मौसम अनुकूल है।',
      },
      forecastCols: {
        day: 'दिन',
        condition: 'आकाश',
        tempRange: 'कम / ज़्यादा',
        rain: 'बारिश',
        wind: 'हवा',
        uv: 'धूप UV',
      },
      compass: {
        N: 'उत्तर',
        NE: 'उ-पू',
        E: 'पूर्व',
        SE: 'द-पू',
        S: 'दक्षिण',
        SW: 'द-प',
        W: 'पश्चिम',
        NW: 'उ-प',
      },
      wmo: {
        clear: 'साफ़ धूप',
        clearNight: 'साफ़ रात',
        partlyCloudy: 'हल्के बादल',
        overcast: 'बादल छाए हैं',
        fog: 'कोहरा / धुंध',
        drizzle: 'हल्की फुहार',
        rain: 'बारिश',
        heavyRain: 'तेज़ बारिश',
        thunderstorm: 'आंधी-तूफ़ान',
      },
    },
    locationModal: {
      title: 'अपने खेत का स्थान चुनें',
      searchPlaceholder: 'गाँव, कस्बा, शहर या पिन कोड लिखें (जैसे Ludhiana या 141001)',
      searchButton: 'खोजें',
      useGpsButton: 'मेरा वर्तमान स्थान पहचानें (GPS)',
      gpsDeniedNote: 'लोकेशन अनुमति बंद है। नीचे गाँव, शहर या पिन कोड से खोजें।',
      searching: 'स्थान खोजा जा रहा है...',
      noResults: 'कोई स्थान नहीं मिला। नज़दीकी शहर या 6-अंकीय पिन कोड लिखें।',
      quickPresets: 'प्रमुख कृषि क्षेत्र',
      close: 'बंद करें',
    },
    cropModal: {
      title: 'अपनी फसल, सब्ज़ी या पौधा चुनें',
      subtitle: 'प्रमुख भारतीय फसलें, सब्ज़ियाँ और पौधे खोजें। सभी की नमी सीमा गेहूँ और तुलसी के आधार से तय की गई है।',
      searchPlaceholder: 'फसल, सब्ज़ी या पौधा खोजें (जैसे टमाटर, धान, आलू, एलोवेरा)...',
      allCategories: 'सभी',
      grainsCategory: 'अनाज व खेत फसलें',
      vegetablesCategory: 'सब्ज़ियाँ',
      plantsCategory: 'औषधीय व बागवानी पौधे',
      emptySearch: 'कोई मिलती-जुलती फसल या पौधा नहीं मिला। दूसरा नाम लिखकर देखें।',
      goodMoistureLabel: 'सही मिट्टी नमी',
      dryBelowLabel: 'सिंचाई ज़रूरी',
      wetAboveLabel: 'अधिक नमी',
      rootDepthLabel: 'जड़ गहराई',
      wheatBaselineTag: 'गेहूँ आधार: 50–78%',
      tulsiBaselineTag: 'तुलसी आधार: 45–72%',
      confirmButton: 'फसल की पुष्टि करें',
      promptPickOne: 'नमी के आँकड़े देखने और पुष्टि करने के लिए ऊपर किसी फसल, सब्ज़ी या पौधे को चुनें।',
      close: 'बंद करें',
    },
    aiReviewModal: {
      title: 'AI खेत समीक्षा',
      subtitle: 'आपकी चुनी फसल के लिए मिट्टी, मौसम, पूर्वानुमान और हवा की पूरी रिपोर्ट।',
      generatedForLabel: 'तैयार की गई फसल:',
      analyzingTitle: 'आपके खेत की लाइव स्थिति की समीक्षा हो रही है...',
      analyzingBody: 'मिट्टी नमी, धूप, तापमान, हवा की नमी, वायु गुणवत्ता और 6-दिन के मौसम का विश्लेषण किया जा रहा है।',
      statusGood: 'खेत की स्थिति अच्छी है',
      statusAttention: 'ध्यान देने की ज़रूरत',
      statusCritical: 'तुरंत कदम उठाएँ',
      whatsGoodTitle: 'क्या अच्छा है',
      whatsBadTitle: 'क्या सुधार / ध्यान चाहिए',
      actionPlanTitle: 'अगले ज़रूरी कदम',
      irrigationTitle: 'सिंचाई सलाह',
      weatherImpactTitle: 'मौसम का असर',
      keyNotConfiguredTitle: 'सर्वर कुंजी जुड़ने पर AI समीक्षा तुरंत चलेगी',
      keyNotConfiguredBody: 'आपका सारा खेत डेटा तैयार है, लेकिन सर्वर पर Gemini API कुंजी (GEMINI_API_KEY) अभी नहीं जोड़ी गई है। कुंजी जुड़ने के बाद पुनः प्रयास करें दबाएँ।',
      errorTitle: 'AI समीक्षा पूरी नहीं हो सकी',
      retryBtn: 'पुनः प्रयास करें',
      refreshBtn: 'नई AI समीक्षा पाएं',
      close: 'बंद करें',
    },
    cropGuide: {
      title: 'फसल देखभाल और नमी गाइड',
      subtitle: 'समझें कि प्रत्येक नमी स्तर आपकी फसल के लिए क्या संकेत देता है।',
      guideTableTitle: 'नमी गाइड ·',
      colStage: 'मिट्टी की स्थिति',
      colRange: 'नमी स्तर',
      colMeaning: 'क्या करें',
      fieldScienceTitle: 'मिट्टी नमी अनुमान कैसे काम करता है',
      fieldScienceP1:
        'खेत में लगा सेंसर पौधों की जड़ों के आसपास की सापेक्ष नमी को 0% से 100% सरल पैमाने पर दिखाता है।',
      fieldScienceP2:
        'चूंकि चिकनी, बलुई और दोमट मिट्टी अलग-अलग पानी रोकती हैं, बड़े फैसले से पहले हाथ से भी मिट्टी की जाँच करें।',
      sunlightScienceTitle: 'धूप और दिन-रात चक्र',
      sunlightScienceBody:
        'जब खेत का लाइट सेंसर जुड़ा होता है तो लाइव धूप दिखती है, अन्यथा आपके स्थान के सूर्योदय-सूर्यास्त से दिन-रात स्वतः दिखता है।',
      helpTitle: 'किसानों के लिए त्वरित मदद',
      helpStep1Title: '1. अपनी फसल चुनें और पुष्टि करें',
      helpStep1Body: 'ऊपर "फसल चुनें" दबाकर कोई भी फसल, सब्ज़ी या पौधा चुनें—सही नमी सीमा गेहूँ और तुलसी के अनुसार अपने आप सेट हो जाएगी।',
      helpStep2Title: '2. रंग और शब्द देखें',
      helpStep2Body: 'हरा यानी अच्छी नमी, पीला यानी ध्यान दें, और लाल यानी तुरंत कदम उठाएँ।',
      helpStep3Title: '3. पानी से पहले बारिश देखें',
      helpStep3Body: 'सिंचाई से पहले मौसम टैब देखें ताकि आने वाली बारिश से पानी और बिजली बच सके।',
    },
    settingsPage: {
      title: 'सेटिंग्स और प्राथमिकताएँ',
      subtitle: 'अपने खेत की जानकारी, थीम, भाषा और मोबाइल ऐप इंस्टॉल नियंत्रित करें।',
      profileTitle: 'किसान और खेत प्रोफ़ाइल',
      farmerNameLabel: 'किसान का नाम (वैकल्पिक)',
      farmerNamePlaceholder: 'जैसे हरप्रीत सिंह',
      plotNameLabel: 'खेत / प्लॉट का नाम',
      plotNamePlaceholder: 'जैसे उत्तर गेहूँ खेत',
      saveProfile: 'प्रोफ़ाइल सहेजें',
      profileSaved: 'प्रोफ़ाइल सहेजी गई',
      appearanceTitle: 'थीम और भाषा',
      themeLabel: 'थीम चुनें',
      languageLabel: 'भाषा चुनें',
      fieldPrefsTitle: 'फसल और स्थान',
      pwaTitle: 'मास्टर किसान ऐप इंस्टॉल करें',
      pwaInstallBtn: 'फ़ोन पर ऐप इंस्टॉल करें',
      pwaInstalledLabel: 'ऐप इस डिवाइस पर इंस्टॉल है',
      pwaIosGuideBtn: 'iPhone / iPad पर कैसे जोड़ें',
      pwaIosInstructions: 'Safari में Share बटन दबाएँ और "Add to Home Screen" चुनें।',
      pwaBrowserHint: 'होम स्क्रीन पर जोड़ने के लिए Chrome मेनू से "Install app" या "Add to Home screen" चुनें।',
      helpBtn: 'किसान मदद गाइड खोलें',
      adminSectionTitle: 'व्यवस्थापक और तकनीशियन सेटअप',
      adminSectionDesc: 'केवल तकनीशियनों के लिए हार्डवेयर वायरिंग, फ़र्मवेयर और डेटाबेस सेटअप।',
      adminOpenBtn: 'हार्डवेयर और सेटअप खोलें',
      adminBackBtn: 'तकनीशियन दृश्य बंद करें',
    },
    pwa: {
      installApp: 'ऐप इंस्टॉल करें',
      iosInstall: 'इंस्टॉल गाइड',
      iosModalTitle: 'iPhone या iPad पर इंस्टॉल करें',
      iosStep1: '1. Safari के नीचे Share आइकन पर टैप करें।',
      iosStep2: '2. नीचे स्क्रॉल कर "Add to Home Screen" चुनें।',
      close: 'बंद करें',
    },
    systemPage: {
      title: 'तकनीशियन हार्डवेयर और सेटअप',
      subtitle: 'सिस्टम डायग्नोस्टिक्स, ESP32 कोड, पिन कनेक्शन और Supabase स्कीमा।',
      diagnosticsTitle: 'सिस्टम डायग्नोस्टिक्स',
      supabaseStatus: 'डेटाबेस स्थिति',
      connected: 'Supabase से जुड़ा है',
      localDemo: 'लोकल प्रदर्शनी मोड',
      connIssue: 'कनेक्शन समस्या',
      realRows: 'वास्तविक हार्डवेयर रीडिंग (6 दिन)',
      simRows: 'उदाहरण आधार बिंदु',
      deviceLabel: 'डिवाइस ID',
      testPayloadTitle: 'सेंसर टेस्ट रीडिंग भेजें',
      testPayloadDesc: 'लाइव अपडेट जाँचने के लिए टेस्ट रीडिंग भेजें।',
      rawAdcInput: 'मिट्टी रॉ ADC (0–4095)',
      luxInput: 'BH1750 लक्स मान',
      omitBh1750: 'BH1750 अनुपलब्ध मानें (सूर्य चक्र फ़ॉलबैक)',
      sendTestReading: 'टेस्ट रीडिंग भेजें',
      clearDemoReadings: 'लोकल टेस्ट साफ़ करें',
      firmwareTitle: 'ESP32 DevKit V1 कोड (.ino)',
      downloadIno: '.ino डाउनलोड',
      copyCode: 'कोड कॉपी करें',
      copied: 'कॉपी हो गया',
      wiringTitle: 'हार्डवेयर पिन कनेक्शन',
      schemaTitle: 'Supabase PostgreSQL स्कीमा',
      downloadSql: 'schema.sql डाउनलोड',
    },
  },
  pa: {
    brandName: 'ਮਾਸਟਰ ਕਿਸਾਨ',
    nav: {
      dashboard: 'ਖੇਤ ਹੋਮ',
      weather: 'ਮੌਸਮ',
      cropGuide: 'ਫ਼ਸਲ ਗਾਈਡ',
      settings: 'ਸੈਟਿੰਗਾਂ',
    },
    languages: {
      en: 'English',
      hi: 'हिन्दी',
      pa: 'ਪੰਜਾਬੀ',
    },
    themes: {
      'forest-glass': 'ਫੌਰੈਸਟ ਗਲਾਸ',
      'dark-forest': 'ਡਾਰਕ ਫੌਰੈਸਟ',
      'light-natural': 'ਲਾਈਟ ਨੈਚੁਰਲ',
    },
    crops: {
      tulsi: 'ਤੁਲਸੀ',
      wheat: 'ਕਣਕ',
      tulsiSub: 'ਔਸ਼ਧੀ ਪੌਦਾ · ਚੰਗੀ ਨਿਕਾਸੀ ਵਾਲੀ ਮਿੱਟੀ ਪਸੰਦ',
      wheatSub: 'ਅਨਾਜ ਫ਼ਸਲ · ਜੜ੍ਹਾਂ ਵਿੱਚ ਸੰਤੁਲਿਤ ਨਮੀ ਜ਼ਰੂਰੀ',
    },
    contextBar: {
      cropLabel: 'ਫ਼ਸਲ',
      chooseCropBtn: 'ਫ਼ਸਲ ਚੁਣੋ',
      chooseCropHint: 'ਫ਼ਸਲ, ਸਬਜ਼ੀ ਜਾਂ ਪੌਦਾ ਚੁਣੋ',
      changeCropBtn: 'ਬਦਲੋ',
      aiReviewBtn: 'AI ਸਮੀਖਿਆ ਲਓ',
      aiReviewSelectFirst: 'AI ਸਮੀਖਿਆ ਲਈ ਪਹਿਲਾਂ ਫ਼ਸਲ ਚੁਣੋ ਅਤੇ ਪੁਸ਼ਟੀ ਕਰੋ',
      locationLabel: 'ਖੇਤ ਦਾ ਟਿਕਾਣਾ',
      changeLocation: 'ਬਦਲੋ',
      useMyLocation: 'GPS ਟਿਕਾਣਾ',
      latestReading: 'ਅੱਪਡੇਟ',
      sampleTrend: 'ਨਮੂਨਾ ਰੁਝਾਨ',
      liveField: 'ਲਾਈਵ ਖੇਤ ਸੈਂਸਰ',
      refreshNow: 'ਤਾਜ਼ਾ ਕਰੋ',
      offlineBadge: 'ਆਫ਼ਲਾਈਨ · ਸੁਰੱਖਿਅਤ ਡੇਟਾ',
      connectedBadge: 'ਲਾਈਵ',
    },
    tiles: {
      soilTitle: 'ਮਿੱਟੀ ਦੀ ਨਮੀ',
      soilEstimateHint: 'ਤੁਹਾਡੀ ਫ਼ਸਲ ਲਈ ਅੰਦਾਜ਼ਨ ਖੇਤ ਨਮੀ',
      soilSelectCropPrompt: 'ਖ਼ਾਸ ਨਮੀ ਹੱਦ ਅਤੇ AI ਸਲਾਹ ਲਈ ਉੱਪਰ ਆਪਣੀ ਫ਼ਸਲ ਚੁਣੋ।',
      soilAllCropsLabel: 'ਆਮ ਖੇਤ ਮਿੱਟੀ',
      soilAirTitle: 'ਸੈਂਸਰ ਮਿੱਟੀ ਤੋਂ ਬਾਹਰ ਹੈ',
      soilAirBody: 'ਨਮੀ ਸੈਂਸਰ ਇਸ ਵੇਲੇ ਹਵਾ ਵਿੱਚ ਹੈ। ਸਹੀ ਮਾਪ ਲਈ ਇਸ ਨੂੰ ਜੜ੍ਹਾਂ ਦੇ ਨੇੜੇ ਮਿੱਟੀ ਵਿੱਚ ਲਗਾਓ।',
      idealZone: 'ਵਧੀਆ ਹੱਦ',
      tempTitle: 'ਹਵਾ ਦਾ ਤਾਪਮਾਨ',
      feelsLike: 'ਮਹਿਸੂਸ',
      tempCool: 'ਠੰਢਾ ਮੌਸਮ',
      tempComfort: 'ਫ਼ਸਲ ਲਈ ਅਨੁਕੂਲ',
      tempWarm: 'ਗਰਮ ਮੌਸਮ',
      tempHot: 'ਤੇਜ਼ ਗਰਮੀ',
      humidityTitle: 'ਹਵਾ ਵਿੱਚ ਨਮੀ',
      humidityDry: 'ਸੁੱਕੀ ਹਵਾ',
      humidityBalanced: 'ਸੰਤੁਲਿਤ ਨਮੀ',
      humidityHigh: 'ਵੱਧ ਨਮੀ',
      lightTitle: 'ਸੂਰਜ ਦੀ ਰੋਸ਼ਨੀ',
      lightMeasuredLabel: 'ਮਾਪੀ ਗਈ ਧੁੱਪ',
      lightSunScheduleLabel: 'ਦਿਨ ਅਤੇ ਰਾਤ ਚੱਕਰ',
      lightBrightSun: 'ਤੇਜ਼ ਸਿੱਧੀ ਧੁੱਪ',
      lightModerateDay: 'ਹਲਕਾ ਦਿਨ ਦਾ ਚਾਨਣ',
      lightLowLight: 'ਛਾਂ ਜਾਂ ਬੱਦਲਵਾਈ',
      lightDarkNight: 'ਰਾਤ ਦਾ ਸਮਾਂ',
      daylightLabel: 'ਦਿਨ ਦਾ ਸਮਾਂ',
      nighttimeLabel: 'ਰਾਤ ਦਾ ਸਮਾਂ',
      twilightLabel: 'ਸਵੇਰ / ਸ਼ਾਮ',
      sunriseLabel: 'ਸੂਰਜ ਚੜ੍ਹਨਾ',
      sunsetLabel: 'ਸੂਰਜ ਛਿਪਣਾ',
      weatherTitle: 'ਸਥਾਨਕ ਮੌਸਮ',
      rainChance: 'ਮੀਂਹ ਸੰਭਾਵਨਾ',
      windLabel: 'ਹਵਾ',
      viewForecast: '6-ਦਿਨਾਂ ਦੀ ਭਵਿੱਖਬਾਣੀ ਦੇਖੋ',
      aqiTitle: 'ਹਵਾ ਗੁਣਵੱਤਾ',
      aqiGood: 'ਸਾਫ਼ ਹਵਾ',
      aqiModerate: 'ਦਰਮਿਆਨੀ ਹਵਾ',
      aqiPoor: 'ਧੁੰਦਲੀ / ਮਾੜੀ ਹਵਾ',
      aqiUnhealthy: 'ਗੈਰ-ਸਿਹਤਮੰਦ ਹਵਾ',
      loadingText: 'ਮੌਸਮ ਅੱਪਡੇਟ ਹੋ ਰਿਹਾ ਹੈ...',
      unavailableText: 'ਮੌਸਮ ਜਾਣਕਾਰੀ ਰੁਕੀ ਹੋਈ ਹੈ। ਨੈੱਟਵਰਕ ਜਾਂਚੋ।',
      retry: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    },
    moistureStatus: {
      very_dry: 'ਬਹੁਤ ਸੁੱਕੀ',
      dry: 'ਸੁੱਕੀ',
      suitable: 'ਚੰਗੀ ਨਮੀ',
      wet: 'ਗਿੱਲੀ',
      very_wet: 'ਬਹੁਤ ਜ਼ਿਆਦਾ ਗਿੱਲੀ',
    },
    recommendations: {
      tulsi: {
        very_dry: 'ਤੁਲਸੀ ਲਈ ਮਿੱਟੀ ਬਹੁਤ ਸੁੱਕੀ ਹੈ। ਪੱਤਿਆਂ ਨੂੰ ਮੁਰਝਾਉਣ ਤੋਂ ਬਚਾਉਣ ਲਈ ਤੁਰੰਤ ਹਲਕਾ ਪਾਣੀ ਦਿਓ।',
        dry: 'ਤੁਲਸੀ ਨੂੰ ਜਲਦੀ ਹਲਕੇ ਪਾਣੀ ਦੀ ਲੋੜ ਪੈ ਸਕਦੀ ਹੈ। ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ ਖੁੱਲ੍ਹੀ ਰੱਖੋ।',
        suitable: 'ਤੁਲਸੀ ਲਈ ਮਿੱਟੀ ਦੀ ਨਮੀ ਚੰਗੀ ਹੈ। ਜੜ੍ਹਾਂ ਨੂੰ ਪਾਣੀ ਅਤੇ ਹਵਾ ਦੋਵੇਂ ਮਿਲ ਰਹੇ ਹਨ।',
        wet: 'ਤੁਲਸੀ ਲਈ ਮਿੱਟੀ ਵਿੱਚ ਕਾਫ਼ੀ ਪਾਣੀ ਹੈ। ਹੁਣੇ ਦੁਬਾਰਾ ਪਾਣੀ ਨਾ ਦਿਓ।',
        very_wet: 'ਤੁਲਸੀ ਵਿੱਚ ਪਾਣੀ ਵੱਧ ਗਿਆ ਹੈ। ਪਾਣੀ ਰੋਕੋ ਅਤੇ ਵਾਧੂ ਪਾਣੀ ਨਿਕਲਣ ਦਿਓ।',
      },
      wheat: {
        very_dry: 'ਕਣਕ ਦੇ ਖੇਤ ਦੀ ਮਿੱਟੀ ਬਹੁਤ ਸੁੱਕੀ ਹੈ। ਜੜ੍ਹਾਂ ਤੇ ਦਾਣੇ ਭਰਨ ਸਮੇਂ ਤੁਰੰਤ ਸਿੰਚਾਈ ਕਰੋ।',
        dry: 'ਕਣਕ ਵਿੱਚ ਨਮੀ ਘਟ ਰਹੀ ਹੈ। ਅਗਲੇ 1–2 ਦਿਨਾਂ ਵਿੱਚ ਅਗਲੇ ਪਾਣੀ ਦੀ ਤਿਆਰੀ ਕਰੋ।',
        suitable: 'ਕਣਕ ਦੀ ਫ਼ਸਲ ਲਈ ਮਿੱਟੀ ਦੀ ਨਮੀ ਬਿਲਕੁਲ ਸਹੀ ਹੈ।',
        wet: 'ਤਾਜ਼ੀ ਸਿੰਚਾਈ ਜਾਂ ਮੀਂਹ ਨਾਲ ਮਿੱਟੀ ਗਿੱਲੀ ਹੈ। ਅਗਲਾ ਪਾਣੀ ਹੁਣੇ ਰੋਕੋ।',
        very_wet: 'ਖੇਤ ਵਿੱਚ ਪਾਣੀ ਜ਼ਿਆਦਾ ਭਰ ਗਿਆ ਹੈ। ਸਿੰਚਾਈ ਬੰਦ ਕਰੋ ਅਤੇ ਖੜ੍ਹਾ ਪਾਣੀ ਕੱਢੋ।',
      },
      crop: {
        very_dry: '{crop} ਲਈ ਮਿੱਟੀ ਬਹੁਤ ਸੁੱਕੀ ਹੈ। ਜੜ੍ਹਾਂ ਬਚਾਉਣ ਲਈ ਜਲਦੀ ਪਾਣੀ ਦਿਓ।',
        dry: '{crop} ਵਿੱਚ ਨਮੀ ਘਟ ਰਹੀ ਹੈ। ਜਲਦੀ ਹਲਕੀ ਸਿੰਚਾਈ ਦੀ ਯੋਜਨਾ ਬਣਾਓ।',
        suitable: '{crop} ਲਈ ਮਿੱਟੀ ਦੀ ਨਮੀ ਸਿਹਤਮੰਦ ਤੇ ਸਹੀ ਹੱਦ ਵਿੱਚ ਹੈ।',
        wet: '{crop} ਲਈ ਮਿੱਟੀ ਵਿੱਚ ਕਾਫ਼ੀ ਨਮੀ ਹੈ। ਹੁਣੇ ਦੁਬਾਰਾ ਪਾਣੀ ਨਾ ਦਿਓ।',
        very_wet: '{crop} ਲਈ ਖੇਤ ਜ਼ਿਆਦਾ ਗਿੱਲਾ ਹੈ। ਪਾਣੀ ਰੋਕੋ ਅਤੇ ਵਾਧੂ ਪਾਣੀ ਨਿਕਲਣ ਦਿਓ।',
      },
    },
    alerts: {
      panelTitle: 'ਖੇਤ ਸੁਝਾਅ ਅਤੇ ਚੇਤਾਵਨੀਆਂ',
      bellLabel: 'ਖੇਤ ਸੂਚਨਾਵਾਂ',
      markAllRead: 'ਪੜ੍ਹਿਆ ਮੰਨੋ',
      noAlerts: 'ਇਸ ਵੇਲੇ ਕੋਈ ਜ਼ਰੂਰੀ ਚੇਤਾਵਨੀ ਨਹੀਂ ਹੈ।',
      severityLabels: {
        good: 'ਵਧੀਆ',
        attention: 'ਧਿਆਨ ਦਿਓ',
        critical: 'ਤੁਰੰਤ ਕਾਰਵਾਈ',
        water: 'ਪਾਣੀ ਸੂਚਨਾ',
      },
      messages: {
        alertSoilAirTitle: 'ਮਿੱਟੀ ਸੈਂਸਰ ਜਾਂਚੋ',
        alertSoilAirBody: 'ਸੈਂਸਰ ਖੁੱਲ੍ਹੀ ਹਵਾ ਵਿੱਚ ਲੱਗਦਾ ਹੈ। ਇਸ ਨੂੰ ਜੜ੍ਹਾਂ ਦੇ ਨੇੜੇ ਮਿੱਟੀ ਵਿੱਚ ਲਗਾਓ।',
        alertSoilVeryDryTitle: 'ਖੇਤ ਨੂੰ ਤੁਰੰਤ ਪਾਣੀ ਚਾਹੀਦਾ',
        alertSoilDryTitle: 'ਜਲਦੀ ਪਾਣੀ ਦੀ ਲੋੜ',
        alertSoilGoodTitle: 'ਮਿੱਟੀ ਦੀ ਨਮੀ ਚੰਗੀ ਹੈ',
        alertSoilWetTitle: 'ਹੁਣੇ ਪਾਣੀ ਰੋਕੋ',
        alertSoilVeryWetTitle: 'ਵੱਧ ਪਾਣੀ ਦੀ ਚੇਤਾਵਨੀ',
        recTulsiVeryDry: 'ਤੁਲਸੀ ਲਈ ਮਿੱਟੀ ਬਹੁਤ ਸੁੱਕੀ ਹੈ। ਜਲਦੀ ਹਲਕਾ ਪਾਣੀ ਦਿਓ।',
        recTulsiDry: 'ਮਿੱਟੀ ਸੁੱਕ ਰਹੀ ਹੈ। ਚੰਗੀ ਨਿਕਾਸੀ ਰੱਖਦਿਆਂ ਹਲਕਾ ਪਾਣੀ ਦਿਓ।',
        recTulsiSuitable: 'ਤੁਲਸੀ ਦੇ ਪੌਦਿਆਂ ਲਈ ਨਮੀ ਸਿਹਤਮੰਦ ਹੱਦ ਵਿੱਚ ਹੈ।',
        recTulsiWet: 'ਤੁਲਸੀ ਲਈ ਨਮੀ ਕਾਫ਼ੀ ਹੈ। ਅੱਜ ਪਾਣੀ ਨਾ ਦਿਓ।',
        recTulsiVeryWet: 'ਮਿੱਟੀ ਬਹੁਤ ਗਿੱਲੀ ਹੈ। ਜੜ੍ਹਾਂ ਤੋਂ ਵਾਧੂ ਪਾਣੀ ਨਿਕਲਣ ਦਿਓ।',
        recWheatVeryDry: 'ਕਣਕ ਦੀਆਂ ਜੜ੍ਹਾਂ ਵਿੱਚ ਨਮੀ ਬਹੁਤ ਘੱਟ ਹੈ। ਤੁਰੰਤ ਸਿੰਚਾਈ ਕਰੋ।',
        recWheatDry: 'ਨਮੀ ਘਟ ਰਹੀ ਹੈ। ਜਲਦੀ ਅਗਲੇ ਪਾਣੀ ਦੀ ਤਿਆਰੀ ਕਰੋ।',
        recWheatSuitable: 'ਕਣਕ ਦੇ ਵਧੀਆ ਵਾਧੇ ਲਈ ਨਮੀ ਆਦਰਸ਼ ਹੈ।',
        recWheatWet: 'ਉੱਪਰਲੀ ਮਿੱਟੀ ਪਹਿਲਾਂ ਹੀ ਗਿੱਲੀ ਹੈ। ਅਗਲਾ ਪਾਣੀ ਟਾਲੋ।',
        recWheatVeryWet: 'ਖੇਤ ਜ਼ਿਆਦਾ ਗਿੱਲਾ ਹੈ। ਪਾਣੀ ਰੋਕੋ ਅਤੇ ਨਿਕਾਸੀ ਕਰੋ।',
        recCropVeryDry: 'ਚੁਣੀ ਫ਼ਸਲ ਲਈ ਮਿੱਟੀ ਬਹੁਤ ਸੁੱਕੀ ਹੈ। ਤੁਰੰਤ ਸਿੰਚਾਈ ਕਰੋ।',
        recCropDry: 'ਮਿੱਟੀ ਦੀ ਨਮੀ ਸਹੀ ਹੱਦ ਤੋਂ ਘਟ ਰਹੀ ਹੈ। ਜਲਦੀ ਪਾਣੀ ਦੀ ਯੋਜਨਾ ਬਣਾਓ।',
        recCropSuitable: 'ਚੁਣੀ ਫ਼ਸਲ ਲਈ ਮਿੱਟੀ ਦੀ ਨਮੀ ਬਿਲਕੁਲ ਸਹੀ ਹੈ।',
        recCropWet: 'ਮਿੱਟੀ ਵਿੱਚ ਪਹਿਲਾਂ ਹੀ ਕਾਫ਼ੀ ਨਮੀ ਹੈ। ਅੱਜ ਪਾਣੀ ਨਾ ਦਿਓ।',
        recCropVeryWet: 'ਮਿੱਟੀ ਬਹੁਤ ਗਿੱਲੀ ਹੈ। ਸਿੰਚਾਈ ਬੰਦ ਕਰੋ ਅਤੇ ਨਿਕਾਸੀ ਕਰੋ।',
        alertRainTitle: 'ਮੀਂਹ ਪੈਣ ਦੀ ਸੰਭਾਵਨਾ',
        alertRainBody: 'ਅਗਲੇ 48 ਘੰਟਿਆਂ ਵਿੱਚ ਮੀਂਹ ਦੀ ਉਮੀਦ ਹੈ। ਇਸ ਮੁਤਾਬਕ ਸਿੰਚਾਈ ਦੀ ਯੋਜਨਾ ਬਣਾਓ।',
        alertWindHighTitle: 'ਤੇਜ਼ ਹਵਾ — ਛਿੜਕਾਅ ਨਾ ਕਰੋ',
        alertWindHighBody: 'ਅੱਜ ਹਵਾ ਤੇਜ਼ ਹੈ। ਦਵਾਈ ਛਿੜਕਣ ਲਈ ਹਵਾ ਸ਼ਾਂਤ ਹੋਣ ਦੀ ਉਡੀਕ ਕਰੋ।',
        alertHeatTitle: 'ਦੁਪਹਿਰ ਦੀ ਤੇਜ਼ ਧੁੱਪ ਅਤੇ ਗਰਮੀ',
        alertHeatBody: 'ਧੁੱਪ ਤੇਜ਼ ਰਹਿਣ ਦੀ ਸੰਭਾਵਨਾ ਹੈ। ਦੁਪਹਿਰ ਸਮੇਂ ਨਵੇਂ ਬੂਟੇ ਨਾ ਲਗਾਓ।',
        alertColdTitle: 'ਠੰਢਾ ਮੌਸਮ',
        alertColdBody: 'ਤਾਪਮਾਨ ਘੱਟ ਹੈ। ਰਾਤ ਸਮੇਂ ਨਰਮ ਪੌਦਿਆਂ ਦਾ ਧਿਆਨ ਰੱਖੋ।',
        alertAirPoorTitle: 'ਧੁੰਦਲੀ ਹਵਾ ਗੁਣਵੱਤਾ',
        alertAirPoorBody: 'ਅੱਜ ਹਵਾ ਦੀ ਗੁਣਵੱਤਾ ਮਾੜੀ ਹੈ। ਬਾਹਰ ਲੰਬੇ ਕੰਮ ਸਮੇਂ ਸਾਵਧਾਨੀ ਵਰਤੋ।',
      },
    },
    history: {
      title: '6-ਦਿਨਾਂ ਦੀ ਮਿੱਟੀ ਨਮੀ ਅਤੇ ਧੁੱਪ ਰੁਝਾਨ',
      subtitle: 'ਪਿਛਲੇ 6 ਦਿਨਾਂ ਵਿੱਚ ਖੇਤ ਦੀ ਨਮੀ ਕਿਵੇਂ ਬਦਲੀ, ਇੱਥੇ ਦੇਖੋ। ਖੇਤ ਦੀਆਂ ਅਸਲ ਰੀਡਿੰਗਾਂ ਆਪਣੇ ਆਪ ਜੁੜ ਜਾਂਦੀਆਂ ਹਨ।',
      exportCsv: 'CSV ਡਾਊਨਲੋਡ',
      legendLive: 'ਅਸਲ ਖੇਤ ਰੀਡਿੰਗਾਂ',
      legendSample: 'ਨਮੂਨਾ ਆਧਾਰ',
      legendIdeal: 'ਫ਼ਸਲ ਲਈ ਸਹੀ ਖੇਤਰ',
      soilTab: 'ਮਿੱਟੀ ਦੀ ਨਮੀ',
      lightTab: 'ਧੁੱਪ ਦਾ ਰੁਝਾਨ',
      dailySummaryTitle: 'ਰੋਜ਼ਾਨਾ ਸਾਰ (ਪਿਛਲੇ 6 ਦਿਨ)',
      noLightHistoryNote: 'ਲਾਈਟ ਸੈਂਸਰ ਤੋਂ ਡੇਟਾ ਆਉਣ ਤੇ ਇੱਥੇ ਧੁੱਪ ਦਾ ਗ੍ਰਾਫ ਆਪਣੇ ਆਪ ਦਿਖਾਈ ਦੇਵੇਗਾ।',
      colDate: 'ਮਿਤੀ',
      colAvg: 'ਔਸਤ',
      colMinMax: 'ਘੱਟ / ਵੱਧ',
      colChange: 'ਬਦਲਾਅ',
      colLight: 'ਰੋਸ਼ਨੀ',
      colSource: 'ਸਰੋਤ',
      sourceLive: 'ਖੇਤ ਰੀਡਿੰਗ',
      sourceMixed: 'ਖੇਤ + ਨਮੂਨਾ',
      sourceSample: 'ਨਮੂਨਾ ਡੇਟਾ',
      today: 'ਅੱਜ',
    },
    weatherPage: {
      title: 'ਮੌਸਮ ਅਤੇ ਅਸਮਾਨ ਭਵਿੱਖਬਾਣੀ',
      subtitle: 'ਮੌਜੂਦਾ ਮੌਸਮ, ਸੂਰਜ ਚੜ੍ਹਨ-ਛਿਪਣ, ਹਵਾ ਗੁਣਵੱਤਾ ਅਤੇ 6-ਦਿਨਾਂ ਦੀ ਖੇਤੀ ਭਵਿੱਖਬਾਣੀ।',
      backToDashboard: 'ਖੇਤ ਹੋਮ ਤੇ ਵਾਪਸ',
      currentTitle: 'ਮੌਜੂਦਾ ਮੌਸਮ',
      airQualityTitle: 'ਹਵਾ ਗੁਣਵੱਤਾ ਵੇਰਵਾ',
      hourlyTitle: 'ਅਗਲੇ 24 ਘੰਟੇ: ਤਾਪਮਾਨ ਅਤੇ ਮੀਂਹ ਸੰਭਾਵਨਾ',
      forecastTitle: '6-ਦਿਨਾਂ ਦੀ ਮੌਸਮ ਭਵਿੱਖਬਾਣੀ',
      agroWeatherTitle: 'ਮੌਸਮ ਅਨੁਸਾਰ ਖੇਤੀ ਸਲਾਹ',
      cachedNotice: 'ਤੁਹਾਡਾ ਹਾਲ ਹੀ ਦਾ ਸੁਰੱਖਿਅਤ ਮੌਸਮ ਡੇਟਾ ਦਿਖਾਇਆ ਜਾ ਰਿਹਾ ਹੈ।',
      dataOriginNote: 'ਚੁਣੇ ਟਿਕਾਣੇ ਲਈ Open-Meteo ਵੱਲੋਂ ਮੌਸਮ ਜਾਣਕਾਰੀ।',
      usAqi: 'ਹਵਾ ਸੂਚਕ (AQI)',
      euAqi: 'ਖੇਤਰੀ ਸੂਚਕ',
      pressure: 'ਹਵਾ ਦਾ ਦਬਾਅ',
      uvIndex: 'ਧੁੱਪ (UV)',
      precipitation: 'ਮੀਂਹ',
      pollutants: {
        pm25: 'ਬਰੀਕ ਧੂੜ (PM2.5)',
        pm10: 'ਧੂੜ ਕਣ (PM10)',
        no2: 'ਨਾਈਟ੍ਰੋਜਨ ਡਾਈਆਕਸਾਈਡ',
        o3: 'ਓਜ਼ੋਨ',
        so2: 'ਸਲਫਰ ਡਾਈਆਕਸਾਈਡ',
        co: 'ਕਾਰਬਨ ਮੋਨੋਆਕਸਾਈਡ',
      },
      agroAdvisories: {
        irrigationTitle: 'ਸਿੰਚਾਈ ਯੋਜਨਾ',
        sprayTitle: 'ਛਿੜਕਾਅ ਦਾ ਸਮਾਂ',
        heatUvTitle: 'ਧੁੱਪ ਅਤੇ ਖੇਤ ਕੰਮ',
        rainExpected: 'ਅਗਲੇ 48 ਘੰਟਿਆਂ ਵਿੱਚ ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ ਹੈ। ਇਸ ਮੁਤਾਬਕ ਸਿੰਚਾਈ ਦੀ ਯੋਜਨਾ ਬਣਾਓ।',
        dryForecast: 'ਅੱਗੇ ਮੌਸਮ ਸਾਫ਼ ਹੈ। ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੇਖ ਕੇ ਪਾਣੀ ਦੇਣ ਦਾ ਸਮਾਂ ਤੈਅ ਕਰੋ।',
        calmWindSpray: 'ਹਵਾ ਹਲਕੀ ਹੈ, ਜੋ ਛਿੜਕਾਅ ਲਈ ਸੁਰੱਖਿਅਤ ਸਮਾਂ ਹੈ।',
        highWindSpray: 'ਹਵਾ ਤੇਜ਼ ਹੈ। ਦਵਾਈ ਉੱਡਣ ਤੋਂ ਬਚਾਉਣ ਲਈ ਹੁਣੇ ਛਿੜਕਾਅ ਨਾ ਕਰੋ।',
        highUvWarn: 'ਦੁਪਹਿਰ ਵਿੱਚ ਤੇਜ਼ ਧੁੱਪ ਰਹੇਗੀ। ਪੌਦਿਆਂ ਦੀ ਲੁਆਈ ਸਵੇਰੇ ਜਾਂ ਸ਼ਾਮ ਨੂੰ ਕਰੋ।',
        moderateUvOk: 'ਦਿਨ ਦੇ ਖੇਤੀ ਕੰਮਾਂ ਲਈ ਮੌਸਮ ਅਨੁਕੂਲ ਹੈ।',
      },
      forecastCols: {
        day: 'ਦਿਨ',
        condition: 'ਅਸਮਾਨ',
        tempRange: 'ਘੱਟ / ਵੱਧ',
        rain: 'ਮੀਂਹ',
        wind: 'ਹਵਾ',
        uv: 'ਧੁੱਪ UV',
      },
      compass: {
        N: 'ਉੱਤਰ',
        NE: 'ਉ-ਪੂ',
        E: 'ਪੂਰਬ',
        SE: 'ਦ-ਪੂ',
        S: 'ਦੱਖਣ',
        SW: 'ਦ-ਪੱ',
        W: 'ਪੱਛਮ',
        NW: 'ਉ-ਪੱ',
      },
      wmo: {
        clear: 'ਸਾਫ਼ ਧੁੱਪ',
        clearNight: 'ਸਾਫ਼ ਰਾਤ',
        partlyCloudy: 'ਹਲਕੇ ਬੱਦਲ',
        overcast: 'ਬੱਦਲਵਾਈ',
        fog: 'ਧੁੰਦ',
        drizzle: 'ਹਲਕੀ ਬੂੰਦਾ-ਬਾਂਦੀ',
        rain: 'ਮੀਂਹ',
        heavyRain: 'ਤੇਜ਼ ਮੀਂਹ',
        thunderstorm: 'ਤੂਫ਼ਾਨ / ਗਰਜ',
      },
    },
    locationModal: {
      title: 'ਆਪਣੇ ਖੇਤ ਦਾ ਟਿਕਾਣਾ ਚੁਣੋ',
      searchPlaceholder: 'ਪਿੰਡ, ਕਸਬਾ, ਸ਼ਹਿਰ ਜਾਂ ਪਿੰਨ ਕੋਡ ਲਿਖੋ (ਜਿਵੇਂ Ludhiana ਜਾਂ 141001)',
      searchButton: 'ਖੋਜੋ',
      useGpsButton: 'ਮੇਰਾ ਮੌਜੂਦਾ ਟਿਕਾਣਾ ਲੱਭੋ (GPS)',
      gpsDeniedNote: 'ਟਿਕਾਣੇ ਦੀ ਇਜਾਜ਼ਤ ਬੰਦ ਹੈ। ਹੇਠਾਂ ਪਿੰਡ, ਸ਼ਹਿਰ ਜਾਂ ਪਿੰਨ ਕੋਡ ਰਾਹੀਂ ਖੋਜੋ।',
      searching: 'ਟਿਕਾਣੇ ਲੱਭੇ ਜਾ ਰਹੇ ਹਨ...',
      noResults: 'ਕੋਈ ਮਿਲਦਾ ਟਿਕਾਣਾ ਨਹੀਂ ਮਿਲਿਆ। ਨੇੜਲੇ ਸ਼ਹਿਰ ਜਾਂ 6-ਅੰਕੀ ਪਿੰਨ ਕੋਡ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      quickPresets: 'ਪ੍ਰਮੁੱਖ ਖੇਤੀ ਕੇਂਦਰ',
      close: 'ਬੰਦ ਕਰੋ',
    },
    cropModal: {
      title: 'ਆਪਣੀ ਫ਼ਸਲ, ਸਬਜ਼ੀ ਜਾਂ ਪੌਦਾ ਚੁਣੋ',
      subtitle: 'ਮੁੱਖ ਭਾਰਤੀ ਫ਼ਸਲਾਂ, ਸਬਜ਼ੀਆਂ ਅਤੇ ਪੌਦੇ ਖੋਜੋ। ਨਮੀ ਦੀਆਂ ਹੱਦਾਂ ਕਣਕ ਅਤੇ ਤੁਲਸੀ ਦੇ ਆਧਾਰ ਤੇ ਤੈਅ ਹਨ।',
      searchPlaceholder: 'ਫ਼ਸਲ, ਸਬਜ਼ੀ ਜਾਂ ਪੌਦਾ ਖੋਜੋ (ਜਿਵੇਂ ਟਮਾਟਰ, ਝੋਨਾ, ਆਲੂ, ਐਲੋਵੇਰਾ)...',
      allCategories: 'ਸਭ',
      grainsCategory: 'ਅਨਾਜ ਅਤੇ ਖੇਤ ਫ਼ਸਲਾਂ',
      vegetablesCategory: 'ਸਬਜ਼ੀਆਂ',
      plantsCategory: 'ਔਸ਼ਧੀ ਤੇ ਬਾਗ਼ਬਾਨੀ ਪੌਦੇ',
      emptySearch: 'ਕੋਈ ਮਿਲਦੀ ਫ਼ਸਲ ਜਾਂ ਪੌਦਾ ਨਹੀਂ ਮਿਲਿਆ। ਕੋਈ ਹੋਰ ਨਾਮ ਲਿਖ ਕੇ ਦੇਖੋ।',
      goodMoistureLabel: 'ਚੰਗੀ ਮਿੱਟੀ ਨਮੀ',
      dryBelowLabel: 'ਪਾਣੀ ਦੀ ਲੋੜ',
      wetAboveLabel: 'ਵੱਧ ਨਮੀ',
      rootDepthLabel: 'ਜੜ੍ਹ ਡੂੰਘਾਈ',
      wheatBaselineTag: 'ਕਣਕ ਆਧਾਰ: 50–78%',
      tulsiBaselineTag: 'ਤੁਲਸੀ ਆਧਾਰ: 45–72%',
      confirmButton: 'ਫ਼ਸਲ ਪੱਕੀ ਕਰੋ',
      promptPickOne: 'ਨਮੀ ਦੇ ਅੰਕੜੇ ਦੇਖਣ ਅਤੇ ਪੱਕਾ ਕਰਨ ਲਈ ਉੱਪਰੋਂ ਕੋਈ ਫ਼ਸਲ, ਸਬਜ਼ੀ ਜਾਂ ਪੌਦਾ ਚੁਣੋ।',
      close: 'ਬੰਦ ਕਰੋ',
    },
    aiReviewModal: {
      title: 'AI ਖੇਤ ਸਮੀਖਿਆ',
      subtitle: 'ਤੁਹਾਡੀ ਚੁਣੀ ਫ਼ਸਲ ਲਈ ਮਿੱਟੀ, ਮੌਸਮ, ਭਵਿੱਖਬਾਣੀ ਅਤੇ ਹਵਾ ਦੀ ਪੂਰੀ ਰਿਪੋਰਟ।',
      generatedForLabel: 'ਤਿਆਰ ਕੀਤੀ ਫ਼ਸਲ:',
      analyzingTitle: 'ਤੁਹਾਡੇ ਖੇਤ ਦੀ ਲਾਈਵ ਹਾਲਤ ਦੀ ਸਮੀਖਿਆ ਹੋ ਰਹੀ ਹੈ...',
      analyzingBody: 'ਮਿੱਟੀ ਨਮੀ, ਧੁੱਪ, ਤਾਪਮਾਨ, ਹਵਾ ਨਮੀ, ਹਵਾ ਗੁਣਵੱਤਾ ਅਤੇ 6-ਦਿਨਾਂ ਦੇ ਮੌਸਮ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ।',
      statusGood: 'ਖੇਤ ਦੀ ਹਾਲਤ ਵਧੀਆ ਹੈ',
      statusAttention: 'ਧਿਆਨ ਦੇਣ ਦੀ ਲੋੜ',
      statusCritical: 'ਤੁਰੰਤ ਕਾਰਵਾਈ ਕਰੋ',
      whatsGoodTitle: 'ਕੀ ਚੰਗਾ ਹੈ',
      whatsBadTitle: 'ਕਿੱਥੇ ਧਿਆਨ / ਸੁਧਾਰ ਚਾਹੀਦਾ',
      actionPlanTitle: 'ਅਗਲੇ ਜ਼ਰੂਰੀ ਕਦਮ',
      irrigationTitle: 'ਸਿੰਚਾਈ ਸਲਾਹ',
      weatherImpactTitle: 'ਮੌਸਮ ਦਾ ਅਸਰ',
      keyNotConfiguredTitle: 'ਸਰਵਰ ਕੁੰਜੀ ਜੁੜਨ ਤੇ AI ਸਮੀਖਿਆ ਤੁਰੰਤ ਚੱਲੇਗੀ',
      keyNotConfiguredBody: 'ਤੁਹਾਡਾ ਸਾਰਾ ਖੇਤ ਡੇਟਾ ਤਿਆਰ ਹੈ, ਪਰ ਸਰਵਰ ਤੇ Gemini API ਕੁੰਜੀ (GEMINI_API_KEY) ਅਜੇ ਨਹੀਂ ਲੱਗੀ। ਕੁੰਜੀ ਜੁੜਨ ਤੋਂ ਬਾਅਦ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ ਦਬਾਓ।',
      errorTitle: 'AI ਸਮੀਖਿਆ ਪੂਰੀ ਨਹੀਂ ਹੋ ਸਕੀ',
      retryBtn: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
      refreshBtn: 'ਨਵੀਂ AI ਸਮੀਖਿਆ ਲਓ',
      close: 'ਬੰਦ ਕਰੋ',
    },
    cropGuide: {
      title: 'ਫ਼ਸਲ ਸੰਭਾਲ ਅਤੇ ਨਮੀ ਗਾਈਡ',
      subtitle: 'ਸਮਝੋ ਕਿ ਹਰੇਕ ਨਮੀ ਪੱਧਰ ਤੁਹਾਡੀ ਫ਼ਸਲ ਲਈ ਕੀ ਸੰਕੇਤ ਦਿੰਦਾ ਹੈ।',
      guideTableTitle: 'ਨਮੀ ਗਾਈਡ ·',
      colStage: 'ਮਿੱਟੀ ਦੀ ਹਾਲਤ',
      colRange: 'ਨਮੀ ਪੱਧਰ',
      colMeaning: 'ਕੀ ਕਰੀਏ',
      fieldScienceTitle: 'ਮਿੱਟੀ ਨਮੀ ਅੰਦਾਜ਼ਾ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
      fieldScienceP1:
        'ਖੇਤ ਵਿੱਚ ਲੱਗਿਆ ਸੈਂਸਰ ਪੌਦਿਆਂ ਦੀਆਂ ਜੜ੍ਹਾਂ ਨੇੜੇ ਦੀ ਨਮੀ ਨੂੰ 0% ਤੋਂ 100% ਸੌਖੇ ਪੈਮਾਨੇ ਤੇ ਦਿਖਾਉਂਦਾ ਹੈ।',
      fieldScienceP2:
        'ਕਿਉਂਕਿ ਚੀਕਣੀ, ਰੇਤਲੀ ਅਤੇ ਦੋਮਟ ਮਿੱਟੀ ਵੱਖਰੇ ਢੰਗ ਨਾਲ ਪਾਣੀ ਰੱਖਦੀਆਂ ਹਨ, ਵੱਡੇ ਫੈਸਲੇ ਤੋਂ ਪਹਿਲਾਂ ਹੱਥ ਨਾਲ ਵੀ ਮਿੱਟੀ ਦੀ ਜਾਂਚ ਕਰੋ।',
      sunlightScienceTitle: 'ਧੁੱਪ ਅਤੇ ਦਿਨ-ਰਾਤ ਚੱਕਰ',
      sunlightScienceBody:
        'ਜਦੋਂ ਖੇਤ ਦਾ ਲਾਈਟ ਸੈਂਸਰ ਜੁੜਿਆ ਹੁੰਦਾ ਹੈ ਤਾਂ ਲਾਈਵ ਧੁੱਪ ਦਿਖਦੀ ਹੈ, ਨਹੀਂ ਤਾਂ ਤੁਹਾਡੇ ਟਿਕਾਣੇ ਦੇ ਸੂਰਜ ਚੜ੍ਹਨ-ਛਿਪਣ ਤੋਂ ਦਿਨ-ਰਾਤ ਆਪਣੇ ਆਪ ਦਿਖਦਾ ਹੈ।',
      helpTitle: 'ਕਿਸਾਨਾਂ ਲਈ ਤੁਰੰਤ ਮਦਦ',
      helpStep1Title: '1. ਆਪਣੀ ਫ਼ਸਲ ਚੁਣੋ ਅਤੇ ਪੱਕੀ ਕਰੋ',
      helpStep1Body: 'ਉੱਪਰ "ਫ਼ਸਲ ਚੁਣੋ" ਦਬਾ ਕੇ ਕੋਈ ਵੀ ਫ਼ਸਲ, ਸਬਜ਼ੀ ਜਾਂ ਪੌਦਾ ਚੁਣੋ—ਸਹੀ ਨਮੀ ਹੱਦ ਕਣਕ ਤੇ ਤੁਲਸੀ ਦੇ ਆਧਾਰ ਤੇ ਆਪਣੇ ਆਪ ਤੈਅ ਹੋ ਜਾਵੇਗੀ।',
      helpStep2Title: '2. ਰੰਗ ਅਤੇ ਸ਼ਬਦ ਦੇਖੋ',
      helpStep2Body: 'ਹਰਾ ਮਤਲਬ ਵਧੀਆ ਨਮੀ, ਪੀਲਾ ਮਤਲਬ ਧਿਆਨ ਦਿਓ, ਅਤੇ ਲਾਲ ਮਤਲਬ ਤੁਰੰਤ ਕਦਮ ਚੁੱਕੋ।',
      helpStep3Title: '3. ਪਾਣੀ ਤੋਂ ਪਹਿਲਾਂ ਮੀਂਹ ਦੇਖੋ',
      helpStep3Body: 'ਸਿੰਚਾਈ ਤੋਂ ਪਹਿਲਾਂ ਮੌਸਮ ਟੈਬ ਦੇਖੋ ਤਾਂ ਜੋ ਆਉਣ ਵਾਲੇ ਮੀਂਹ ਨਾਲ ਪਾਣੀ ਅਤੇ ਬਿਜਲੀ ਬਚ ਸਕੇ।',
    },
    settingsPage: {
      title: 'ਸੈਟਿੰਗਾਂ ਅਤੇ ਤਰਜੀਹਾਂ',
      subtitle: 'ਆਪਣੇ ਖੇਤ ਦੀ ਜਾਣਕਾਰੀ, ਥੀਮ, ਭਾਸ਼ਾ ਅਤੇ ਮੋਬਾਈਲ ਐਪ ਇੰਸਟਾਲ ਸੈੱਟ ਕਰੋ।',
      profileTitle: 'ਕਿਸਾਨ ਅਤੇ ਖੇਤ ਪ੍ਰੋਫ਼ਾਈਲ',
      farmerNameLabel: 'ਕਿਸਾਨ ਦਾ ਨਾਮ (ਵਿਕਲਪਿਕ)',
      farmerNamePlaceholder: 'ਜਿਵੇਂ ਹਰਪ੍ਰੀਤ ਸਿੰਘ',
      plotNameLabel: 'ਖੇਤ / ਪਲਾਟ ਦਾ ਨਾਮ',
      plotNamePlaceholder: 'ਜਿਵੇਂ ਉੱਤਰੀ ਕਣਕ ਖੇਤ',
      saveProfile: 'ਪ੍ਰੋਫ਼ਾਈਲ ਸੰਭਾਲੋ',
      profileSaved: 'ਪ੍ਰੋਫ਼ਾਈਲ ਸੰਭਾਲੀ ਗਈ',
      appearanceTitle: 'ਥੀਮ ਅਤੇ ਭਾਸ਼ਾ',
      themeLabel: 'ਥੀਮ ਚੁਣੋ',
      languageLabel: 'ਭਾਸ਼ਾ ਚੁਣੋ',
      fieldPrefsTitle: 'ਫ਼ਸਲ ਅਤੇ ਟਿਕਾਣਾ',
      pwaTitle: 'ਮਾਸਟਰ ਕਿਸਾਨ ਐਪ ਇੰਸਟਾਲ ਕਰੋ',
      pwaInstallBtn: 'ਫ਼ੋਨ ਤੇ ਐਪ ਇੰਸਟਾਲ ਕਰੋ',
      pwaInstalledLabel: 'ਐਪ ਇਸ ਡਿਵਾਈਸ ਤੇ ਇੰਸਟਾਲ ਹੈ',
      pwaIosGuideBtn: 'iPhone / iPad ਤੇ ਕਿਵੇਂ ਜੋੜੀਏ',
      pwaIosInstructions: 'Safari ਵਿੱਚ Share ਬਟਨ ਦਬਾਓ ਅਤੇ "Add to Home Screen" ਚੁਣੋ।',
      pwaBrowserHint: 'ਹੋਮ ਸਕ੍ਰੀਨ ਤੇ ਜੋੜਨ ਲਈ Chrome ਮੀਨੂ ਤੋਂ "Install app" ਜਾਂ "Add to Home screen" ਚੁਣੋ।',
      helpBtn: 'ਕਿਸਾਨ ਮਦਦ ਗਾਈਡ ਖੋਲ੍ਹੋ',
      adminSectionTitle: 'ਪ੍ਰਬੰਧਕ ਅਤੇ ਤਕਨੀਸ਼ੀਅਨ ਟੂਲ',
      adminSectionDesc: 'ਕੇਵਲ ਤਕਨੀਸ਼ੀਅਨਾਂ ਲਈ ਹਾਰਡਵੇਅਰ ਵਾਇਰਿੰਗ, ਫ਼ਰਮਵੇਅਰ ਅਤੇ ਡੇਟਾਬੇਸ ਸੈੱਟਅੱਪ।',
      adminOpenBtn: 'ਹਾਰਡਵੇਅਰ ਅਤੇ ਸੈੱਟਅੱਪ ਖੋਲ੍ਹੋ',
      adminBackBtn: 'ਤਕਨੀਸ਼ੀਅਨ ਦ੍ਰਿਸ਼ ਬੰਦ ਕਰੋ',
    },
    pwa: {
      installApp: 'ਐਪ ਇੰਸਟਾਲ ਕਰੋ',
      iosInstall: 'ਇੰਸਟਾਲ ਗਾਈਡ',
      iosModalTitle: 'iPhone ਜਾਂ iPad ਤੇ ਇੰਸਟਾਲ ਕਰੋ',
      iosStep1: '1. Safari ਦੇ ਹੇਠਾਂ Share ਆਈਕਨ ਤੇ ਟੈਪ ਕਰੋ।',
      iosStep2: '2. ਹੇਠਾਂ ਸਕ੍ਰੌਲ ਕਰਕੇ "Add to Home Screen" ਚੁਣੋ।',
      close: 'ਬੰਦ ਕਰੋ',
    },
    systemPage: {
      title: 'ਤਕਨੀਸ਼ੀਅਨ ਹਾਰਡਵੇਅਰ ਅਤੇ ਸੈੱਟਅੱਪ',
      subtitle: 'ਸਿਸਟਮ ਡਾਇਗਨੋਸਟਿਕਸ, ESP32 ਕੋਡ, ਪਿੰਨ ਜੋੜ ਅਤੇ Supabase ਸਕੀਮਾ।',
      diagnosticsTitle: 'ਸਿਸਟਮ ਡਾਇਗਨੋਸਟਿਕਸ',
      supabaseStatus: 'ਡੇਟਾਬੇਸ ਸਥਿਤੀ',
      connected: 'Supabase ਨਾਲ ਜੁੜਿਆ ਹੋਇਆ',
      localDemo: 'ਲੋਕਲ ਪ੍ਰਦਰਸ਼ਨੀ ਮੋਡ',
      connIssue: 'ਕਨੈਕਸ਼ਨ ਸਮੱਸਿਆ',
      realRows: 'ਅਸਲ ਹਾਰਡਵੇਅਰ ਰੀਡਿੰਗਾਂ (6 ਦਿਨ)',
      simRows: 'ਨਮੂਨਾ ਆਧਾਰ ਬਿੰਦੂ',
      deviceLabel: 'ਡਿਵਾਈਸ ID',
      testPayloadTitle: 'ਸੈਂਸਰ ਟੈਸਟ ਰੀਡਿੰਗ ਭੇਜੋ',
      testPayloadDesc: 'ਲਾਈਵ ਅੱਪਡੇਟ ਜਾਂਚਣ ਲਈ ਟੈਸਟ ਰੀਡਿੰਗ ਭੇਜੋ।',
      rawAdcInput: 'ਮਿੱਟੀ ਕੱਚਾ ADC (0–4095)',
      luxInput: 'BH1750 ਲਕਸ ਮਾਪ',
      omitBh1750: 'BH1750 ਉਪਲਬਧ ਨਹੀਂ ਮੰਨੋ (ਸੂਰਜ ਚੱਕਰ ਫਾਲਬੈਕ)',
      sendTestReading: 'ਟੈਸਟ ਰੀਡਿੰਗ ਭੇਜੋ',
      clearDemoReadings: 'ਲੋਕਲ ਟੈਸਟ ਸਾਫ਼ ਕਰੋ',
      firmwareTitle: 'ESP32 DevKit V1 ਕੋਡ (.ino)',
      downloadIno: '.ino ਡਾਊਨਲੋਡ',
      copyCode: 'ਕੋਡ ਕਾਪੀ ਕਰੋ',
      copied: 'ਕਾਪੀ ਹੋ ਗਿਆ',
      wiringTitle: 'ਹਾਰਡਵੇਅਰ ਪਿੰਨ ਜੋੜ',
      schemaTitle: 'Supabase PostgreSQL ਸਕੀਮਾ',
      downloadSql: 'schema.sql ਡਾਊਨਲੋਡ',
    },
  },
};

export function getWmoLabel(
  code: number,
  t: TranslationPack['weatherPage']['wmo'],
  isDay = true,
): string {
  if (code === 0) return isDay ? t.clear : t.clearNight;
  if (code <= 2) return t.partlyCloudy;
  if (code === 3) return t.overcast;
  if (code === 45 || code === 48) return t.fog;
  if (code >= 51 && code <= 57) return t.drizzle;
  if ((code >= 61 && code <= 65) || (code >= 80 && code <= 81)) return t.rain;
  if (code === 66 || code === 67 || code >= 82) {
    return code >= 95 ? t.thunderstorm : t.heavyRain;
  }
  return t.partlyCloudy;
}
