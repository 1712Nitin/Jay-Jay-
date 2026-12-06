import { LocateFixed, MapPin, Search, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { LocationInfo } from '../types/telemetry';
import type { TranslationPack } from '../i18n/translations';
import { searchLocations } from '../services/openMeteoService';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectLocation: (loc: LocationInfo) => void;
  onRequestGps: () => void;
  gpsStatus: 'idle' | 'locating' | 'denied';
  t: TranslationPack;
}

const PRESET_LOCATIONS: LocationInfo[] = [
  {
    name: 'Ludhiana, Punjab',
    admin1: 'Punjab',
    country: 'India',
    latitude: 30.901,
    longitude: 75.8573,
    source: 'search',
  },
  {
    name: 'Karnal, Haryana',
    admin1: 'Haryana',
    country: 'India',
    latitude: 29.6857,
    longitude: 76.9905,
    source: 'search',
  },
  {
    name: 'Anand, Gujarat',
    admin1: 'Gujarat',
    country: 'India',
    latitude: 22.5645,
    longitude: 72.9289,
    source: 'search',
  },
  {
    name: 'Varanasi, Uttar Pradesh',
    admin1: 'Uttar Pradesh',
    country: 'India',
    latitude: 25.3176,
    longitude: 82.9739,
    source: 'search',
  },
  {
    name: 'Pune, Maharashtra',
    admin1: 'Maharashtra',
    country: 'India',
    latitude: 18.5204,
    longitude: 73.8567,
    source: 'search',
  },
];

export function LocationModal({
  isOpen,
  onClose,
  onSelectLocation,
  onRequestGps,
  gpsStatus,
  t,
}: LocationModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<LocationInfo[]>([]);
  const [searching, setSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  if (!isOpen) return null;

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (query.trim().length < 2) return;
    setSearching(true);
    setHasSearched(true);
    const hits = await searchLocations(query);
    setResults(hits);
    setSearching(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={onClose}
    >
      <div
        className="mk-glass-solid w-full max-w-lg rounded-3xl p-6 text-[var(--mk-text)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--mk-glass-divider)] pb-4">
          <h2 id="location-modal-title" className="font-display text-lg font-semibold">
            {t.locationModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.locationModal.close}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--mk-text-muted)] hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <button
            type="button"
            onClick={() => onRequestGps()}
            disabled={gpsStatus === 'locating'}
            className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-accent-soft)] px-4 py-2.5 text-sm font-semibold text-[var(--mk-accent-text)] hover:opacity-90 transition-opacity"
          >
            <LocateFixed className="h-4 w-4" />
            <span>{t.locationModal.useGpsButton}</span>
          </button>

          {gpsStatus === 'denied' && (
            <p className="rounded-2xl border border-amber-400/35 bg-amber-500/20 px-3.5 py-2.5 text-xs leading-relaxed text-amber-100">
              {t.locationModal.gpsDeniedNote}
            </p>
          )}

          <form onSubmit={handleSearch} className="flex gap-2">
            <label htmlFor="location-search-input" className="sr-only">
              {t.locationModal.searchPlaceholder}
            </label>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--mk-text-muted)]" />
              <input
                id="location-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.locationModal.searchPlaceholder}
                className="min-h-[44px] w-full rounded-2xl border border-[var(--mk-glass-border)] bg-[var(--mk-input-bg)] pl-9 pr-3 text-sm text-[var(--mk-text)] placeholder:text-[var(--mk-text-soft)] focus:border-[var(--mk-accent)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={searching || query.trim().length < 2}
              className="min-h-[44px] rounded-2xl bg-[var(--mk-accent)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--mk-accent-strong)] disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {t.locationModal.searchButton}
            </button>
          </form>

          {searching && (
            <p className="text-sm text-[var(--mk-text-muted)]">{t.locationModal.searching}</p>
          )}

          {!searching && hasSearched && results.length === 0 && (
            <p className="text-sm text-[var(--mk-text-muted)]">{t.locationModal.noResults}</p>
          )}

          {results.length > 0 && (
            <ul className="max-h-56 divide-y divide-[var(--mk-glass-divider)] overflow-y-auto rounded-2xl border border-[var(--mk-glass-border)] bg-black/15">
              {results.map((loc, idx) => (
                <li key={`${loc.latitude}-${loc.longitude}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectLocation(loc);
                      onClose();
                    }}
                    className="flex w-full min-h-[44px] items-center justify-between gap-3 px-3.5 py-2.5 text-left hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MapPin className="h-4 w-4 text-[var(--mk-accent-text)] shrink-0" />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium text-[var(--mk-text)]">
                          {loc.name}
                        </div>
                        <div className="truncate text-xs text-[var(--mk-text-muted)]">
                          {[loc.admin1, loc.country].filter(Boolean).join(', ')}
                        </div>
                      </div>
                    </div>
                    <span className="tabular-nums text-xs text-[var(--mk-text-soft)] shrink-0">
                      {loc.latitude.toFixed(2)}, {loc.longitude.toFixed(2)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="pt-2">
            <div className="mb-2 text-xs font-medium text-[var(--mk-text-muted)]">
              {t.locationModal.quickPresets}
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESET_LOCATIONS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => {
                    onSelectLocation(preset);
                    onClose();
                  }}
                  className="min-h-[36px] rounded-xl border border-[var(--mk-glass-border)] bg-[var(--mk-glass-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--mk-text)] hover:bg-[var(--mk-glass-hover)] transition-colors"
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
