import { ArrowRight } from 'lucide-react';
import type { WeatherBundle } from '../../types/telemetry';
import { getWmoLabel, type TranslationPack } from '../../i18n/translations';

export function getWeatherSymbol(code: number, isDay = true): string {
  if (code === 0) return isDay ? '☀️' : '🌙';
  if (code <= 2) return isDay ? '🌤️' : '☁️';
  if (code === 3) return '☁️';
  if (code === 45 || code === 48) return '🌫️';
  if (code >= 51 && code <= 67) return '🌧️';
  if (code >= 71 && code <= 77) return '❄️';
  if (code >= 80 && code <= 82) return '🌧️';
  if (code >= 95) return '⛈️';
  return '🌤️';
}

interface WeatherOverviewTileProps {
  weather: WeatherBundle | null;
  loading: boolean;
  onRetry: () => void;
  onOpenWeatherPage: () => void;
  t: TranslationPack;
}

export function WeatherOverviewTile({
  weather,
  loading,
  onRetry,
  onOpenWeatherPage,
  t,
}: WeatherOverviewTileProps) {
  return (
    <article className="mk-glass rounded-3xl p-5 flex flex-col justify-between transition-all duration-200">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
          {t.tiles.weatherTitle}
        </h2>
        <span className="text-xs font-medium text-[var(--mk-text-soft)] truncate max-w-[140px]">
          {weather?.location.name ?? ''}
        </span>
      </div>

      {loading && !weather ? (
        <div className="my-5 h-20 animate-pulse rounded-2xl bg-white/10" />
      ) : !weather ? (
        <div className="my-4 space-y-2">
          <p className="text-xs text-[var(--mk-text-muted)]">{t.tiles.unavailableText}</p>
          <button
            type="button"
            onClick={onRetry}
            className="rounded-xl bg-[var(--mk-accent)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--mk-accent-strong)]"
          >
            {t.tiles.retry}
          </button>
        </div>
      ) : (
        <div className="my-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-4xl">
              <span
                role="img"
                aria-label={getWmoLabel(
                  weather.current.weatherCode,
                  t.weatherPage.wmo,
                  weather.current.isDay,
                )}
              >
                {getWeatherSymbol(weather.current.weatherCode, weather.current.isDay)}
              </span>
            </div>
            <div className="min-w-0">
              <div className="font-display text-lg font-bold text-[var(--mk-text)] truncate">
                {getWmoLabel(
                  weather.current.weatherCode,
                  t.weatherPage.wmo,
                  weather.current.isDay,
                )}
              </div>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--mk-text-muted)]">
                <span>
                  💧 {t.tiles.rainChance}:{' '}
                  <strong className="tabular-nums text-[var(--mk-text)]">
                    {weather.current.precipitationProbability !== null
                      ? `${Math.round(weather.current.precipitationProbability)}%`
                      : '—'}
                  </strong>
                </span>
                <span>
                  🌬️ {t.tiles.windLabel}:{' '}
                  <strong className="tabular-nums text-[var(--mk-text)]">
                    {Math.round(weather.current.windSpeed)} km/h
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="border-t border-[var(--mk-glass-divider)] pt-2.5">
        <button
          type="button"
          onClick={onOpenWeatherPage}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--mk-accent-text)] hover:underline"
        >
          <span>{t.tiles.viewForecast}</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
