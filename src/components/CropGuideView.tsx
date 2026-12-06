import { BookOpen, ChevronDown, Sprout } from 'lucide-react';
import type { CropCatalogEntry, LanguageCode, MoistureStatusKey } from '../types/telemetry';
import { NEUTRAL_BASELINE_THRESHOLDS } from '../lib/cropCatalog';
import type { TranslationPack } from '../i18n/translations';

interface CropGuideViewProps {
  cropEntry: CropCatalogEntry | null;
  language: LanguageCode;
  onOpenCropModal: () => void;
  onOpenHelp: () => void;
  t: TranslationPack;
}

export function CropGuideView({
  cropEntry,
  language,
  onOpenCropModal,
  onOpenHelp,
  t,
}: CropGuideViewProps) {
  const th = cropEntry?.thresholds ?? NEUTRAL_BASELINE_THRESHOLDS;
  const rows: Array<{ status: MoistureStatusKey; range: string; toneClass: string }> = [
    { status: 'very_dry', range: `0% – ${th.veryDryMax - 1}%`, toneClass: 'text-red-300' },
    { status: 'dry', range: `${th.veryDryMax}% – ${th.dryMax}%`, toneClass: 'text-amber-300' },
    { status: 'suitable', range: `${th.suitableMin}% – ${th.suitableMax}%`, toneClass: 'text-[var(--mk-accent-text)]' },
    { status: 'wet', range: `${th.suitableMax + 1}% – ${th.wetMax}%`, toneClass: 'text-sky-300' },
    { status: 'very_wet', range: `${th.wetMax + 1}% – 100%`, toneClass: 'text-red-300' },
  ];

  const getMeaningText = (status: MoistureStatusKey) => {
    if (!cropEntry) {
      return t.recommendations.crop[status].replace('{crop}', t.tiles.soilAllCropsLabel);
    }
    if (cropEntry.id === 'tulsi') return t.recommendations.tulsi[status];
    if (cropEntry.id === 'wheat') return t.recommendations.wheat[status];
    return t.recommendations.crop[status].replace('{crop}', cropEntry.names[language]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--mk-text)]">
            {t.cropGuide.title}
          </h1>
          <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[var(--mk-text-muted)]">
            {t.cropGuide.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start">
          <button
            type="button"
            onClick={onOpenCropModal}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-2xl border border-emerald-300/35 bg-[var(--mk-accent-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--mk-text)] hover:brightness-110 transition-all"
          >
            {cropEntry ? (
              <span>{cropEntry.emoji}</span>
            ) : (
              <Sprout className="h-3.5 w-3.5 text-[var(--mk-accent-text)]" />
            )}
            <span>
              {cropEntry ? cropEntry.names[language] : t.contextBar.chooseCropBtn}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-[var(--mk-accent-text)]" />
          </button>

          <button
            type="button"
            onClick={onOpenHelp}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3.5 py-1.5 text-xs font-semibold text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)]"
          >
            <BookOpen className="h-3.5 w-3.5 text-[var(--mk-accent-text)]" />
            <span>{t.cropGuide.helpTitle}</span>
          </button>
        </div>
      </div>

      {/* Crop Thresholds Table */}
      <section className="mk-glass rounded-3xl p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--mk-glass-divider)] pb-4">
          <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
            {t.cropGuide.guideTableTitle}{' '}
            {cropEntry ? `${cropEntry.emoji} ${cropEntry.names[language]}` : t.tiles.soilAllCropsLabel}
          </h2>
          <span className="text-xs text-[var(--mk-text-muted)]">
            {cropEntry ? cropEntry.relativeNote[language] : t.tiles.soilSelectCropPrompt}
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--mk-glass-divider)] text-xs text-[var(--mk-text-soft)]">
                <th className="py-2.5 pr-4 font-semibold">{t.cropGuide.colStage}</th>
                <th className="py-2.5 px-4 font-semibold">{t.cropGuide.colRange}</th>
                <th className="py-2.5 pl-4 font-semibold">{t.cropGuide.colMeaning}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--mk-glass-divider)]">
              {rows.map((r) => (
                <tr key={r.status} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 pr-4 font-semibold text-[var(--mk-text)] whitespace-nowrap">
                    {t.moistureStatus[r.status]}
                  </td>
                  <td
                    className={`py-3 px-4 tabular-nums text-xs font-bold whitespace-nowrap ${r.toneClass}`}
                  >
                    {r.range}
                  </td>
                  <td className="py-3 pl-4 text-xs leading-relaxed text-[var(--mk-text-muted)]">
                    {getMeaningText(r.status)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Farmer-Friendly Moisture & Sunlight Explanation + Quick Guide */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="mk-glass rounded-3xl p-6 space-y-4">
          <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
            {t.cropGuide.fieldScienceTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--mk-text-muted)]">
            {t.cropGuide.fieldScienceP1}
          </p>
          <p className="text-sm leading-relaxed text-[var(--mk-text-muted)]">
            {t.cropGuide.fieldScienceP2}
          </p>
          <div className="border-t border-[var(--mk-glass-divider)] pt-4">
            <h3 className="font-display text-sm font-semibold text-[var(--mk-text)]">
              {t.cropGuide.sunlightScienceTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--mk-text-muted)]">
              {t.cropGuide.sunlightScienceBody}
            </p>
          </div>
        </section>

        <section className="mk-glass rounded-3xl p-6 space-y-3">
          <h2 className="font-display text-base font-semibold text-[var(--mk-text)]">
            {t.cropGuide.helpTitle}
          </h2>
          {[
            { title: t.cropGuide.helpStep1Title, body: t.cropGuide.helpStep1Body },
            { title: t.cropGuide.helpStep2Title, body: t.cropGuide.helpStep2Body },
            { title: t.cropGuide.helpStep3Title, body: t.cropGuide.helpStep3Body },
          ].map((step) => (
            <div key={step.title} className="mk-glass-subtle rounded-2xl p-4">
              <div className="text-sm font-semibold text-[var(--mk-accent-text)]">
                {step.title}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--mk-text-muted)]">
                {step.body}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
