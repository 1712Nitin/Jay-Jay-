import { useCallback, useEffect, useMemo, useState } from 'react';
import type { AIReviewReport, ThemeMode } from '../types/telemetry';
import { TRANSLATIONS } from '../i18n/translations';
import { useMasterKissanData } from '../hooks/useMasterKissanData';
import { AIReviewApiError, requestFieldAIReview } from '../services/aiReviewService';
import { RainforestBackground } from './RainforestBackground';
import { TopBar, type ActivePage } from './TopBar';
import { MobileBottomNav } from './MobileBottomNav';
import { ContextToolbar } from './ContextToolbar';
import { SoilMoistureTile } from './tiles/SoilMoistureTile';
import { TemperatureTile } from './tiles/TemperatureTile';
import { HumidityTile } from './tiles/HumidityTile';
import { LightIntensityTile } from './tiles/LightIntensityTile';
import { WeatherOverviewTile } from './tiles/WeatherOverviewTile';
import { AirQualityTile } from './tiles/AirQualityTile';
import { FieldAlertsSection } from './FieldAlertsSection';
import { HistoryAnalyticsSection } from './HistoryAnalyticsSection';
import { WeatherDetailView } from './WeatherDetailView';
import { CropGuideView } from './CropGuideView';
import { SettingsView } from './SettingsView';
import { LocationModal } from './LocationModal';
import { NotificationDrawer } from './NotificationDrawer';
import { HelpModal } from './HelpModal';
import { CropSelectorModal } from './CropSelectorModal';
import { AIReviewModal } from './AIReviewModal';

const THEME_ORDER: ThemeMode[] = ['forest-glass', 'dark-forest', 'light-natural'];

