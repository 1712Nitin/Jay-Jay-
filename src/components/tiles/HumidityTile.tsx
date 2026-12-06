import type { WeatherBundle } from '../../types/telemetry';
import type { TranslationPack } from '../../i18n/translations';

interface HumidityTileProps {
  weather: WeatherBundle | null;
  loading: boolean;
  t: TranslationPack;
}

export function HumidityTile({ weather, loading, t }: HumidityTileProps) {
  const humidity = weather?.current.humidity ?? null;

  const statusText =
    humidity === null
      ? t.tiles.loadingText
      : humidity < 35
        ? t.tiles.humidityDry
        : humidity <= 75
          ? t.tiles.humidityBalanced
          : t.tiles.humidityHigh;

  const clamped = Math.min(100, Math.max(0, humidity ?? 50));
  const waterY = 96 - Math.round((clamped / 100) * 68);

  return (
    <article className="mk-glass rounded-3xl p-5 flex flex-col justify-between transition-all duration-200">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
          {t.tiles.humidityTitle}
        </h2>
        <span className="text-lg" aria-hidden="true">
          💧
        </span>
      </div>

      {loading && humidity === null ? (
        <div className="my-5 h-20 animate-pulse rounded-2xl bg-white/10" />
      ) : (
        <div className="my-4 flex items-center gap-4">
          {/* Organic Teardrop Fill SVG */}
          <svg
            viewBox="0 0 88 104"
            className="h-20 w-16 shrink-0"
            role="img"
            aria-label={t.tiles.humidityTitle}
          >
            <defs>
              <clipPath id="mk-hum-drop">
                <path d="M44 10 C44 10 74 44 74 64 A30 30 0 1 1 14 64 C14 44 44 10 44 10 Z" />
              </clipPath>
              <linearGradient id="mk-hum-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            <path
              d="M44 10 C44 10 74 44 74 64 A30 30 0 1 1 14 64 C14 44 44 10 44 10 Z"
              fill="rgba(255,255,255,0.12)"
              stroke="rgba(186,230,253,0.55)"
              strokeWidth="2"
            />
            <g clipPath="url(#mk-hum-drop)">
              <path
                d={`M8 ${waterY} Q26 ${waterY - 5}, 44 ${waterY} T80 ${waterY} L80 104 L8 104 Z`}
                fill="url(#mk-hum-fill)"
              />
            </g>
            <path
              d="M28 65 A16 16 0 0 0 40 80"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>

          <div>
            <div className="flex items-baseline gap-1">
              <span className="font-display tabular-nums text-4xl font-bold text-[var(--mk-text)]">
                {humidity !== null ? Math.round(humidity) : '—'}
              </span>
              <span className="text-base font-semibold text-[var(--mk-text-muted)]">%</span>
            </div>
            <div className="mt-1.5 h-2 w-24 overflow-hidden rounded-full bg-black/25">
              <div
                className="h-full rounded-full bg-sky-400 transition-all duration-300"
                style={{ width: `${clamped}%` }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="border-t border-[var(--mk-glass-divider)] pt-2.5 text-xs font-semibold text-[var(--mk-text)]">
        {statusText}
      </div>
    </article>
  );
}
