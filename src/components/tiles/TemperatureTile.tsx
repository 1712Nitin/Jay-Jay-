import type { WeatherBundle } from '../../types/telemetry';
import type { TranslationPack } from '../../i18n/translations';

interface TemperatureTileProps {
  weather: WeatherBundle | null;
  loading: boolean;
  t: TranslationPack;
}

export function TemperatureTile({ weather, loading, t }: TemperatureTileProps) {
  const temp = weather?.current.temperature ?? null;
  const feelsLike = weather?.current.apparentTemperature ?? null;

  const getMood = (val: number | null) => {
    if (val === null) {
      return {
        label: t.tiles.loadingText,
        color: '#86efac',
        mercuryHeight: 36,
      };
    }
    if (val <= 15) {
      return { label: t.tiles.tempCool, color: '#38bdf8', mercuryHeight: 24 };
    }
    if (val <= 28) {
      return { label: t.tiles.tempComfort, color: '#4ade80', mercuryHeight: 42 };
    }
    if (val <= 35) {
      return { label: t.tiles.tempWarm, color: '#fbbf24', mercuryHeight: 54 };
    }
    return { label: t.tiles.tempHot, color: '#f87171', mercuryHeight: 64 };
  };

  const mood = getMood(temp);
  const bulbTopY = 82 - mood.mercuryHeight;

  return (
    <article className="mk-glass rounded-3xl p-5 flex flex-col justify-between transition-all duration-200">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
          {t.tiles.tempTitle}
        </h2>
        <span
          className="h-2.5 w-2.5 rounded-full shrink-0"
          style={{ backgroundColor: mood.color }}
          aria-hidden="true"
        />
      </div>

      {loading && temp === null ? (
        <div className="my-5 h-20 animate-pulse rounded-2xl bg-white/10" />
      ) : (
        <div className="my-4 flex items-center gap-4">
          {/* Pictorial Thermometer SVG */}
          <svg
            viewBox="0 0 64 104"
            className="h-20 w-14 shrink-0"
            role="img"
            aria-label={t.tiles.tempTitle}
          >
            {/* Outer Glass Tube */}
            <rect
              x="23"
              y="10"
              width="18"
              height="68"
              rx="9"
              fill="rgba(255,255,255,0.12)"
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="1.5"
            />
            <circle
              cx="32"
              cy="82"
              r="14"
              fill="rgba(255,255,255,0.14)"
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="1.5"
            />
            {/* Mercury Stem */}
            <rect
              x="28"
              y={bulbTopY}
              width="8"
              height={82 - bulbTopY}
              rx="4"
              fill={mood.color}
            />
            <circle cx="32" cy="82" r="9.5" fill={mood.color} />
            {/* Scale Marks */}
            <line x1="45" y1="22" x2="51" y2="22" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="45" y1="36" x2="50" y2="36" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="45" y1="50" x2="51" y2="50" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="45" y1="64" x2="50" y2="64" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" />
          </svg>

          <div>
            <div className="flex items-baseline gap-1">
              <span className="font-display tabular-nums text-4xl font-bold text-[var(--mk-text)]">
                {temp !== null ? temp.toFixed(1) : '—'}
              </span>
              <span className="text-base font-semibold text-[var(--mk-text-muted)]">°C</span>
            </div>
            <div className="mt-1 text-xs font-medium text-[var(--mk-text-muted)]">
              {feelsLike !== null
                ? `${t.tiles.feelsLike} ${feelsLike.toFixed(1)}°C`
                : '—'}
            </div>
          </div>
        </div>
      )}

      <div className="border-t border-[var(--mk-glass-divider)] pt-2.5 text-xs font-semibold text-[var(--mk-text)]">
        {mood.label}
      </div>
    </article>
  );
}
