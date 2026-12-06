import desktopForestUrl from '../assets/images/amazon_rainforest_backdrop_1796581815258.jpg';
import mobileForestUrl from '../assets/images/rainforest_canopy_mobile_1796581815199.jpg';

export function RainforestBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[var(--mk-page-bg)]"
      aria-hidden="true"
    >
      {/* Desktop / Landscape Canopy */}
      <img
        src={desktopForestUrl}
        alt=""
        className="hidden md:block h-full w-full object-cover object-center transition-opacity duration-500"
        style={{ opacity: 'var(--mk-backdrop-opacity)' }}
      />
      {/* Mobile / Portrait Canopy */}
      <img
        src={mobileForestUrl}
        alt=""
        className="block md:hidden h-full w-full object-cover object-center transition-opacity duration-500"
        style={{ opacity: 'var(--mk-backdrop-opacity)' }}
      />
      {/* Controlled Contrast Scrim */}
      <div
        className="absolute inset-0 transition-all duration-300"
        style={{ background: 'var(--mk-scrim)' }}
      />
    </div>
  );
}
