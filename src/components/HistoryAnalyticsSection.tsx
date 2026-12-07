import { Download } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  CropCatalogEntry,
  CropType,
  DailyAggregate,
  LanguageCode,
  MergedHistoryPoint,
} from '../types/telemetry';
import { getCropThresholds } from '../lib/cropCatalog';
import { exportHistoryToCsv } from '../lib/historyMerge';
import type { TranslationPack } from '../i18n/translations';

interface HistoryAnalyticsSectionProps {
  timeline: MergedHistoryPoint[];
  dailySummaries: DailyAggregate[];
  crop: CropType | null;
  cropEntry: CropCatalogEntry | null;
  language: LanguageCode;
  t: TranslationPack;
}

export function HistoryAnalyticsSection({
  timeline,
  dailySummaries,
  crop,
  cropEntry,
  language,
  t,
}: HistoryAnalyticsSectionProps) {
  const [chartTab, setChartTab] = useState<'moisture' | 'light'>('moisture');
  const thresholds = getCropThresholds(crop);
  const locale = language === 'hi' ? 'hi-IN' : 'en-IN';

  const chartData = useMemo(
    () =>
      timeline.map((pt) => ({
        ...pt,
        measuredMoisture: pt.isSimulated ? null : pt.soilMoisture,
        simulatedMoisture: pt.isSimulated ? pt.soilMoisture : null,
      })),
    [timeline],
  );

  const hasLuxMeasurements = useMemo(
    () => timeline.some((pt) => pt.lightLux !== null),
    [timeline],
  );

  const handleDownloadCsv = () => {
    const csv = exportHistoryToCsv(timeline);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `master-kissan-6day-${crop ?? 'general'}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      aria-labelledby="history-section-heading"
      className="mk-glass rounded-3xl p-5 sm:p-6"
    >
      {/* Header + Controls */}
      <div className="flex flex-col gap-4 border-b border-[var(--mk-glass-divider)] pb-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2
            id="history-section-heading"
            className="font-display text-lg font-semibold text-[var(--mk-text)]"
          >
            {t.history.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--mk-text-muted)]">
            {t.history.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div
            role="tablist"
            aria-label="Chart metric switcher"
            className="inline-flex rounded-2xl border border-[var(--mk-glass-border)] bg-black/15 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={chartTab === 'moisture'}
              onClick={() => setChartTab('moisture')}
              className={`min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                chartTab === 'moisture'
                  ? 'bg-[var(--mk-accent)] text-white font-semibold shadow-sm'
                  : 'text-[var(--mk-text-muted)] hover:text-[var(--mk-text)]'
              }`}
            >
              {t.history.soilTab}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={chartTab === 'light'}
              onClick={() => setChartTab('light')}
              className={`min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                chartTab === 'light'
                  ? 'bg-[var(--mk-accent)] text-white font-semibold shadow-sm'
                  : 'text-[var(--mk-text-muted)] hover:text-[var(--mk-text)]'
              }`}
            >
              {t.history.lightTab}
            </button>
          </div>

          <button
            type="button"
            onClick={handleDownloadCsv}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5 text-[var(--mk-accent-text)]" />
            <span>{t.history.exportCsv}</span>
          </button>
        </div>
      </div>

      {/* Chart Area */}
      {chartTab === 'moisture' ? (
        <div className="mt-5">
          <div className="mb-3 flex flex-wrap items-center gap-5 text-xs text-[var(--mk-text-muted)]">
            <span className="inline-flex items-center gap-2">
              <span
                className="h-0.5 w-5"
                style={{ backgroundColor: 'var(--mk-chart-line)' }}
                aria-hidden="true"
              />
              <span>{t.history.legendLive}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="h-0.5 w-5 border-t-2 border-dashed"
                style={{ borderColor: 'var(--mk-chart-sim)' }}
                aria-hidden="true"
              />
              <span>{t.history.legendSample}</span>
            </span>
            {cropEntry && (
              <span className="inline-flex items-center gap-2">
                <span
                  className="h-3 w-4 rounded-xs bg-emerald-400/25 border border-emerald-300/40"
                  aria-hidden="true"
                />
                <span>
                  {t.history.legendIdeal}: {cropEntry.emoji} {cropEntry.names[language]} ({thresholds.suitableMin}–{thresholds.suitableMax}%)
                </span>
              </span>
            )}
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={chartData}
                margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="var(--mk-chart-grid)"
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 11, fill: 'var(--mk-chart-axis)' }}
                  tickLine={false}
                  axisLine={{ stroke: 'var(--mk-chart-grid)' }}
                  minTickGap={38}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
                  unit="%"
                  tick={{ fontSize: 11, fill: 'var(--mk-chart-axis)' }}
                  tickLine={false}
                  axisLine={false}
                />
                {cropEntry && (
                  <ReferenceArea
                    y1={thresholds.suitableMin}
                    y2={thresholds.suitableMax}
                    fill="#4ade80"
                    fillOpacity={0.11}
                  />
                )}
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const pt = payload[0].payload as MergedHistoryPoint;
                    return (
                      <div className="mk-glass-solid rounded-2xl px-3.5 py-2.5 text-xs text-[var(--mk-text)] shadow-xl">
                        <div className="font-semibold">
                          {new Date(pt.timestamp).toLocaleString(locale, {
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                        <div className="mt-1 tabular-nums text-base font-bold text-[var(--mk-accent-text)]">
                          {pt.soilMoisture.toFixed(1)}%
                        </div>
                        <div className="mt-0.5 text-[var(--mk-text-muted)]">
                          {pt.isSimulated ? t.history.sourceSample : t.history.sourceLive}
                        </div>
                      </div>
                    );
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="simulatedMoisture"
                  stroke="var(--mk-chart-sim)"
                  strokeWidth={1.75}
                  strokeDasharray="5 4"
                  fill="var(--mk-chart-sim)"
                  fillOpacity={0.12}
                  connectNulls={false}
                  isAnimationActive={false}
                />
                <Line
                  type="monotone"
                  dataKey="measuredMoisture"
                  stroke="var(--mk-chart-line)"
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: 'var(--mk-chart-line)' }}
                  activeDot={{ r: 5 }}
                  connectNulls={false}
                  isAnimationActive={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      ) : (
        <div className="mt-5">
          {!hasLuxMeasurements ? (
            <div className="flex h-64 items-center justify-center rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] p-6 text-center text-sm leading-relaxed text-[var(--mk-text-muted)]">
              <p className="max-w-lg">{t.history.noLightHistoryNote}</p>
            </div>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={chartData}
                  margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                >
                  <CartesianGrid
                    stroke="var(--mk-chart-grid)"
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: 'var(--mk-chart-axis)' }}
                    tickLine={false}
                    axisLine={{ stroke: 'var(--mk-chart-grid)' }}
                    minTickGap={38}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: 'var(--mk-chart-axis)' }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload || payload.length === 0) return null;
                      const pt = payload[0].payload as MergedHistoryPoint;
                      return (
                        <div className="mk-glass-solid rounded-2xl px-3.5 py-2 text-xs text-[var(--mk-text)] shadow-xl">
                          <div className="font-semibold">
                            {new Date(pt.timestamp).toLocaleString(locale, {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </div>
                          <div className="mt-1 tabular-nums font-bold text-amber-400">
                            {pt.lightLux !== null ? `${Math.round(pt.lightLux).toLocaleString()} lx` : '—'}
                          </div>
                        </div>
                      );
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="lightLux"
                    stroke="#facc15"
                    strokeWidth={2}
                    fill="#facc15"
                    fillOpacity={0.18}
                    connectNulls={false}
                    isAnimationActive={false}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      )}

      {/* 6-Day Daily Aggregate Table */}
      <div className="mt-7 border-t border-[var(--mk-glass-divider)] pt-5">
        <h3 className="font-display text-sm font-semibold text-[var(--mk-text)]">
          {t.history.dailySummaryTitle}
        </h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--mk-glass-divider)] text-[var(--mk-text-soft)]">
                <th className="py-2.5 pr-4 font-semibold">{t.history.colDate}</th>
                <th className="py-2.5 px-3 font-semibold text-right">{t.history.colAvg}</th>
                <th className="py-2.5 px-3 font-semibold text-right">{t.history.colMinMax}</th>
                <th className="py-2.5 px-3 font-semibold text-right">{t.history.colChange}</th>
                <th className="py-2.5 px-3 font-semibold text-right">{t.history.colLight}</th>
                <th className="py-2.5 pl-3 font-semibold">{t.history.colSource}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--mk-glass-divider)]">
              {dailySummaries.map((day, idx) => {
                const isLast = idx === dailySummaries.length - 1;
                const originLabel =
                  day.realCount > 0 && day.simulatedCount > 0
                    ? t.history.sourceMixed
                    : day.realCount > 0
                      ? t.history.sourceLive
                      : t.history.sourceSample;

                return (
                  <tr key={day.dayKey} className="hover:bg-white/5 transition-colors">
                    <td className="py-2.5 pr-4 font-medium text-[var(--mk-text)]">
                      {day.dateLabel}
                      {isLast ? ` (${t.history.today})` : ''}
                    </td>
                    <td className="py-2.5 px-3 text-right tabular-nums font-semibold text-[var(--mk-text)]">
                      {day.avgMoisture.toFixed(1)}%
                    </td>
                    <td className="py-2.5 px-3 text-right tabular-nums text-[var(--mk-text-muted)]">
                      {day.minMoisture.toFixed(1)}% / {day.maxMoisture.toFixed(1)}%
                    </td>
                    <td
                      className={`py-2.5 px-3 text-right tabular-nums font-medium ${
                        day.deltaFromPrevDay === null
                          ? 'text-[var(--mk-text-muted)]'
                          : day.deltaFromPrevDay >= 0
                            ? 'text-[var(--mk-accent-text)]'
                            : 'text-amber-400'
                      }`}
                    >
                      {day.deltaFromPrevDay === null
                        ? '—'
                        : `${day.deltaFromPrevDay >= 0 ? '+' : ''}${day.deltaFromPrevDay.toFixed(1)}%`}
                    </td>
                    <td className="py-2.5 px-3 text-right tabular-nums text-[var(--mk-text-muted)]">
                      {day.avgLux !== null && day.maxLux !== null
                        ? `${Math.round(day.avgLux)} / ${Math.round(day.maxLux)} lx`
                        : '—'}
                    </td>
                    <td
                      className={`py-2.5 pl-3 font-medium ${
                        day.realCount > 0
                          ? 'text-[var(--mk-accent-text)]'
                          : 'text-[var(--mk-text-muted)]'
                      }`}
                    >
                      {originLabel}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
