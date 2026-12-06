import { BookOpen, CloudSun, Home, Settings } from 'lucide-react';
import type { TranslationPack } from '../i18n/translations';
import type { ActivePage } from './TopBar';

interface MobileBottomNavProps {
  activePage: ActivePage;
  onChangePage: (page: ActivePage) => void;
  t: TranslationPack;
}

export function MobileBottomNav({
  activePage,
  onChangePage,
  t,
}: MobileBottomNavProps) {
  const items: Array<{ id: ActivePage; label: string; icon: typeof Home }> = [
    { id: 'dashboard', label: t.nav.dashboard, icon: Home },
    { id: 'weather', label: t.nav.weather, icon: CloudSun },
    { id: 'crop_guide', label: t.nav.cropGuide, icon: BookOpen },
    { id: 'settings', label: t.nav.settings, icon: Settings },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t border-[var(--mk-glass-border)] bg-[var(--mk-glass-solid)] px-2 py-1.5 backdrop-blur-xl"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangePage(item.id)}
              className={`flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1 text-[11px] font-medium transition-colors ${
                active
                  ? 'bg-[var(--mk-accent)] text-white font-semibold'
                  : 'text-[var(--mk-text-muted)] hover:bg-white/10'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
