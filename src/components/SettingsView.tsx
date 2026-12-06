import {
  BookOpen,
  Check,
  Download,
  Lock,
  MapPin,
  Palette,
  Smartphone,
  Sprout,
  User,
  Wrench,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { CropCatalogEntry, LanguageCode, LocationInfo, ThemeMode } from '../types/telemetry';
import type { TranslationPack } from '../i18n/translations';
import type { SupabaseDiagnostics } from '../services/supabaseService';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { SystemSetupView } from './SystemSetupView';

interface SettingsViewProps {
  farmerName: string;
  fieldName: string;
  onSaveProfile: (name: string, plot: string) => void;
  theme: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  cropEntry: CropCatalogEntry | null;
  onOpenCropModal: () => void;
  location: LocationInfo;
  onOpenLocationModal: () => void;
  onOpenHelp: () => void;
  diagnostics: SupabaseDiagnostics;
  realCountInWindow: number;
  simulatedCountInWindow: number;
  onSendTestReading: (
    soilRaw: number,
    lightLux: number | null,
  ) => Promise<{ ok: boolean; via: 'supabase' | 'local_demo'; error?: string }>;
  onResetLocalDemo: () => Promise<void>;
  t: TranslationPack;
}

export function SettingsView({
  farmerName,
  fieldName,
  onSaveProfile,
  theme,
  onChangeTheme,
  language,
  onChangeLanguage,
  cropEntry,
  onOpenCropModal,
  location,
  onOpenLocationModal,
  onOpenHelp,
  diagnostics,
  realCountInWindow,
  simulatedCountInWindow,
  onSendTestReading,
  onResetLocalDemo,
  t,
}: SettingsViewProps) {
  const [nameInput, setNameInput] = useState(farmerName);
  const [plotInput, setPlotInput] = useState(fieldName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [showAdminTools, setShowAdminTools] = useState(false);

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile(nameInput.trim(), plotInput.trim());
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  const themeOptions: Array<{
    id: ThemeMode;
    swatch: string;
  }> = [
    { id: 'forest-glass', swatch: 'linear-gradient(135deg, #13442a, #2f8556)' },
    { id: 'dark-forest', swatch: 'linear-gradient(135deg, #06110b, #1e5235)' },
    { id: 'light-natural', swatch: 'linear-gradient(135deg, #eef3ec, #cde0c9)' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--mk-text)]">
          {t.settingsPage.title}
        </h1>
        <p className="mt-1 text-sm text-[var(--mk-text-muted)]">
          {t.settingsPage.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Farmer & Plot Profile */}
        <section className="mk-glass rounded-3xl p-6">
          <div className="flex items-center gap-2.5 border-b border-[var(--mk-glass-divider)] pb-3">
            <User className="h-4 w-4 text-[var(--mk-accent-text)]" />
            <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
              {t.settingsPage.profileTitle}
            </h2>
          </div>

          <form onSubmit={handleProfileSubmit} className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="mk-farmer-name"
                className="block text-xs font-semibold text-[var(--mk-text)]"
              >
                {t.settingsPage.farmerNameLabel}
              </label>
              <input
                id="mk-farmer-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder={t.settingsPage.farmerNamePlaceholder}
                className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-input-bg)] px-3.5 text-sm text-[var(--mk-text)] placeholder:text-[var(--mk-text-soft)] focus:border-[var(--mk-accent)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="mk-plot-name"
                className="block text-xs font-semibold text-[var(--mk-text)]"
              >
                {t.settingsPage.plotNameLabel}
              </label>
              <input
                id="mk-plot-name"
                type="text"
                value={plotInput}
                onChange={(e) => setPlotInput(e.target.value)}
                placeholder={t.settingsPage.plotNamePlaceholder}
                className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-input-bg)] px-3.5 text-sm text-[var(--mk-text)] placeholder:text-[var(--mk-text-soft)] focus:border-[var(--mk-accent)] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-2xl bg-[var(--mk-accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--mk-accent-strong)]"
              >
                <span>{t.settingsPage.saveProfile}</span>
              </button>

              {savedNotice && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--mk-accent-text)]">
                  <Check className="h-3.5 w-3.5" />
                  <span>{t.settingsPage.profileSaved}</span>
                </span>
              )}
            </div>
          </form>
        </section>

        {/* Visual Theme & Language */}
        <section className="mk-glass rounded-3xl p-6 space-y-5">
          <div className="flex items-center gap-2.5 border-b border-[var(--mk-glass-divider)] pb-3">
            <Palette className="h-4 w-4 text-[var(--mk-accent-text)]" />
            <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
              {t.settingsPage.appearanceTitle}
            </h2>
          </div>

          <div>
            <div className="mb-2 text-xs font-semibold text-[var(--mk-text)]">
              {t.settingsPage.themeLabel}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {themeOptions.map((item) => {
                const active = theme === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onChangeTheme(item.id)}
                    aria-pressed={active}
                    className={`flex min-h-[48px] items-center gap-2.5 rounded-2xl border p-3 text-left text-xs font-semibold transition-all ${
                      active
                        ? 'border-[var(--mk-accent)] bg-[var(--mk-accent-soft)] text-[var(--mk-text)] ring-2 ring-[var(--mk-accent)]'
                        : 'border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] text-[var(--mk-text-muted)] hover:text-[var(--mk-text)]'
                    }`}
                  >
                    <span
                      className="h-6 w-6 shrink-0 rounded-full border border-white/30 shadow-inner"
                      style={{ background: item.swatch }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{t.themes[item.id]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-2 text-xs font-semibold text-[var(--mk-text)]">
              {t.settingsPage.languageLabel}
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {(['en', 'hi', 'pa'] as LanguageCode[]).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onChangeLanguage(lang)}
                  aria-pressed={language === lang}
                  className={`min-h-[42px] rounded-2xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    language === lang
                      ? 'bg-[var(--mk-accent)] border-[var(--mk-accent)] text-white'
                      : 'border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] text-[var(--mk-text-muted)] hover:text-[var(--mk-text)]'
                  }`}
                >
                  {t.languages[lang]}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Field Preferences & Help */}
        <section className="mk-glass rounded-3xl p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-[var(--mk-text)] border-b border-[var(--mk-glass-divider)] pb-3">
            {t.settingsPage.fieldPrefsTitle}
          </h2>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs">
              <div className="text-[var(--mk-text-muted)]">{t.contextBar.cropLabel}</div>
              <div className="mt-0.5 font-semibold text-[var(--mk-text)]">
                {cropEntry
                  ? `${cropEntry.emoji} ${cropEntry.names[language]} (${cropEntry.thresholds.suitableMin}–${cropEntry.thresholds.suitableMax}%)`
                  : t.contextBar.chooseCropHint}
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenCropModal}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)]"
            >
              <Sprout className="h-3.5 w-3.5 text-[var(--mk-accent-text)]" />
              <span>{cropEntry ? t.contextBar.changeCropBtn : t.contextBar.chooseCropBtn}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs">
              <div className="text-[var(--mk-text-muted)]">{t.contextBar.locationLabel}</div>
              <div className="mt-0.5 font-semibold text-[var(--mk-text)]">{location.name}</div>
            </div>
            <button
              type="button"
              onClick={onOpenLocationModal}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)]"
            >
              <MapPin className="h-3.5 w-3.5 text-[var(--mk-accent-text)]" />
              <span>{t.contextBar.changeLocation}</span>
            </button>
          </div>

          <div className="border-t border-[var(--mk-glass-divider)] pt-3">
            <button
              type="button"
              onClick={onOpenHelp}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-4 py-2 text-xs font-semibold text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)]"
            >
              <BookOpen className="h-4 w-4 text-[var(--mk-accent-text)]" />
              <span>{t.settingsPage.helpBtn}</span>
            </button>
          </div>
        </section>

        {/* PWA Installation Card */}
        <section className="mk-glass rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2.5 border-b border-[var(--mk-glass-divider)] pb-3">
            <Smartphone className="h-4 w-4 text-[var(--mk-accent-text)]" />
            <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
              {t.settingsPage.pwaTitle}
            </h2>
          </div>

          {isInstalled ? (
            <div className="rounded-2xl border border-[var(--mk-status-good-border)] bg-[var(--mk-status-good-bg)] p-4 text-xs font-semibold text-[var(--mk-status-good-text)]">
              ✓ {t.settingsPage.pwaInstalledLabel}
            </div>
          ) : isInstallable ? (
            <button
              type="button"
              onClick={() => void install()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-2xl bg-[var(--mk-accent)] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[var(--mk-accent-strong)]"
            >
              <Download className="h-4 w-4" />
              <span>{t.settingsPage.pwaInstallBtn}</span>
            </button>
          ) : isIOS ? (
            <div className="mk-glass-subtle rounded-2xl p-4 text-xs leading-relaxed text-[var(--mk-text-muted)]">
              <div className="font-semibold text-[var(--mk-text)]">
                {t.settingsPage.pwaIosGuideBtn}
              </div>
              <p className="mt-1">{t.settingsPage.pwaIosInstructions}</p>
            </div>
          ) : (
            <p className="mk-glass-subtle rounded-2xl p-4 text-xs leading-relaxed text-[var(--mk-text-muted)]">
              {t.settingsPage.pwaBrowserHint}
            </p>
          )}
        </section>
      </div>

      {/* Isolated Administrator & Technician Tools */}
      <section className="mk-glass rounded-3xl p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-black/20 text-[var(--mk-text-muted)]">
              {showAdminTools ? <Wrench className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
            </div>
            <div>
              <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
                {t.settingsPage.adminSectionTitle}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--mk-text-muted)]">
                {t.settingsPage.adminSectionDesc}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAdminTools((prev) => !prev)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-4 py-2 text-xs font-semibold text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)] whitespace-nowrap self-start"
          >
            <Wrench className="h-3.5 w-3.5" />
            <span>
              {showAdminTools ? t.settingsPage.adminBackBtn : t.settingsPage.adminOpenBtn}
            </span>
          </button>
        </div>

        {showAdminTools && (
          <div className="mt-6 border-t border-[var(--mk-glass-divider)] pt-6">
            <SystemSetupView
              diagnostics={diagnostics}
              realCountInWindow={realCountInWindow}
              simulatedCountInWindow={simulatedCountInWindow}
              onSendTestReading={onSendTestReading}
              onResetLocalDemo={onResetLocalDemo}
              t={t}
            />
          </div>
        )}
      </section>
    </div>
  );
}
