import { BookOpen, X } from 'lucide-react';
import type { TranslationPack } from '../i18n/translations';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: TranslationPack;
}

export function HelpModal({ isOpen, onClose, t }: HelpModalProps) {
  if (!isOpen) return null;

  const steps = [
    { title: t.cropGuide.helpStep1Title, body: t.cropGuide.helpStep1Body },
    { title: t.cropGuide.helpStep2Title, body: t.cropGuide.helpStep2Body },
    { title: t.cropGuide.helpStep3Title, body: t.cropGuide.helpStep3Body },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="farmer-help-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={onClose}
    >
      <div
        className="mk-glass-solid w-full max-w-md rounded-3xl p-6 text-[var(--mk-text)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-[var(--mk-glass-divider)] pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-[var(--mk-accent-text)]" />
            <h2 id="farmer-help-title" className="font-display text-lg font-semibold">
              {t.cropGuide.helpTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.pwa.close}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--mk-text-muted)] hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {steps.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] p-4"
            >
              <div className="font-display text-sm font-semibold text-[var(--mk-text)]">
                {s.title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--mk-text-muted)]">
                {s.body}
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full min-h-[42px] rounded-xl bg-[var(--mk-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--mk-accent-strong)]"
        >
          {t.pwa.close}
        </button>
      </div>
    </div>
  );
}
