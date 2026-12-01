import { useState } from 'react';
import { ArrowRight, Droplets, Play, Waves } from 'lucide-react';
import { HERO_HOTSPOTS, SPA_IMAGES } from '../data/spaData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onReserveClick: () => void;
  onOpenTour: () => void;
}

export function HeroSection({ onReserveClick, onOpenTour }: HeroSectionProps) {
  const [activeHotspotId, setActiveHotspotId] = useState<string>(HERO_HOTSPOTS[0].id);

  const activeHotspot =
    HERO_HOTSPOTS.find((spot) => spot.id === activeHotspotId) ?? HERO_HOTSPOTS[0];

  return (
    <section
      id="top"
      aria-label="Maren Thermal House Sanctuary"
      className="relative overflow-hidden bg-gradient-to-b from-[#CCE0E6] via-[#E6F0F2] to-[#F4F7F7]"
    >
      {/* Desktop Full-Viewport Interactive Stage matching reference geometry */}
      <div className="relative w-full min-h-[760px] lg:h-[900px] lg:max-h-[940px] flex flex-col justify-between pt-[64px]">
        {/* Full-bleed floating island scene on desktop */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none select-none">
          <SafeImage
            src={SPA_IMAGES.floatingIsland}
            alt="Floating circular moss and volcanic basalt thermal soaking pool sanctuary suspended in pale sunlit mist framed by fresh green leaves"
            fallbackTitle="Maren Floating Sanctuary"
            loading="eager"
            className="w-full h-full object-cover object-[50%_58%]"
          />
          {/* Subtle top & bottom mist feathering so headline stays effortless to read and bottom merges cleanly */}
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#CCE0E6]/70 via-[#DCEAEF]/28 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F4F7F7] via-[#F4F7F7]/55 to-transparent" />
        </div>

        {/* Giant Two-Line Stacked Editorial Display Headline */}
        <div className="relative z-10 text-center px-6 pt-2 lg:pt-0 pointer-events-none">
          <h1 className="font-display font-bold tracking-[-0.045em] leading-[0.94] text-[clamp(2.7rem,5.2vw,4.75rem)] select-none">
            <span className="block text-[#27302E]">Breathe deeper</span>
            <span className="block text-[#7D8C8F]/90 mt-0.5">Rest slower</span>
          </h1>
        </div>

        {/* Desktop Interactive Hotspots Overlay aligned to 16:9 island stage */}
        <div className="hidden lg:block absolute inset-0 z-20 pointer-events-none">
          <div className="relative w-full h-full max-w-[1600px] mx-auto">
            {HERO_HOTSPOTS.map((spot) => {
              const isActive = spot.id === activeHotspot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspotId(spot.id)}
                  aria-pressed={isActive}
                  aria-label={`Inspect ${spot.number} ${spot.title}: ${spot.metricValue}`}
                  style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                  className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full font-display text-[12px] font-bold tabular-nums inline-flex items-center justify-center transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#181F1D] text-white scale-110 ring-[6px] ring-white/85 shadow-[0_8px_24px_rgba(24,31,29,0.28)]'
                      : 'bg-white/95 text-[#181F1D] hover:scale-105 ring-[3px] ring-white/50 shadow-[0_6px_18px_rgba(24,31,29,0.16)]'
                  }`}
                >
                  {spot.number}
                </button>
              );
            })}

            {/* Subtle curved pointer SVG from island right rim to metric viewfinder */}
            <svg
              aria-hidden="true"
              viewBox="0 0 130 70"
              fill="none"
              className="absolute right-[17.5%] top-[39%] w-[108px] xl:w-[122px] h-auto text-[#7B8E90]/65 pointer-events-none"
            >
              <path
                d="M4 58 C 36 30, 78 16, 120 12"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
              <path
                d="M113 7 L122 12 L114 18"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Desktop Left & Right Symmetrical Floating Editorial Callouts */}
        <div className="hidden lg:flex relative z-20 flex-1 max-w-[1440px] w-full mx-auto px-6 xl:px-9 items-center justify-between pointer-events-none">
          {/* Left Callout Column */}
          <div className="w-[204px] xl:w-[220px] flex flex-col items-center text-center gap-14 pointer-events-auto mt-2">
            <div data-testid="hero-hotspot-callout" className="flex flex-col items-center">
              <div className="w-11 h-11 rounded-full bg-white shadow-[0_10px_28px_rgba(24,35,33,0.09)] inline-flex items-center justify-center mb-4 text-[#181F1D]">
                <Waves className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              </div>

              <p className="text-[13.5px] leading-[1.56] text-[#323E3C]">
                {activeHotspot.quote}
              </p>

              <p className="mt-3.5 text-[10px] font-bold tracking-[0.08em] text-[#181F1D] uppercase">
                {activeHotspot.attribution}
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-white/90 inline-flex items-center justify-center mb-2.5 text-[#3B4A48] shadow-xs">
                <Droplets className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div className="text-[10px] font-bold tracking-[0.09em] text-[#181F1D] uppercase mb-1.5">
                PURE STILLNESS
              </div>
              <p className="text-[13px] leading-[1.52] text-[#43504E]">
                Warm basalt and quiet mineral water from your very first hour.
              </p>
            </div>
          </div>

          {/* Right Callout Column */}
          <div className="w-[204px] xl:w-[220px] mr-4 xl:mr-6 flex flex-col items-center text-center pointer-events-auto mt-2">
            {/* Viewfinder Frame around glistening basalt stone + live metric */}
            <div data-testid="hero-hotspot-metric" className="flex flex-col items-center">
              <div className="relative w-[82px] h-[82px] p-2 flex items-center justify-center mb-3">
                {/* Four corner viewfinder brackets matching reference */}
                <span aria-hidden="true" className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/95" />
                <span aria-hidden="true" className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white/95" />
                <span aria-hidden="true" className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white/95" />
                <span aria-hidden="true" className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/95" />
                <SafeImage
                  src={SPA_IMAGES.basaltStoneFocus}
                  alt="Smooth wet volcanic basalt stone"
                  fallbackTitle="Basalt"
                  className="w-full h-full object-contain mix-blend-multiply brightness-[1.12] contrast-[1.14]"
                />
              </div>

              <span className="text-[13px] font-medium text-[#4D5C5A]">
                {activeHotspot.metricLabel}
              </span>
              <span className="font-display text-[30px] font-extrabold tracking-[-0.03em] text-[#181F1D] tabular-nums leading-tight mt-0.5">
                {activeHotspot.metricValue}
              </span>
            </div>

            {/* Thin vertical divider line matching reference */}
            <div aria-hidden="true" className="w-px h-12 bg-[#8EA0A1]/45 my-5" />

            {/* Overlapping Green Play Button + Therapist Portrait + Tour trigger */}
            <div className="flex flex-col items-center">
              <div className="flex items-center justify-center mb-3.5">
                <button
                  type="button"
                  onClick={onOpenTour}
                  aria-label="Play sanctuary bathhouse tour"
                  className="relative z-10 w-12 h-12 rounded-full bg-[#77BC35] hover:bg-[#69A92C] text-white inline-flex items-center justify-center shadow-[0_10px_24px_rgba(119,188,53,0.38)] transition-transform duration-150 hover:scale-105 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                </button>
                <div className="-ml-3 w-12 h-12 rounded-full overflow-hidden ring-2 ring-white shadow-md bg-[#DCE5E6]">
                  <SafeImage
                    src={SPA_IMAGES.therapistPortrait}
                    alt="Clara Lindholm, Lead Therapist at Maren Thermal House"
                    fallbackTitle="Lead Therapist"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <p className="text-[13px] leading-[1.52] text-[#323E3C]">
                Room-by-room sanctuary walkthrough of our mineral pools, sauna, and suites.
              </p>

              <button
                type="button"
                onClick={onOpenTour}
                className="mt-3 text-[10.5px] font-extrabold tracking-[0.09em] text-[#181F1D] uppercase border-b-2 border-[#181F1D] pb-0.5 hover:text-[#DF593B] hover:border-[#DF593B] transition-colors cursor-pointer"
              >
                Watch Tour
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Responsive Island Stage & Callout Strip */}
        <div className="lg:hidden relative z-10 px-5 pt-4 pb-10">
          <div className="relative aspect-[16/10] w-full rounded-[20px] overflow-hidden shadow-[0_18px_40px_rgba(24,35,33,0.12)] bg-[#DCE9EC]">
            <SafeImage
              src={SPA_IMAGES.floatingIsland}
              alt="Floating circular moss and volcanic basalt thermal soaking pool sanctuary"
              fallbackTitle="Maren Floating Sanctuary"
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
            {HERO_HOTSPOTS.map((spot) => {
              const isActive = spot.id === activeHotspot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspotId(spot.id)}
                  aria-pressed={isActive}
                  aria-label={`Inspect ${spot.number} ${spot.title}`}
                  style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full text-[11px] font-bold tabular-nums inline-flex items-center justify-center transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#181F1D] text-white ring-4 ring-white/85 scale-110'
                      : 'bg-white/95 text-[#181F1D] shadow-md'
                  }`}
                >
                  {spot.number}
                </button>
              );
            })}
          </div>

          {/* Mobile Halo Primary CTA */}
          <div className="-mt-7 relative z-20 flex justify-center">
            <div className="p-2 rounded-full bg-[#24201A]/55 backdrop-blur-xs shadow-xl">
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#FFFFFF] text-[#181F1D] text-[15px] font-semibold shadow-sm hover:bg-[#FAFDFD] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Find Your Ritual</span>
                <ArrowRight className="w-4 h-4 text-[#DF593B]" strokeWidth={2.2} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mobile Active Hotspot Summary + Tour Card */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/90 backdrop-blur-xs border border-[#DAE3E4] rounded-[16px] p-5">
              <div className="flex items-baseline justify-between gap-3 mb-2">
                <span className="text-[12px] font-semibold text-[#586563]">
                  {activeHotspot.number} · {activeHotspot.title}
                </span>
                <span className="font-display text-[22px] font-extrabold text-[#181F1D] tabular-nums">
                  {activeHotspot.metricValue}
                </span>
              </div>
              <p className="text-[14px] leading-relaxed text-[#3B4745] mb-3">
                {activeHotspot.quote}
              </p>
              <p className="text-[10.5px] font-bold tracking-[0.08em] text-[#181F1D] uppercase">
                {activeHotspot.attribution}
              </p>
            </div>

            <div className="bg-white/90 backdrop-blur-xs border border-[#DAE3E4] rounded-[16px] p-5 flex items-center gap-4">
              <div className="flex items-center shrink-0">
                <button
                  type="button"
                  onClick={onOpenTour}
                  aria-label="Play sanctuary bathhouse tour"
                  className="relative z-10 w-11 h-11 rounded-full bg-[#77BC35] text-white inline-flex items-center justify-center shadow-md cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
                </button>
                <div className="-ml-2.5 w-11 h-11 rounded-full overflow-hidden ring-2 ring-white bg-[#DCE5E6]">
                  <SafeImage
                    src={SPA_IMAGES.therapistPortrait}
                    alt="Clara Lindholm, Lead Therapist"
                    fallbackTitle="Therapist"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div>
                <p className="text-[13.5px] leading-snug text-[#3B4745] mb-2">
                  Explore our mineral hall, hinoki sauna, and quiet lounge.
                </p>
                <button
                  type="button"
                  onClick={onOpenTour}
                  className="text-[11px] font-extrabold tracking-[0.09em] text-[#181F1D] uppercase border-b-2 border-[#181F1D] pb-0.5 cursor-pointer"
                >
                  Watch Tour
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Bottom-Center Floating Dark-Halo Primary CTA Button */}
        <div className="hidden lg:flex relative z-20 justify-center pb-12">
          <div className="p-2.5 rounded-full bg-[#24201A]/55 backdrop-blur-xs shadow-[0_18px_38px_rgba(24,22,18,0.28)]">
            <button
              type="button"
              onClick={onReserveClick}
              className="inline-flex items-center gap-3.5 px-9 py-4 rounded-full bg-[#FFFFFF] hover:bg-[#FAFDFD] text-[#181F1D] text-[16px] font-semibold tracking-[-0.01em] transition-transform duration-150 hover:scale-[1.01] cursor-pointer whitespace-nowrap"
            >
              <span>Find Your Ritual</span>
              <ArrowRight className="w-4 h-4 text-[#DF593B]" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Subtle Right-Edge Vertical Progress Rail matching reference */}
        <div
          aria-hidden="true"
          className="hidden xl:flex flex-col items-center gap-2 absolute right-5 top-1/2 -translate-y-1/2 z-20 pointer-events-none"
        >
          <span className="w-3.5 h-3.5 rounded-full bg-white/85 border border-[#77BC35]/60 flex items-center justify-center shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#77BC35]" />
          </span>
          <span className="w-px h-44 bg-[#9AA9AA]/45" />
        </div>
      </div>
    </section>
  );
}
