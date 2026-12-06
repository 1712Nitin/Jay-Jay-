import type { LanguageCode, ResolvedLightState } from '../../types/telemetry';
import type { TranslationPack } from '../../i18n/translations';

interface LightIntensityTileProps {
  lightState: ResolvedLightState;
  language: LanguageCode;
  t: TranslationPack;
}

export function LightIntensityTile({
  lightState,
  language,
  t,
}: LightIntensityTileProps) {
  const locale = language === 'hi' ? 'hi-IN' : 'en-IN';
  const formatTime = (iso: string | null) => {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
  };

  const headline = (() => {
    switch (lightState.intensityBand) {
      case 'bright_sunlight':
        return t.tiles.lightBrightSun;
      case 'moderate_daylight':
        return t.tiles.lightModerateDay;
      case 'low_light':
        return t.tiles.lightLowLight;
      case 'dark':
        return t.tiles.lightDarkNight;
      case 'estimated_day':
        return lightState.phase === 'twilight'
          ? t.tiles.twilightLabel
          : t.tiles.daylightLabel;
      case 'estimated_night':
        return t.tiles.nighttimeLabel;
    }
  })();

  const isNight = lightState.phase === 'nighttime';
  const isTwilight = lightState.phase === 'twilight';

  // Compute approximate sun arc progress between sunrise and sunset
  let arcProgress = isNight ? 0 : 0.5;
  if (lightState.sunriseIso && lightState.sunsetIso) {
    const sr = Date.parse(lightState.sunriseIso);
    const ss = Date.parse(lightState.sunsetIso);
    const now = Date.now();
    if (Number.isFinite(sr) && Number.isFinite(ss) && ss > sr) {
      arcProgress = Math.min(1, Math.max(0, (now - sr) / (ss - sr)));
    }
  }
  const angle = Math.PI * (1 - arcProgress);
  const sunX = 70 + Math.cos(angle) * 46;
  const sunY = 66 - Math.sin(angle) * 44;

  return (
    <article className="mk-glass rounded-3xl p-5 flex flex-col justify-between transition-all duration-200">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
          {t.tiles.lightTitle}
        </h2>
        <span className="text-xs font-medium text-[var(--mk-text-soft)]">
          {lightState.mode === 'measured_bh1750'
            ? t.tiles.lightMeasuredLabel
            : t.tiles.lightSunScheduleLabel}
        </span>
      </div>

      <div className="my-4 flex items-center gap-4">
        {/* Sun Horizon Arc or Night Moon SVG */}
        <svg
          viewBox="0 0 140 86"
          className="h-20 w-28 shrink-0"
          role="img"
          aria-label={t.tiles.lightTitle}
        >
          {/* Horizon Line */}
          <line
            x1="12"
            y1="66"
            x2="128"
            y2="66"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Day Arc */}
          <path
            d="M 24 66 A 46 44 0 0 1 116 66"
            fill="none"
            stroke={isNight ? 'rgba(148,163,184,0.3)' : 'rgba(253,224,71,0.45)'}
            strokeWidth="2"
            strokeDasharray="4 4"
          />

          {isNight ? (
            <g>
              <path
                d="M78 24 A13 13 0 1 0 92 38 A10 10 0 1 1 78 24 Z"
                fill="#e2e8f0"
              />
              <circle cx="48" cy="30" r="1.5" fill="#cbd5e1" />
              <circle cx="58" cy="20" r="1.2" fill="#cbd5e1" />
              <circle cx="100" cy="24" r="1.4" fill="#cbd5e1" />
            </g>
          ) : (
            <g>
              <circle
                cx={sunX}
                cy={sunY}
                r="14"
                fill={isTwilight ? '#fb923c' : '#fde047'}
                opacity="0.24"
              />
              <circle
                cx={sunX}
                cy={sunY}
                r="8.5"
                fill={isTwilight ? '#f97316' : '#facc15'}
              />
            </g>
          )}
        </svg>

        <div className="min-w-0">
          {lightState.mode === 'measured_bh1750' && lightState.lux !== null ? (
            <>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display tabular-nums text-3xl font-bold text-[var(--mk-text)]">
                  {Math.round(lightState.lux).toLocaleString()}
                </span>
                <span className="text-sm font-medium text-[var(--mk-text-muted)]">lx</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-[var(--mk-accent-text)]">
                {headline}
              </div>
            </>
          ) : (
            <>
              <div className="font-display text-2xl font-bold text-[var(--mk-text)] leading-tight">
                {headline}
              </div>
              <div className="mt-1 text-xs text-[var(--mk-text-muted)]">
                {t.tiles.lightSunScheduleLabel}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-[var(--mk-glass-divider)] pt-2.5 text-xs text-[var(--mk-text-muted)]">
        <span className="tabular-nums">
          🌅 {t.tiles.sunriseLabel}: <strong className="text-[var(--mk-text)]">{formatTime(lightState.sunriseIso)}</strong>
        </span>
        <span className="tabular-nums">
          🌇 {t.tiles.sunsetLabel}: <strong className="text-[var(--mk-text)]">{formatTime(lightState.sunsetIso)}</strong>
        </span>
      </div>
    </article>
  );
}
