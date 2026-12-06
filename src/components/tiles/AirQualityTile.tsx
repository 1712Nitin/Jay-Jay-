import type { WeatherBundle } from '../../types/telemetry';
import type { TranslationPack } from '../../i18n/translations';

interface AirQualityTileProps {
  weather: WeatherBundle | null;
  loading: boolean;
  t: TranslationPack;
}

export function AirQualityTile({ weather, loading, t }: AirQualityTileProps) {
  const aqi = weather?.airQuality?.usAqi ?? null;

  const band = (() => {
    if (aqi === null) {
      return { label: t.tiles.loadingText, color: '#94a3b8', pct: 20 };
    }
    if (aqi <= 50) {
      return { label: t.tiles.aqiGood, color: '#4ade80', pct: Math.max(12, (aqi / 300) * 100) };
    }
    if (aqi <= 100) {
      return { label: t.tiles.aqiModerate, color: '#fbbf24', pct: (aqi / 300) * 100 };
    }
    if (aqi <= 150) {
      return { label: t.tiles.aqiPoor, color: '#fb923c', pct: (aqi / 300) * 100 };
    }
    return {
      label: t.tiles.aqiUnhealthy,
      color: '#f87171',
      pct: Math.min(100, (aqi / 300) * 100),
    };
  })();

  // Semi-circle arc gauge calculation (radius 38)
  const radius = 38;
  const semiCircumference = Math.PI * radius;
  const dashOffset = semiCircumference * (1 - Math.min(1, Math.max(0.08, band.pct / 100)));

  return (
    <article className="mk-glass rounded-3xl p-5 flex flex-col justify-between transition-all duration-200">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
          {t.tiles.aqiTitle}
        </h2>
        <span className="text-base" aria-hidden="true">
          🌬️
        </span>
      </div>

      {loading && aqi === null ? (
        <div className="my-5 h-20 animate-pulse rounded-2xl bg-white/10" />
      ) : (
        <div className="my-4 flex items-center gap-4">
          {/* Semi-circular Air Quality Gauge SVG */}
          <svg
            viewBox="0 0 100 62"
            className="h-16 w-24 shrink-0"
            role="img"
            aria-label={t.tiles.aqiTitle}
          >
            <path
              d="M 12 52 A 38 38 0 0 1 88 52"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M 12 52 A 38 38 0 0 1 88 52"
              fill="none"
              stroke={band.color}
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={semiCircumference}
              strokeDashoffset={dashOffset}
            />
            <text
              x="50"
              y="49"
              textAnchor="middle"
              fill="currentColor"
              className="font-display text-[17px] font-bold"
            >
              {aqi ?? '—'}
            </text>
          </svg>

          <div>
            <div className="font-display text-lg font-bold text-[var(--mk-text)]">
              {aqi !== null ? band.label : '—'}
            </div>
            <div className="mt-1 h-2 w-28 overflow-hidden rounded-full bg-black/25">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${band.pct}%`, backgroundColor: band.color }}
              />
            </div>
          </div>
        </div>
      )}

      <div className="border-t border-[var(--mk-glass-divider)] pt-2.5 text-xs font-medium text-[var(--mk-text-muted)]">
        {weather?.airQuality?.pm25 !== null && weather?.airQuality?.pm25 !== undefined
          ? `${t.weatherPage.pollutants.pm25}: ${weather.airQuality.pm25.toFixed(0)} µg/m³`
          : band.label}
      </div>
    </article>
  );
}
