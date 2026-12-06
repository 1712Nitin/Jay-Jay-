import { Download, Share, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import type { TranslationPack } from '../i18n/translations';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallBannerProps {
  t: TranslationPack;
}

export function PWAInstallBanner({ t }: PWAInstallBannerProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIosModal, setShowIosModal] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  return (
    <>
      <div className="flex items-center gap-2">
        {isInstallable ? (
          <button
            type="button"
            onClick={() => void install()}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[var(--mk-accent)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--mk-accent-strong)] transition-colors whitespace-nowrap"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.pwa.installApp}</span>
          </button>
        ) : isIOS ? (
          <button
            type="button"
            onClick={() => setShowIosModal(true)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)] transition-colors whitespace-nowrap"
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>{t.pwa.iosInstall}</span>
          </button>
        ) : null}
      </div>

      {showIosModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
        >
          <div className="mk-glass-solid w-full max-w-sm rounded-3xl p-6 text-[var(--mk-text)]">
            <div className="flex items-center justify-between gap-3 border-b border-[var(--mk-glass-divider)] pb-3">
              <h2 id="ios-install-title" className="font-display text-base font-semibold">
                {t.pwa.iosModalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setShowIosModal(false)}
                aria-label={t.pwa.close}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--mk-text-muted)] hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-[var(--mk-text-muted)]">
              <p className="flex items-start gap-2.5">
                <Share className="mt-0.5 h-4 w-4 shrink-0 text-[var(--mk-accent-text)]" />
                <span>{t.pwa.iosStep1}</span>
              </p>
              <p className="pl-6">{t.pwa.iosStep2}</p>
            </div>
            <button
              type="button"
              onClick={() => setShowIosModal(false)}
              className="mt-5 w-full min-h-[42px] rounded-xl bg-[var(--mk-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--mk-accent-strong)]"
            >
              {t.pwa.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