export function MasterKissanDashboard() {
  const {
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
    refreshWeather,
    gpsStatus,
    requestGpsLocation,
    readingsLoading,
    refreshReadings,
    latestRealReading,
    latestDisplayReading,
    moistureAssessment,
    lightState,
    alerts,
    history,
    diagnostics,
    sendTestReading,
    resetLocalDemoReadings,
  } = useMasterKissanData();

  const [activePage, setActivePage] = useState<ActivePage>('dashboard');
  const [locationModalOpen, setLocationModalOpen] = useState(false);
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [aiReviewModalOpen, setAiReviewModalOpen] = useState(false);
  const [aiReviewLoading, setAiReviewLoading] = useState(false);
  const [aiReviewReport, setAiReviewReport] = useState<AIReviewReport | null>(null);
  const [aiReviewGeneratedAt, setAiReviewGeneratedAt] = useState<string | null>(null);
  const [aiReviewError, setAiReviewError] = useState<{ code: string; message: string } | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [helpModalOpen, setHelpModalOpen] = useState(false);
  const [dismissedAlertIds, setDismissedAlertIds] = useState<string[]>([]);

  const t = TRANSLATIONS[language];

  // Clear cached AI review if crop or language changes so next click reflects the updated selection
  useEffect(() => {
    setAiReviewReport(null);
    setAiReviewGeneratedAt(null);
    setAiReviewError(null);
  }, [crop, language]);

  const unreadAlertsCount = useMemo(
    () => alerts.filter((a) => !dismissedAlertIds.includes(a.id)).length,
    [alerts, dismissedAlertIds],
  );

  const handleMarkAllRead = () => {
    setDismissedAlertIds(alerts.map((a) => a.id));
  };

  const handleCycleTheme = () => {
    const idx = THEME_ORDER.indexOf(theme);
    const next = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    setTheme(next);
  };

  const runAiReview = useCallback(async () => {
    if (!selectedCropEntry) return;
    setAiReviewModalOpen(true);
    setAiReviewLoading(true);
    setAiReviewError(null);

    try {
      const result = await requestFieldAIReview({
        language,
        cropEntry: selectedCropEntry,
        latestReading: latestDisplayReading,
        moistureAssessment,
        calibration: {
          airThresholdRaw: 3900,
          dryRaw: 3500,
          wetRaw: 1450,
        },
        lightState,
        weather,
        dailyAggregates: history.dailySummaries,
      });
      setAiReviewReport(result.report);
      setAiReviewGeneratedAt(result.generatedAt);
    } catch (err) {
      if (err instanceof AIReviewApiError) {
        setAiReviewError({ code: err.code, message: err.message });
      } else {
        setAiReviewError({
          code: 'NETWORK_ERROR',
          message: err instanceof Error ? err.message : 'Unable to reach AI review service.',
        });
      }
    } finally {
      setAiReviewLoading(false);
    }
  }, [
    selectedCropEntry,
    language,
    latestDisplayReading,
    moistureAssessment,
    lightState,
    weather,
    history.dailySummaries,
  ]);

  return (
    <div className="relative min-h-screen flex flex-col text-[var(--mk-text)]">
      <RainforestBackground />

      <TopBar
        activePage={activePage}
        onChangePage={setActivePage}
        language={language}
        onChangeLanguage={setLanguage}
        theme={theme}
        onCycleTheme={handleCycleTheme}
        unreadAlertsCount={unreadAlertsCount}
        onOpenNotifications={() => setNotificationsOpen(true)}
        farmerName={farmerName}
        fieldName={fieldName}
        t={t}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 pt-5 pb-24 lg:pb-10 sm:px-6">
        {activePage === 'dashboard' && (
          <div className="space-y-6">
            <ContextToolbar
              selectedCropEntry={selectedCropEntry}
              onOpenCropModal={() => setCropModalOpen(true)}
              onOpenAiReview={() => void runAiReview()}
              location={location}
              onOpenLocationModal={() => setLocationModalOpen(true)}
              onRequestGps={requestGpsLocation}
              gpsStatus={gpsStatus}
              hasRealTelemetry={latestRealReading !== null}
              latestTimestamp={latestDisplayReading?.created_at ?? null}
              onRefresh={() => {
                void refreshReadings();
                void refreshWeather();
              }}
              language={language}
              t={t}
            />

            {/* Six Distinct Pictorial Monitoring Tiles */}
            <section
              aria-label="Field Conditions"
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
            >
              <div className="md:col-span-2">
                <SoilMoistureTile
                  assessment={moistureAssessment}
                  cropEntry={selectedCropEntry}
                  language={language}
                  loading={readingsLoading}
                  t={t}
                />
              </div>

              <TemperatureTile weather={weather} loading={weatherLoading} t={t} />
              <HumidityTile weather={weather} loading={weatherLoading} t={t} />

              <div className="lg:col-span-2">
                <LightIntensityTile
                  lightState={lightState}
                  language={language}
                  t={t}
                />
              </div>

              <WeatherOverviewTile
                weather={weather}
                loading={weatherLoading}
                onRetry={() => void refreshWeather()}
                onOpenWeatherPage={() => setActivePage('weather')}
                t={t}
              />

              <AirQualityTile weather={weather} loading={weatherLoading} t={t} />
            </section>

            {/* Grounded Field Insights & Alerts */}
            <FieldAlertsSection alerts={alerts} t={t} />

            {/* 6-Day Moisture & Sunlight History */}
            <HistoryAnalyticsSection
              timeline={history.timeline}
              dailySummaries={history.dailySummaries}
              crop={crop}
              cropEntry={selectedCropEntry}
              language={language}
              t={t}
            />
          </div>
        )}

        {activePage === 'weather' && (
          <WeatherDetailView
            weather={weather}
            loading={weatherLoading}
            onRetry={() => void refreshWeather()}
            onBackToDashboard={() => setActivePage('dashboard')}
            language={language}
            t={t}
          />
        )}

        {activePage === 'crop_guide' && (
          <CropGuideView
            cropEntry={selectedCropEntry}
            language={language}
            onOpenCropModal={() => setCropModalOpen(true)}
            onOpenHelp={() => setHelpModalOpen(true)}
            t={t}
          />
        )}

        {activePage === 'settings' && (
          <SettingsView
            farmerName={farmerName}
            fieldName={fieldName}
            onSaveProfile={setFarmerProfile}
            theme={theme}
            onChangeTheme={setTheme}
            language={language}
            onChangeLanguage={setLanguage}
            cropEntry={selectedCropEntry}
            onOpenCropModal={() => setCropModalOpen(true)}
            location={location}
            onOpenLocationModal={() => setLocationModalOpen(true)}
            onOpenHelp={() => setHelpModalOpen(true)}
            diagnostics={diagnostics}
            realCountInWindow={history.realCountInWindow}
            simulatedCountInWindow={history.simulatedCountInWindow}
            onSendTestReading={sendTestReading}
            onResetLocalDemo={resetLocalDemoReadings}
            t={t}
          />
        )}
      </main>

      <MobileBottomNav
        activePage={activePage}
        onChangePage={setActivePage}
        t={t}
      />

      <CropSelectorModal
        isOpen={cropModalOpen}
        selectedCrop={crop}
        language={language}
        onClose={() => setCropModalOpen(false)}
        onConfirmCrop={setCrop}
        t={t}
      />

      <AIReviewModal
        isOpen={aiReviewModalOpen}
        onClose={() => setAiReviewModalOpen(false)}
        loading={aiReviewLoading}
        report={aiReviewReport}
        generatedAt={aiReviewGeneratedAt}
        error={aiReviewError}
        cropEntry={selectedCropEntry}
        language={language}
        onRetry={() => void runAiReview()}
        t={t}
      />

      <LocationModal
        isOpen={locationModalOpen}
        onClose={() => setLocationModalOpen(false)}
        onSelectLocation={setLocation}
        onRequestGps={requestGpsLocation}
        gpsStatus={gpsStatus}
        t={t}
      />

      <NotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        alerts={alerts}
        onMarkAllRead={handleMarkAllRead}
        t={t}
      />

      <HelpModal
        isOpen={helpModalOpen}
        onClose={() => setHelpModalOpen(false)}
        t={t}
      />
    </div>
  );
}
