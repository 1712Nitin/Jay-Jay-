import { Bell, BookOpen, CloudSun, Home, Settings, Sprout, SunMoon } from 'lucide-react';
import type { LanguageCode, ThemeMode } from '../types/telemetry';
import type { TranslationPack } from '../i18n/translations';
import { PWAInstallBanner } from './PWAInstallBanner';

export type ActivePage = 'dashboard' | 'weather' | 'crop_guide' | 'settings';

interface TopBarProps {
  activePage: ActivePage;
  onChangePage: (page: ActivePage) => void;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  theme: ThemeMode;
  onCycleTheme: () => void;
  unreadAlertsCount: number;
  onOpenNotifications: () => void;
  farmerName: string;
  fieldName: string;
  t: TranslationPack;
}

export function TopBar({
  activePage,
  onChangePage,
  language,
  onChangeLanguage,
  theme,
  onCycleTheme,
  unreadAlertsCount,
  onOpenNotifications,
  farmerName,
  fieldName,
  t,
}: TopBarProps) {
  const navItems: Array<{ id: ActivePage; label: string; icon: typeof Home }> = [
    { id: 'dashboard', label: t.nav.dashboard, icon: Home },
    { id: 'weather', label: t.nav.weather, icon: CloudSun },
    { id: 'crop_guide', label: t.nav.cropGuide, icon: BookOpen },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  const subtitle = [farmerName.trim(), fieldName.trim()].filter(Boolean).join(' · ');

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--mk-glass-border)] bg-[var(--mk-glass)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand Wordmark */}
        <button
          type="button"
          onClick={() => onChangePage('dashboard')}
          className="flex items-center gap-2.5 text-left min-w-0"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--mk-accent)] text-white shadow-sm">
            <Sprout className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-lg font-bold tracking-tight text-[var(--mk-text)] leading-tight truncate">
              {t.brandName}
            </div>
            {subtitle && (
              <div className="text-[11px] font-medium text-[var(--mk-text-muted)] truncate max-w-[160px] sm:max-w-[220px]">
                {subtitle}
              </div>
            )}
          </div>
        </button>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangePage(item.id)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[var(--mk-accent)] text-white font-semibold shadow-sm'
                    : 'text-[var(--mk-text-muted)] hover:bg-white/10 hover:text-[var(--mk-text)]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls: PWA Install + Theme Toggle + Notifications + Language */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden sm:block">
            <PWAInstallBanner t={t} />
          </div>

          <button
            type="button"
            onClick={onCycleTheme}
            title={t.themes[theme]}
            aria-label={`${t.settingsPage.themeLabel}: ${t.themes[theme]}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)] transition-colors"
          >
            <SunMoon className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label={t.alerts.bellLabel}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)] transition-colors"
          >
            <Bell className="h-4 w-4" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-black">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          <label htmlFor="mk-lang-select" className="sr-only">
            {t.settingsPage.languageLabel}
          </label>
          <select
            id="mk-lang-select"
            value={language}
            onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
            className="min-h-[40px] rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-solid)] px-2.5 py-1.5 text-xs font-semibold text-[var(--mk-text)] focus:outline-none focus:ring-2 focus:ring-[var(--mk-accent)]"
          >
            <option value="en">{t.languages.en}</option>
            <option value="hi">{t.languages.hi}</option>
            <option value="pa">{t.languages.pa}</option>
          </select>
        </div>
      </div>
    </header>
  );
}
