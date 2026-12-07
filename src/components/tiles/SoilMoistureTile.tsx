import type { CropCatalogEntry, LanguageCode, MoistureAssessment } from '../../types/telemetry';
import type { TranslationPack } from '../../i18n/translations';

interface SoilMoistureTileProps {
  assessment: MoistureAssessment;
  cropEntry: CropCatalogEntry | null;
  language: LanguageCode;
  loading: boolean;
  t: TranslationPack;
}

export function SoilMoistureTile({
  assessment,
  cropEntry,
  language,
  loading,
  t,
}: SoilMoistureTileProps) {
  const { moisturePct, status, isAirExposed, thresholds } = assessment;

  const tone = isAirExposed
    ? {
        badgeBg: 'var(--mk-status-warn-bg)',
        badgeBorder: 'var(--mk-status-warn-border)',
        badgeText: 'var(--mk-status-warn-text)',
        fill: '#d97706',
        waterStopTop: '#f59e0b',
        waterStopBottom: '#b45309',
      }
    : status === 'suitable'
      ? {
          badgeBg: 'var(--mk-status-good-bg)',
          badgeBorder: 'var(--mk-status-good-border)',
          badgeText: 'var(--mk-status-good-text)',
          fill: '#22c55e',
          waterStopTop: '#5eead4',
          waterStopBottom: '#0f766e',
        }
      : status === 'dry'
        ? {
            badgeBg: 'var(--mk-status-warn-bg)',
            badgeBorder: 'var(--mk-status-warn-border)',
            badgeText: 'var(--mk-status-warn-text)',
            fill: '#f59e0b',
            waterStopTop: '#fcd34d',
            waterStopBottom: '#d97706',
          }
        : status === 'wet'
          ? {
              badgeBg: 'var(--mk-status-water-bg)',
              badgeBorder: 'var(--mk-status-water-border)',
              badgeText: 'var(--mk-status-water-text)',
              fill: '#38bdf8',
              waterStopTop: '#7dd3fc',
              waterStopBottom: '#0369a1',
            }
          : {
              badgeBg: 'var(--mk-status-crit-bg)',
              badgeBorder: 'var(--mk-status-crit-border)',
              badgeText: 'var(--mk-status-crit-text)',
              fill: '#ef4444',
              waterStopTop: '#fca5a5',
              waterStopBottom: '#b91c1c',
            };

  const markerLeft = Math.min(100, Math.max(0, moisturePct));
  const waterLevelY = 104 - Math.round((Math.min(100, Math.max(0, moisturePct)) / 100) * 62);

  const cropTitleLabel = cropEntry
    ? `${cropEntry.emoji} ${cropEntry.names[language]}`
    : t.tiles.soilAllCropsLabel;

  const recommendationText = !cropEntry
    ? t.tiles.soilSelectCropPrompt
    : cropEntry.id === 'tulsi'
      ? t.recommendations.tulsi[status]
      : cropEntry.id === 'wheat'
        ? t.recommendations.wheat[status]
        : t.recommendations.crop[status].replace('{crop}', cropEntry.names[language]);

  return (
    <article className="mk-glass rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-200">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--mk-text-soft)]">
            {cropTitleLabel}
          </span>
          <h2 className="mt-0.5 font-display text-lg font-semibold text-[var(--mk-text)]">
            {t.tiles.soilTitle}
          </h2>
        </div>

        <span
          className="inline-flex items-center rounded-xl px-3 py-1 text-xs font-semibold border"
          style={{
            background: tone.badgeBg,
            borderColor: tone.badgeBorder,
            color: tone.badgeText,
          }}
        >
          {isAirExposed ? t.tiles.soilAirTitle : t.moistureStatus[status]}
        </span>
      </div>

      {loading && moisturePct === 0 && !isAirExposed ? (
        <div className="my-6 h-28 animate-pulse rounded-2xl bg-white/10" />
      ) : (
        <div className="my-4 grid grid-cols-1 sm:grid-cols-[120px_1fr] items-center gap-4">
          {/* Pictorial Soil Cross-Section + Water Droplet SVG */}
          <div className="flex justify-center">
            <svg
              viewBox="0 0 120 120"
              className="h-28 w-28 shrink-0"
              role="img"
              aria-label={t.tiles.soilTitle}
            >
              <defs>
                <linearGradient id="mk-soil-water" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={tone.waterStopTop} stopOpacity="0.88" />
                  <stop offset="100%" stopColor={tone.waterStopBottom} stopOpacity="0.96" />
                </linearGradient>
                <clipPath id="mk-soil-pot">
                  <rect x="14" y="34" width="92" height="72" rx="18" />
                </clipPath>
              </defs>

              {/* Sprout */}
              <path
                d="M60 36 C60 22, 60 18, 60 12"
                stroke="#6ee7b7"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M60 24 C48 22, 42 14, 46 8 C54 8, 60 14, 60 24 Z"
                fill="#4ade80"
                opacity="0.95"
              />
              <path
                d="M60 20 C72 17, 79 10, 74 4 C66 4, 60 11, 60 20 Z"
                fill="#86efac"
                opacity="0.9"
              />

              {/* Soil Vessel */}
              <rect
                x="14"
                y="34"
                width="92"
                height="72"
                rx="18"
                fill="#3d2b1f"
                fillOpacity="0.85"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
              />

              {/* Water Saturation Fill */}
              {!isAirExposed && (
                <g clipPath="url(#mk-soil-pot)">
                  <path
                    d={`M10 ${waterLevelY} Q36 ${waterLevelY - 6}, 60 ${waterLevelY} T110 ${waterLevelY} L110 112 L10 112 Z`}
                    fill="url(#mk-soil-water)"
                  />
                </g>
              )}

              {/* Earth Texture Pebbles */}
              <circle cx="34" cy="54" r="2.2" fill="#d6b89c" opacity="0.45" />
              <circle cx="80" cy="64" r="2.8" fill="#d6b89c" opacity="0.4" />
              <circle cx="48" cy="84" r="2.1" fill="#e7d3bd" opacity="0.45" />
              <circle cx="86" cy="88" r="2.2" fill="#e7d3bd" opacity="0.4" />

              {/* Center Moisture Droplet */}
              <path
                d="M60 47 C60 47 72 62 72 70 A12 12 0 1 1 48 70 C48 62 60 47 60 47 Z"
                fill="#ffffff"
                fillOpacity="0.92"
              />
              <path
                d="M56 71 A4 4 0 0 0 60 75"
                stroke="#0f766e"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          {/* Primary Numeric Value & Farmer Explanation */}
          <div>
            {isAirExposed ? (
              <div>
                <div className="font-display text-2xl font-bold text-[var(--mk-text)]">
                  {t.tiles.soilAirTitle}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--mk-text-muted)]">
                  {t.tiles.soilAirBody}
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display tabular-nums text-5xl font-bold tracking-tight text-[var(--mk-text)]">
                    {Math.round(moisturePct)}
                  </span>
                  <span className="text-xl font-semibold text-[var(--mk-text-muted)]">%</span>
                </div>
                <p className="mt-1 text-xs text-[var(--mk-text-soft)]">
                  {t.tiles.soilEstimateHint}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--mk-text)]">
                  {recommendationText}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Visual Moisture Range Meter */}
      <div className="pt-2 border-t border-[var(--mk-glass-divider)]">
        <div className="mb-1.5 flex items-center justify-between text-xs text-[var(--mk-text-muted)]">
          <span>
            {t.tiles.idealZone}:{' '}
            <strong className="text-[var(--mk-text)]">
              {thresholds.suitableMin}% – {thresholds.suitableMax}%
            </strong>
          </span>
          <span className="tabular-nums font-medium text-[var(--mk-text)]">
            {isAirExposed ? '0%' : `${moisturePct.toFixed(0)}%`}
          </span>
        </div>

        <div className="relative h-3 w-full overflow-hidden rounded-full bg-black/25">
          {/* 10% level tick dividers */}
          {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((pct) => (
            <div
              key={pct}
              className="pointer-events-none absolute inset-y-0 w-px bg-white/20"
              style={{ left: `${pct}%` }}
              aria-hidden="true"
            />
          ))}
          {/* Ideal crop window highlight */}
          <div
            className="absolute inset-y-0 rounded-full bg-emerald-400/35 border-x border-emerald-300/60"
            style={{
              left: `${thresholds.suitableMin}%`,
              width: `${thresholds.suitableMax - thresholds.suitableMin}%`,
            }}
          />
          {/* Current marker */}
          {!isAirExposed && (
            <div
              className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md transition-all duration-300"
              style={{
                left: `${markerLeft}%`,
                backgroundColor: tone.fill,
              }}
            />
          )}
        </div>
        <div className="mt-1.5 flex justify-between text-[9.5px] sm:text-[11px] tabular-nums text-[var(--mk-text-soft)]">
          {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((pct) => (
            <span key={pct}>{pct}%</span>
          ))}
        </div>
      </div>
    </article>
  );
}
