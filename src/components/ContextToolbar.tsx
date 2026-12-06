import { ChevronDown, LocateFixed, MapPin, RefreshCw, Sparkles, Sprout, WifiOff } from 'lucide-react';
import type { CropCatalogEntry, LanguageCode, LocationInfo } from '../types/telemetry';
import type { TranslationPack } from '../i18n/translations';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface ContextToolbarProps {
  selectedCropEntry: CropCatalogEntry | null;
  onOpenCropModal: () => void;
  onOpenAiReview: () => void;
  location: LocationInfo;
  onOpenLocationModal: () => void;
  onRequestGps: () => void;
  gpsStatus: 'idle' | 'locating' | 'denied';
  hasRealTelemetry: boolean;
  latestTimestamp: string | null;
  onRefresh: () => void;
  language: LanguageCode;
  t: TranslationPack;
}

export function ContextToolbar({
  selectedCropEntry,
  onOpenCropModal,
  onOpenAiReview,
  location,
  onOpenLocationModal,
  onRequestGps,
  gpsStatus,
  hasRealTelemetry,
  latestTimestamp,
  onRefresh,
  language,
  t,
}: ContextToolbarProps) {
  const isOnline = useOnlineStatus();
  const locale = language === 'hi' ? 'hi-IN' : 'en-IN';
  const formattedTime = latestTimestamp
    ? new Date(latestTimestamp).toLocaleTimeString(locale, {
        hour: '2-digit',
        minute: '2-digit',
      })
    : '—';

  const canRunAiReview = selectedCropEntry !== null;

  return (
    <section
      aria-label="Field Controls"
      className="mk-glass rounded-3xl px-4 py-3.5 sm:px-5 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between"
    >
      {/* Aesthetic Choose Crop Button + Get AI Review CTA + Location */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
        {/* Choose Crop CTA */}
        <button
          type="button"
          onClick={onOpenCropModal}
          className={`group inline-flex min-h-[44px] items-center gap-2.5 rounded-2xl border px-3.5 py-2 text-left transition-all ${
            selectedCropEntry
              ? 'border-emerald-300/35 bg-[var(--mk-accent-soft)] text-[var(--mk-text)] hover:border-emerald-300/60 shadow-sm'
              : 'border-emerald-300/45 bg-gradient-to-r from-[var(--mk-accent)] to-[#216945] text-white shadow-md hover:brightness-110'
          }`}
        >
          <span
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-base ${
              selectedCropEntry ? 'bg-black/20' : 'bg-white/15'
            }`}
            aria-hidden="true"
          >
            {selectedCropEntry ? selectedCropEntry.emoji : <Sprout className="h-4 w-4" />}
          </span>

          <div className="min-w-0">
            {selectedCropEntry ? (
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-bold truncate max-w-[140px] sm:max-w-[180px]">
                  {selectedCropEntry.names[language]}
                </span>
                <span className="rounded-lg bg-black/25 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--mk-accent-text)]">
                  {selectedCropEntry.thresholds.suitableMin}–{selectedCropEntry.thresholds.suitableMax}%
                </span>
              </div>
            ) : (
              <div>
                <div className="font-display text-sm font-bold leading-tight">
                  {t.contextBar.chooseCropBtn}
                </div>
                <div className="text-[11px] text-white/80 leading-tight">
                  {t.contextBar.chooseCropHint}
                </div>
              </div>
            )}
          </div>

          <span
            className={`ml-0.5 inline-flex items-center gap-1 text-xs font-semibold ${
              selectedCropEntry ? 'text-[var(--mk-accent-text)]' : 'text-white/90'
            }`}
          >
            {selectedCropEntry && <span className="hidden sm:inline">{t.contextBar.changeCropBtn}</span>}
            <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </span>
        </button>

        {/* Get AI Review Button — disabled until crop is chosen & confirmed */}
        <button
          type="button"
          onClick={onOpenAiReview}
          disabled={!canRunAiReview}
          title={canRunAiReview ? t.contextBar.aiReviewBtn : t.contextBar.aiReviewSelectFirst}
          aria-label={canRunAiReview ? t.contextBar.aiReviewBtn : t.contextBar.aiReviewSelectFirst}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-2xl border px-4 py-2 text-sm font-bold whitespace-nowrap transition-all ${
            canRunAiReview
              ? 'border-emerald-300/45 bg-gradient-to-r from-[#2c8a57] via-[#22795e] to-[#1e6a73] text-white shadow-md hover:brightness-110 active:scale-[0.99]'
              : 'border-[var(--mk-glass-border)] bg-black/20 text-[var(--mk-text-soft)] opacity-55 cursor-not-allowed'
          }`}
        >
          <Sparkles
            className={`h-4 w-4 shrink-0 ${
              canRunAiReview ? 'text-amber-200' : 'text-[var(--mk-text-soft)]'
            }`}
          />
          <span>{t.contextBar.aiReviewBtn}</span>
        </button>

        {/* Location + GPS */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenLocationModal}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3.5 py-1.5 text-sm text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)] transition-colors"
          >
            <MapPin className="h-4 w-4 text-[var(--mk-accent-text)] shrink-0" />
            <span className="font-medium truncate max-w-[150px] sm:max-w-[200px]">
              {location.name}
            </span>
            <span className="text-xs font-semibold text-[var(--mk-accent-text)]">
              {t.contextBar.changeLocation}
            </span>
          </button>

          <button
            type="button"
            onClick={onRequestGps}
            disabled={gpsStatus === 'locating'}
            aria-label={t.contextBar.useMyLocation}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)] transition-colors disabled:opacity-60 whitespace-nowrap"
          >
            <LocateFixed className="h-3.5 w-3.5 text-[var(--mk-accent-text)]" />
            <span className="hidden sm:inline">{t.contextBar.useMyLocation}</span>
          </button>
        </div>
      </div>

      {/* Offline / Freshness + Refresh */}
      <div className="flex items-center justify-between gap-2 border-t border-[var(--mk-glass-divider)] pt-2.5 xl:border-t-0 xl:pt-0">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs min-w-0">
          {!isOnline ? (
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-500/20 px-2.5 py-1 font-semibold text-amber-200">
              <WifiOff className="h-3.5 w-3.5" />
              <span>{t.contextBar.offlineBadge}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--mk-accent-text)] whitespace-nowrap">
              <span
                className={`h-2 w-2 rounded-full ${
                  hasRealTelemetry ? 'bg-emerald-400' : 'bg-amber-300'
                }`}
                aria-hidden="true"
              />
              <span>
                {hasRealTelemetry ? t.contextBar.liveField : t.contextBar.sampleTrend}
              </span>
            </span>
          )}

          <span className="text-[var(--mk-text-muted)] tabular-nums whitespace-nowrap">
            {t.contextBar.latestReading}: <strong className="text-[var(--mk-text)]">{formattedTime}</strong>
          </span>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)] transition-colors whitespace-nowrap shrink-0"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>{t.contextBar.refreshNow}</span>
        </button>
      </div>
    </section>
  );
}
