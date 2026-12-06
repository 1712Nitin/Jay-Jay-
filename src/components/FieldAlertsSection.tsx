import { AlertTriangle, CheckCircle2, Droplets, Info } from 'lucide-react';
import type { AlertSeverity, FieldAlert } from '../types/telemetry';
import type { TranslationPack } from '../i18n/translations';

interface FieldAlertsSectionProps {
  alerts: FieldAlert[];
  t: TranslationPack;
}

export function getAlertTone(severity: AlertSeverity) {
  switch (severity) {
    case 'critical':
      return {
        bg: 'var(--mk-status-crit-bg)',
        border: 'var(--mk-status-crit-border)',
        text: 'var(--mk-status-crit-text)',
        Icon: AlertTriangle,
      };
    case 'attention':
      return {
        bg: 'var(--mk-status-warn-bg)',
        border: 'var(--mk-status-warn-border)',
        text: 'var(--mk-status-warn-text)',
        Icon: Info,
      };
    case 'water':
      return {
        bg: 'var(--mk-status-water-bg)',
        border: 'var(--mk-status-water-border)',
        text: 'var(--mk-status-water-text)',
        Icon: Droplets,
      };
    case 'good':
    default:
      return {
        bg: 'var(--mk-status-good-bg)',
        border: 'var(--mk-status-good-border)',
        text: 'var(--mk-status-good-text)',
        Icon: CheckCircle2,
      };
  }
}

export function FieldAlertsSection({ alerts, t }: FieldAlertsSectionProps) {
  if (alerts.length === 0) return null;

  const messages = t.alerts.messages as Record<string, string>;

  return (
    <section aria-labelledby="field-alerts-heading" className="space-y-3">
      <div className="flex items-center justify-between px-1">
        <h2
          id="field-alerts-heading"
          className="font-display text-base font-semibold text-[var(--mk-text)]"
        >
          {t.alerts.panelTitle}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {alerts.map((alert) => {
          const tone = getAlertTone(alert.severity);
          const Icon = tone.Icon;
          return (
            <article
              key={alert.id}
              className="mk-glass-subtle rounded-2xl p-4 border transition-all"
              style={{
                background: tone.bg,
                borderColor: tone.border,
              }}
            >
              <div className="flex items-start gap-3">
                <div
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-black/15"
                  style={{ color: tone.text }}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: tone.text }}
                    >
                      {t.alerts.severityLabels[alert.severity]}
                    </span>
                  </div>
                  <h3 className="mt-0.5 font-display text-sm font-semibold text-[var(--mk-text)]">
                    {messages[alert.titleKey] ?? alert.titleKey}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--mk-text-muted)]">
                    {messages[alert.bodyKey] ?? alert.bodyKey}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
