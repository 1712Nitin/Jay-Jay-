import { CheckCheck, X } from 'lucide-react';
import type { FieldAlert } from '../types/telemetry';
import type { TranslationPack } from '../i18n/translations';
import { getAlertTone } from './FieldAlertsSection';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  alerts: FieldAlert[];
  onMarkAllRead: () => void;
  t: TranslationPack;
}

export function NotificationDrawer({
  isOpen,
  onClose,
  alerts,
  onMarkAllRead,
  t,
}: NotificationDrawerProps) {
  if (!isOpen) return null;

  const messages = t.alerts.messages as Record<string, string>;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notifications-title"
      className="fixed inset-0 z-50 flex items-start justify-end bg-black/45 p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="mk-glass-solid mt-12 w-full max-w-md rounded-3xl p-5 text-[var(--mk-text)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--mk-glass-divider)] pb-3">
          <h2 id="notifications-title" className="font-display text-base font-semibold">
            {t.alerts.bellLabel}
          </h2>
          <div className="flex items-center gap-2">
            {alerts.length > 0 && (
              <button
                type="button"
                onClick={onMarkAllRead}
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-xl bg-[var(--mk-accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--mk-accent-text)] hover:opacity-90"
              >
                <CheckCheck className="h-3.5 w-3.5" />
                <span>{t.alerts.markAllRead}</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.pwa.close}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--mk-text-muted)] hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-4 max-h-[65vh] space-y-2.5 overflow-y-auto pr-1">
          {alerts.length === 0 ? (
            <p className="py-6 text-center text-sm text-[var(--mk-text-muted)]">
              {t.alerts.noAlerts}
            </p>
          ) : (
            alerts.map((alert) => {
              const tone = getAlertTone(alert.severity);
              const Icon = tone.Icon;
              return (
                <div
                  key={alert.id}
                  className="rounded-2xl border p-3.5"
                  style={{ background: tone.bg, borderColor: tone.border }}
                >
                  <div className="flex items-start gap-2.5">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0" style={{ color: tone.text }} />
                    <div>
                      <div className="text-xs font-semibold text-[var(--mk-text)]">
                        {messages[alert.titleKey] ?? alert.titleKey}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--mk-text-muted)]">
                        {messages[alert.bodyKey] ?? alert.bodyKey}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
