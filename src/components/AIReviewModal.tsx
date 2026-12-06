import {
  AlertTriangle,
  CheckCircle2,
  CloudSun,
  Droplets,
  ListChecks,
  Loader2,
  RefreshCw,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect } from 'react';
import type { AIReviewReport, CropCatalogEntry, LanguageCode } from '../types/telemetry';
import type { TranslationPack } from '../i18n/translations';

interface AIReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  loading: boolean;
  report: AIReviewReport | null;
  generatedAt: string | null;
  error: { code: string; message: string } | null;
  cropEntry: CropCatalogEntry | null;
  language: LanguageCode;
  onRetry: () => void;
  t: TranslationPack;
}

export function AIReviewModal({
  isOpen,
  onClose,
  loading,
  report,
  generatedAt,
  error,
  cropEntry,
  language,
  onRetry,
  t,
}: AIReviewModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const locale = language === 'hi' ? 'hi-IN' : 'en-IN';
  const statusStyles =
    report?.overallStatus === 'good'
      ? {
          bg: 'var(--mk-status-good-bg)',
          border: 'var(--mk-status-good-border)',
          text: 'var(--mk-status-good-text)',
          label: t.aiReviewModal.statusGood,
        }
      : report?.overallStatus === 'critical'
        ? {
            bg: 'var(--mk-status-crit-bg)',
            border: 'var(--mk-status-crit-border)',
            text: 'var(--mk-status-crit-text)',
            label: t.aiReviewModal.statusCritical,
          }
        : {
            bg: 'var(--mk-status-warn-bg)',
            border: 'var(--mk-status-warn-border)',
            text: 'var(--mk-status-warn-text)',
            label: t.aiReviewModal.statusAttention,
          };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-review-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="mk-glass-solid flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl text-[var(--mk-text)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--mk-glass-divider)] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--mk-accent-soft)] text-[var(--mk-accent-text)] border border-[var(--mk-glass-border)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h2 id="ai-review-modal-title" className="font-display text-lg font-bold truncate">
                {t.aiReviewModal.title}
              </h2>
              <p className="text-xs text-[var(--mk-text-muted)] truncate">
                {cropEntry ? (
                  <>
                    {t.aiReviewModal.generatedForLabel}{' '}
                    <strong className="text-[var(--mk-text)]">
                      {cropEntry.emoji} {cropEntry.names[language]}
                    </strong>{' '}
                    ({cropEntry.thresholds.suitableMin}%–{cropEntry.thresholds.suitableMax}%)
                  </>
                ) : (
                  t.aiReviewModal.subtitle
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.aiReviewModal.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--mk-text-muted)] hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--mk-accent-soft)] text-[var(--mk-accent-text)] border border-[var(--mk-glass-border)]">
                <Loader2 className="h-7 w-7 animate-spin" />
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-[var(--mk-text)]">
                {t.aiReviewModal.analyzingTitle}
              </h3>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--mk-text-muted)]">
                {t.aiReviewModal.analyzingBody}
              </p>
            </div>
          ) : error ? (
            <div className="space-y-4 py-4">
              {error.code === 'GEMINI_API_KEY_NOT_CONFIGURED' ? (
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    background: 'var(--mk-status-warn-bg)',
                    borderColor: 'var(--mk-status-warn-border)',
                  }}
                >
                  <div className="flex items-start gap-3">
                    <Sparkles
                      className="mt-0.5 h-5 w-5 shrink-0"
                      style={{ color: 'var(--mk-status-warn-text)' }}
                    />
                    <div>
                      <h3
                        className="font-display text-sm font-bold"
                        style={{ color: 'var(--mk-status-warn-text)' }}
                      >
                        {t.aiReviewModal.keyNotConfiguredTitle}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--mk-text)]">
                        {t.aiReviewModal.keyNotConfiguredBody}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    background: 'var(--mk-status-crit-bg)',
                    borderColor: 'var(--mk-status-crit-border)',
                  }}
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className="mt-0.5 h-5 w-5 shrink-0"
                      style={{ color: 'var(--mk-status-crit-text)' }}
                    />
                    <div>
                      <h3
                        className="font-display text-sm font-bold"
                        style={{ color: 'var(--mk-status-crit-text)' }}
                      >
                        {t.aiReviewModal.errorTitle}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--mk-text)]">
                        {error.message}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-2xl bg-[var(--mk-accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--mk-accent-strong)]"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>{t.aiReviewModal.retryBtn}</span>
                </button>
              </div>
            </div>
          ) : report ? (
            <div className="space-y-4">
              {/* Verdict Banner */}
              <div
                className="rounded-2xl border p-4 sm:p-5"
                style={{
                  background: statusStyles.bg,
                  borderColor: statusStyles.border,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center rounded-lg bg-black/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: statusStyles.text }}
                  >
                    {statusStyles.label}
                  </span>
                  {generatedAt && (
                    <span className="text-[11px] tabular-nums text-[var(--mk-text-muted)]">
                      {new Date(generatedAt).toLocaleTimeString(locale, {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[var(--mk-text)]">
                  {report.headline}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--mk-text-muted)]">
                  {report.summary}
                </p>
              </div>

              {/* Good vs Needs Attention */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <section className="mk-glass-subtle rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <h4 className="font-display text-sm font-bold text-[var(--mk-text)]">
                      {t.aiReviewModal.whatsGoodTitle}
                    </h4>
                  </div>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--mk-text-muted)]">
                    {report.whatsGood.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="mk-glass-subtle rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-amber-300">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <h4 className="font-display text-sm font-bold text-[var(--mk-text)]">
                      {t.aiReviewModal.whatsBadTitle}
                    </h4>
                  </div>
                  <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[var(--mk-text-muted)]">
                    {report.whatsBad.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Action Plan */}
              <section className="mk-glass-subtle rounded-2xl p-4 sm:p-5">
                <div className="flex items-center gap-2 text-[var(--mk-accent-text)]">
                  <ListChecks className="h-4 w-4 shrink-0" />
                  <h4 className="font-display text-sm font-bold text-[var(--mk-text)]">
                    {t.aiReviewModal.actionPlanTitle}
                  </h4>
                </div>
                <ol className="mt-3 space-y-2.5">
                  {report.actionPlan.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs leading-relaxed text-[var(--mk-text)]">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--mk-accent)] text-[11px] font-bold text-white">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Irrigation & Weather Notes */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <section className="mk-glass-subtle rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-sky-300">
                    <Droplets className="h-4 w-4 shrink-0" />
                    <h4 className="font-display text-sm font-bold text-[var(--mk-text)]">
                      {t.aiReviewModal.irrigationTitle}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--mk-text-muted)]">
                    {report.irrigationAdvice}
                  </p>
                </section>

                <section className="mk-glass-subtle rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-amber-200">
                    <CloudSun className="h-4 w-4 shrink-0" />
                    <h4 className="font-display text-sm font-bold text-[var(--mk-text)]">
                      {t.aiReviewModal.weatherImpactTitle}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--mk-text-muted)]">
                    {report.weatherImpactNote}
                  </p>
                </section>
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[var(--mk-glass-divider)] bg-black/15 px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onRetry}
            disabled={loading}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)] disabled:opacity-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{t.aiReviewModal.refreshBtn}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[38px] items-center justify-center rounded-xl bg-[var(--mk-accent)] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[var(--mk-accent-strong)]"
          >
            {t.aiReviewModal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
