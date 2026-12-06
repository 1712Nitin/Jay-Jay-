import { ArrowLeft, CloudRain, Droplets, Gauge, Sun, Sunrise, Sunset, Wind } from 'lucide-react';
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { LanguageCode, WeatherBundle } from '../types/telemetry';
import { getWmoLabel, type TranslationPack } from '../i18n/translations';
import { windDegreesToCompassKey } from '../services/openMeteoService';
import { getWeatherSymbol } from './tiles/WeatherOverviewTile';

interface WeatherDetailViewProps {
  weather: WeatherBundle | null;
  loading: boolean;
  onRetry: () => void;
  onBackToDashboard: () => void;
  language: LanguageCode;
  t: TranslationPack;
}

export function WeatherDetailView({
  weather,
  loading,
  onRetry,
  onBackToDashboard,
  language,
  t,
}: WeatherDetailViewProps) {
  const locale = language === 'hi' ? 'hi-IN' : 'en-IN';

  const getAqiBand = (aqi: number | null) => {
    if (aqi === null) return { label: '—', color: 'var(--mk-text-muted)' };
    if (aqi <= 50) return { label: t.tiles.aqiGood, color: '#4ade80' };
    if (aqi <= 100) return { label: t.tiles.aqiModerate, color: '#fbbf24' };
    if (aqi <= 150) return { label: t.tiles.aqiPoor, color: '#fb923c' };
    return { label: t.tiles.aqiUnhealthy, color: '#f87171' };
  };

  if (loading && !weather) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-64 animate-pulse rounded-xl bg-white/10" />
        <div className="h-72 animate-pulse rounded-3xl mk-glass" />
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="mk-glass rounded-3xl p-8 text-center">
        <p className="text-sm text-[var(--mk-text-muted)]">{t.tiles.unavailableText}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-xl bg-[var(--mk-accent)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--mk-accent-strong)]"
        >
          {t.tiles.retry}
        </button>
      </div>
    );
  }

  const hourlyChart = weather.hourly.map((pt) => ({
    ...pt,
    hourLabel: new Date(pt.time).toLocaleTimeString(locale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }),
  }));

  const aqiVal = weather.airQuality?.usAqi ?? null;
  const aqiBand = getAqiBand(aqiVal);
  const rainNext48h = weather.daily
    .slice(0, 2)
    .some((d) => d.precipitationProbMax >= 50 || d.precipitationSum >= 4);
  const highWind = weather.current.windSpeed > 15;
  const highUv = (weather.daily[0]?.uvIndexMax ?? weather.current.uvIndex) >= 7;
  const sixDayForecast = weather.daily.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--mk-accent-text)] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.weatherPage.backToDashboard}</span>
          </button>
          <h1 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[var(--mk-text)]">
            {t.weatherPage.title} · {weather.location.name}
          </h1>
          <p className="mt-1 text-sm text-[var(--mk-text-muted)]">{t.weatherPage.subtitle}</p>
        </div>

        <p className="text-xs text-[var(--mk-text-soft)] max-w-xs sm:text-right">
          {t.weatherPage.dataOriginNote}
        </p>
      </div>

      {weather.isFallback && (
        <div className="rounded-2xl border border-amber-400/35 bg-amber-500/20 px-4 py-2.5 text-xs text-amber-100">
          {t.weatherPage.cachedNotice}
        </div>
      )}

      {/* Top Grid: Current Weather + Air Quality */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <article className="lg:col-span-2 mk-glass rounded-3xl p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--mk-glass-divider)] pb-4">
            <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
              {t.weatherPage.currentTitle}
            </h2>
            <span className="text-xs font-semibold text-[var(--mk-accent-text)]">
              {getWmoLabel(weather.current.weatherCode, t.weatherPage.wmo, weather.current.isDay)}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-4xl">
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
            <div className="flex items-baseline gap-1.5">
              <span className="font-display tabular-nums text-5xl font-bold text-[var(--mk-text)]">
                {weather.current.temperature.toFixed(1)}
              </span>
              <span className="text-lg font-semibold text-[var(--mk-text-muted)]">°C</span>
            </div>
            <div className="text-sm text-[var(--mk-text-muted)]">
              🌡️ {t.tiles.feelsLike}{' '}
              <strong className="tabular-nums text-[var(--mk-text)]">
                {weather.current.apparentTemperature.toFixed(1)}°C
              </strong>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--mk-glass-divider)] pt-5 sm:grid-cols-4">
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[var(--mk-text-muted)]">
                <Droplets className="h-3.5 w-3.5" />
                <span>{t.tiles.humidityTitle}</span>
              </dt>
              <dd className="mt-1 tabular-nums text-base font-semibold text-[var(--mk-text)]">
                {Math.round(weather.current.humidity)}%
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[var(--mk-text-muted)]">
                <CloudRain className="h-3.5 w-3.5" />
                <span>{t.weatherPage.precipitation}</span>
              </dt>
              <dd className="mt-1 tabular-nums text-base font-semibold text-[var(--mk-text)]">
                {weather.current.precipitation.toFixed(1)} mm
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[var(--mk-text-muted)]">
                <Wind className="h-3.5 w-3.5" />
                <span>{t.tiles.windLabel}</span>
              </dt>
              <dd className="mt-1 tabular-nums text-base font-semibold text-[var(--mk-text)]">
                {weather.current.windSpeed.toFixed(1)} km/h{' '}
                {t.weatherPage.compass[windDegreesToCompassKey(weather.current.windDirection)]}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[var(--mk-text-muted)]">
                <Gauge className="h-3.5 w-3.5" />
                <span>{t.weatherPage.pressure}</span>
              </dt>
              <dd className="mt-1 tabular-nums text-base font-semibold text-[var(--mk-text)]">
                {Math.round(weather.current.surfacePressure)} hPa
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[var(--mk-text-muted)]">
                <Sun className="h-3.5 w-3.5" />
                <span>{t.weatherPage.uvIndex}</span>
              </dt>
              <dd className="mt-1 tabular-nums text-base font-semibold text-[var(--mk-text)]">
                {weather.current.uvIndex.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[var(--mk-text-muted)]">
                <CloudRain className="h-3.5 w-3.5" />
                <span>{t.tiles.rainChance}</span>
              </dt>
              <dd className="mt-1 tabular-nums text-base font-semibold text-[var(--mk-text)]">
                {weather.current.precipitationProbability !== null
                  ? `${Math.round(weather.current.precipitationProbability)}%`
                  : '—'}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[var(--mk-text-muted)]">
                <Sunrise className="h-3.5 w-3.5" />
                <span>{t.tiles.sunriseLabel}</span>
              </dt>
              <dd className="mt-1 tabular-nums text-base font-semibold text-[var(--mk-text)]">
                {weather.todaySunrise
                  ? new Date(weather.todaySunrise).toLocaleTimeString(locale, {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : '—'}
              </dd>
            </div>
            <div>
              <dt className="flex items-center gap-1.5 text-xs text-[var(--mk-text-muted)]">
                <Sunset className="h-3.5 w-3.5" />
                <span>{t.tiles.sunsetLabel}</span>
              </dt>
              <dd className="mt-1 tabular-nums text-base font-semibold text-[var(--mk-text)]">
                {weather.todaySunset
                  ? new Date(weather.todaySunset).toLocaleTimeString(locale, {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : '—'}
              </dd>
            </div>
          </dl>
        </article>

        {/* Air Quality Card */}
        <article className="mk-glass rounded-3xl p-6">
          <div className="border-b border-[var(--mk-glass-divider)] pb-4">
            <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
              {t.weatherPage.airQualityTitle}
            </h2>
          </div>

          <div className="mt-5 flex items-baseline justify-between gap-3">
            <div>
              <div className="text-xs text-[var(--mk-text-muted)]">{t.weatherPage.usAqi}</div>
              <div className="mt-1 font-display tabular-nums text-4xl font-bold text-[var(--mk-text)]">
                {aqiVal ?? '—'}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-semibold" style={{ color: aqiBand.color }}>
                {aqiBand.label}
              </div>
              <div className="mt-1 text-xs text-[var(--mk-text-muted)]">
                {t.weatherPage.euAqi}:{' '}
                <span className="tabular-nums font-medium text-[var(--mk-text)]">
                  {weather.airQuality?.europeanAqi ?? '—'}
                </span>
              </div>
            </div>
          </div>

          <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 border-t border-[var(--mk-glass-divider)] pt-4 text-xs">
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--mk-text-muted)]">{t.weatherPage.pollutants.pm25}</dt>
              <dd className="tabular-nums font-semibold text-[var(--mk-text)]">
                {weather.airQuality?.pm25 !== null && weather.airQuality?.pm25 !== undefined
                  ? `${weather.airQuality.pm25.toFixed(1)} µg/m³`
                  : '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--mk-text-muted)]">{t.weatherPage.pollutants.pm10}</dt>
              <dd className="tabular-nums font-semibold text-[var(--mk-text)]">
                {weather.airQuality?.pm10 !== null && weather.airQuality?.pm10 !== undefined
                  ? `${weather.airQuality.pm10.toFixed(1)} µg/m³`
                  : '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--mk-text-muted)]">{t.weatherPage.pollutants.no2}</dt>
              <dd className="tabular-nums font-semibold text-[var(--mk-text)]">
                {weather.airQuality?.no2 !== null && weather.airQuality?.no2 !== undefined
                  ? `${weather.airQuality.no2.toFixed(1)} µg/m³`
                  : '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--mk-text-muted)]">{t.weatherPage.pollutants.o3}</dt>
              <dd className="tabular-nums font-semibold text-[var(--mk-text)]">
                {weather.airQuality?.o3 !== null && weather.airQuality?.o3 !== undefined
                  ? `${weather.airQuality.o3.toFixed(1)} µg/m³`
                  : '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--mk-text-muted)]">{t.weatherPage.pollutants.so2}</dt>
              <dd className="tabular-nums font-semibold text-[var(--mk-text)]">
                {weather.airQuality?.so2 !== null && weather.airQuality?.so2 !== undefined
                  ? `${weather.airQuality.so2.toFixed(1)} µg/m³`
                  : '—'}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-[var(--mk-text-muted)]">{t.weatherPage.pollutants.co}</dt>
              <dd className="tabular-nums font-semibold text-[var(--mk-text)]">
                {weather.airQuality?.co !== null && weather.airQuality?.co !== undefined
                  ? `${Math.round(weather.airQuality.co)} µg/m³`
                  : '—'}
              </dd>
            </div>
          </dl>
        </article>
      </div>

      {/* Agricultural Advisories */}
      <section className="mk-glass rounded-3xl p-6">
        <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
          {t.weatherPage.agroWeatherTitle}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="mk-glass-subtle rounded-2xl p-4">
            <div className="text-xs font-semibold text-[var(--mk-accent-text)]">
              💧 {t.weatherPage.agroAdvisories.irrigationTitle}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--mk-text)]">
              {rainNext48h
                ? t.weatherPage.agroAdvisories.rainExpected
                : t.weatherPage.agroAdvisories.dryForecast}
            </p>
          </div>
          <div className="mk-glass-subtle rounded-2xl p-4">
            <div className="text-xs font-semibold text-[var(--mk-accent-text)]">
              🌬️ {t.weatherPage.agroAdvisories.sprayTitle}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--mk-text)]">
              {highWind
                ? t.weatherPage.agroAdvisories.highWindSpray
                : t.weatherPage.agroAdvisories.calmWindSpray}
            </p>
          </div>
          <div className="mk-glass-subtle rounded-2xl p-4">
            <div className="text-xs font-semibold text-[var(--mk-accent-text)]">
              ☀️ {t.weatherPage.agroAdvisories.heatUvTitle}
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--mk-text)]">
              {highUv
                ? t.weatherPage.agroAdvisories.highUvWarn
                : t.weatherPage.agroAdvisories.moderateUvOk}
            </p>
          </div>
        </div>
      </section>

      {/* Hourly 24h Graph */}
      <section className="mk-glass rounded-3xl p-6">
        <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
          {t.weatherPage.hourlyTitle}
        </h2>
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={hourlyChart} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <CartesianGrid stroke="var(--mk-chart-grid)" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="hourLabel"
                tick={{ fontSize: 11, fill: 'var(--mk-chart-axis)' }}
                tickLine={false}
                axisLine={{ stroke: 'var(--mk-chart-grid)' }}
                minTickGap={24}
              />
              <YAxis
                yAxisId="temp"
                unit="°"
                tick={{ fontSize: 11, fill: 'var(--mk-chart-axis)' }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                yAxisId="rain"
                orientation="right"
                domain={[0, 100]}
                unit="%"
                tick={{ fontSize: 11, fill: 'var(--mk-chart-axis)' }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const pt = payload[0].payload as typeof hourlyChart[number];
                  return (
                    <div className="mk-glass-solid rounded-2xl px-3.5 py-2 text-xs text-[var(--mk-text)] shadow-xl">
                      <div className="font-semibold">{pt.hourLabel}</div>
                      <div className="mt-1 tabular-nums">
                        🌡️ {pt.temperature.toFixed(1)}°C · 💧 {Math.round(pt.humidity)}% · 🌧️{' '}
                        {Math.round(pt.precipitationProb)}%
                      </div>
                    </div>
                  );
                }}
              />
              <Bar
                yAxisId="rain"
                dataKey="precipitationProb"
                fill="#38bdf8"
                fillOpacity={0.32}
                radius={[4, 4, 0, 0]}
                isAnimationActive={false}
              />
              <Area
                yAxisId="temp"
                type="monotone"
                dataKey="temperature"
                stroke="#fbbf24"
                fill="#fbbf24"
                fillOpacity={0.14}
                strokeWidth={2.2}
                isAnimationActive={false}
              />
              <Line
                yAxisId="rain"
                type="monotone"
                dataKey="humidity"
                stroke="var(--mk-chart-line)"
                strokeDasharray="4 4"
                strokeWidth={1.6}
                dot={false}
                isAnimationActive={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* 6-Day Forecast */}
      <section className="mk-glass rounded-3xl p-6">
        <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
          {t.weatherPage.forecastTitle}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--mk-glass-divider)] text-[var(--mk-text-soft)]">
                <th className="py-2.5 pr-4 font-semibold">{t.weatherPage.forecastCols.day}</th>
                <th className="py-2.5 px-3 font-semibold">{t.weatherPage.forecastCols.condition}</th>
                <th className="py-2.5 px-3 font-semibold text-right">
                  {t.weatherPage.forecastCols.tempRange}
                </th>
                <th className="py-2.5 px-3 font-semibold text-right">
                  {t.weatherPage.forecastCols.rain}
                </th>
                <th className="py-2.5 px-3 font-semibold text-right">
                  {t.weatherPage.forecastCols.wind}
                </th>
                <th className="py-2.5 pl-3 font-semibold text-right">
                  {t.weatherPage.forecastCols.uv}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--mk-glass-divider)]">
              {sixDayForecast.map((day) => (
                <tr key={day.date} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 font-medium text-[var(--mk-text)]">
                    {new Date(`${day.date}T12:00:00`).toLocaleDateString(locale, {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                  <td className="py-3 px-3 text-[var(--mk-text)]">
                    <span className="mr-2 text-base" aria-hidden="true">
                      {getWeatherSymbol(day.weatherCode, true)}
                    </span>
                    {getWmoLabel(day.weatherCode, t.weatherPage.wmo)}
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums font-semibold text-[var(--mk-text)]">
                    {day.tempMin.toFixed(0)}° / {day.tempMax.toFixed(0)}°C
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums text-[var(--mk-text-muted)]">
                    {Math.round(day.precipitationProbMax)}% · {day.precipitationSum.toFixed(1)} mm
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums text-[var(--mk-text-muted)]">
                    {day.windSpeedMax.toFixed(0)} km/h
                  </td>
                  <td className="py-3 pl-3 text-right tabular-nums text-[var(--mk-text-muted)]">
                    {day.uvIndexMax.toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
