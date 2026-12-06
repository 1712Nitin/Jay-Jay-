import { Check, Search, Sprout, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { CropCategory, CropType, LanguageCode } from '../types/telemetry';
import { getCropById, searchCropCatalog } from '../lib/cropCatalog';
import type { TranslationPack } from '../i18n/translations';

interface CropSelectorModalProps {
  isOpen: boolean;
  selectedCrop: CropType | null;
  language: LanguageCode;
  onClose: () => void;
  onConfirmCrop: (cropId: CropType) => void;
  t: TranslationPack;
}

export function CropSelectorModal({
  isOpen,
  selectedCrop,
  language,
  onClose,
  onConfirmCrop,
  t,
}: CropSelectorModalProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CropCategory | 'all'>('all');
  const [draftId, setDraftId] = useState<string | null>(selectedCrop);

  useEffect(() => {
    if (isOpen) {
      setDraftId(selectedCrop);
      setQuery('');
      setCategory('all');
    }
  }, [isOpen, selectedCrop]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const filteredCrops = useMemo(
    () => searchCropCatalog(query, category),
    [query, category],
  );

  const draftEntry = useMemo(() => getCropById(draftId), [draftId]);

  if (!isOpen) return null;

  const categories: Array<{ id: CropCategory | 'all'; label: string }> = [
    { id: 'all', label: t.cropModal.allCategories },
    { id: 'grain', label: t.cropModal.grainsCategory },
    { id: 'vegetable', label: t.cropModal.vegetablesCategory },
    { id: 'plant', label: t.cropModal.plantsCategory },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="crop-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="mk-glass-solid flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl text-[var(--mk-text)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--mk-glass-divider)] px-5 py-4 sm:px-6">
          <div>
            <h2 id="crop-modal-title" className="font-display text-lg font-bold sm:text-xl">
              {t.cropModal.title}
            </h2>
            <p className="mt-0.5 text-xs leading-relaxed text-[var(--mk-text-muted)]">
              {t.cropModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cropModal.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--mk-text-muted)] hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search + Category Tabs */}
        <div className="space-y-3 border-b border-[var(--mk-glass-divider)] px-5 py-3.5 sm:px-6">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--mk-text-muted)]" />
            <label htmlFor="mk-crop-search" className="sr-only">
              {t.cropModal.searchPlaceholder}
            </label>
            <input
              id="mk-crop-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.cropModal.searchPlaceholder}
              autoFocus
              className="min-h-[44px] w-full rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-input-bg)] pl-10 pr-4 text-sm text-[var(--mk-text)] placeholder:text-[var(--mk-text-soft)] focus:border-[var(--mk-accent)] focus:outline-none"
            />
          </div>

          <div
            role="tablist"
            aria-label="Crop category filter"
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat.id)}
                  className={`min-h-[34px] rounded-xl border px-3 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[var(--mk-accent)] bg-[var(--mk-accent)] text-white shadow-sm'
                      : 'border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] text-[var(--mk-text-muted)] hover:text-[var(--mk-text)]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Crop Grid */}
        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
          {filteredCrops.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center text-sm text-[var(--mk-text-muted)]">
              <Sprout className="mb-2 h-8 w-8 text-[var(--mk-accent-text)] opacity-75" />
              <p>{t.cropModal.emptySearch}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCrops.map((entry) => {
                const isSelected = draftId === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setDraftId(entry.id)}
                    aria-pressed={isSelected}
                    className={`flex items-start gap-3 rounded-2xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[var(--mk-accent)] bg-[var(--mk-accent-soft)] ring-2 ring-[var(--mk-accent)] shadow-md'
                        : 'border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] hover:bg-[var(--mk-glass-hover)]'
                    }`}
                  >
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black/20 text-xl"
                      aria-hidden="true"
                    >
                      {entry.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="truncate text-sm font-semibold text-[var(--mk-text)]">
                          {entry.names[language]}
                        </span>
                        {isSelected && (
                          <Check className="h-4 w-4 shrink-0 text-[var(--mk-accent-text)]" />
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--mk-text-muted)]">
                        {entry.subtitles[language]}
                      </p>
                      <div className="mt-1.5 inline-flex items-center rounded-lg bg-black/20 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--mk-accent-text)]">
                        {entry.thresholds.suitableMin}%–{entry.thresholds.suitableMax}%
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Relative Moisture Assumption Preview & Confirm Footer */}
        <div className="border-t border-[var(--mk-glass-divider)] bg-black/20 px-5 py-4 sm:px-6">
          {draftEntry ? (
            <div className="space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-2xl" aria-hidden="true">
                    {draftEntry.emoji}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-[var(--mk-text)]">
                        {draftEntry.names[language]}
                      </span>
                      <span className="text-[11px] text-[var(--mk-text-soft)]">
                        ({draftEntry.thresholds.scientificName} · {t.cropModal.rootDepthLabel}:{' '}
                        {draftEntry.thresholds.rootDepthCm})
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--mk-accent-text)]">
                      {draftEntry.relativeNote[language]}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap gap-1.5 text-[11px] text-[var(--mk-text-soft)]">
                  <span className="rounded-lg border border-[var(--mk-glass-border)] bg-black/20 px-2 py-0.5 tabular-nums">
                    {t.cropModal.wheatBaselineTag}
                  </span>
                  <span className="rounded-lg border border-[var(--mk-glass-border)] bg-black/20 px-2 py-0.5 tabular-nums">
                    {t.cropModal.tulsiBaselineTag}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="grid grid-cols-3 gap-2 flex-1 text-center">
                  <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 px-2.5 py-1.5">
                    <div className="text-[10px] font-medium text-[var(--mk-text-muted)]">
                      {t.cropModal.dryBelowLabel}
                    </div>
                    <div className="text-xs font-bold tabular-nums text-amber-300">
                      &le; {draftEntry.thresholds.dryMax}%
                    </div>
                  </div>
                  <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1.5">
                    <div className="text-[10px] font-medium text-[var(--mk-accent-text)]">
                      {t.cropModal.goodMoistureLabel}
                    </div>
                    <div className="text-xs font-bold tabular-nums text-white">
                      {draftEntry.thresholds.suitableMin}% – {draftEntry.thresholds.suitableMax}%
                    </div>
                  </div>
                  <div className="rounded-xl border border-sky-400/25 bg-sky-500/10 px-2.5 py-1.5">
                    <div className="text-[10px] font-medium text-[var(--mk-text-muted)]">
                      {t.cropModal.wetAboveLabel}
                    </div>
                    <div className="text-xs font-bold tabular-nums text-sky-300">
                      &gt; {draftEntry.thresholds.suitableMax}%
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onConfirmCrop(draftEntry.id);
                    onClose();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[var(--mk-accent)] px-6 py-2.5 text-sm font-bold text-white shadow-lg hover:bg-[var(--mk-accent-strong)] transition-colors whitespace-nowrap"
                >
                  <Check className="h-4 w-4" />
                  <span>{t.cropModal.confirmButton}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--mk-text-muted)]">{t.cropModal.promptPickOne}</p>
              <button
                type="button"
                disabled
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl bg-[var(--mk-accent)] px-6 py-2.5 text-sm font-bold text-white opacity-45 cursor-not-allowed whitespace-nowrap"
              >
                <Check className="h-4 w-4" />
                <span>{t.cropModal.confirmButton}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
