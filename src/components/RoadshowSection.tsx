import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { roadshowConfig, type RoadshowConfig } from '../data/roadshow';
import { SafeEditorialImage } from './SafeEditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface RoadshowSectionProps {
  config?: RoadshowConfig;
  onRegisterCity: (cityLabel: string) => void;
}

export function RoadshowSection({
  config = roadshowConfig,
  onRegisterCity,
}: RoadshowSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const routePathRef = useRef<SVGPathElement>(null);
  const [activeCityIndex, setActiveCityIndex] = useState(0);

  const activeCity = config.cities[activeCityIndex] ?? config.cities[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (routePathRef.current) {
        const totalLength = routePathRef.current.getTotalLength();
        gsap.set(routePathRef.current, {
          strokeDasharray: totalLength,
          strokeDashoffset: totalLength,
        });

        gsap.to(routePathRef.current, {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.roadshow-step-marker').forEach((marker, idx) => {
        ScrollTrigger.create({
          trigger: marker,
          start: 'top 55%',
          end: 'bottom 55%',
          onEnter: () => setActiveCityIndex(idx),
          onEnterBack: () => setActiveCityIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Route progress dash offset when switching cities manually
  const routeDashProgress = (activeCityIndex + 1) / config.cities.length;

  return (
    <section
      id="roadshow"
      ref={sectionRef}
      className="bg-[#092A49] py-20 text-white md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#8FAFCB]">
              04 · {config.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.25rem,4.5vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.015em] text-white">
              {config.headline}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="font-serif text-xl italic text-[#DCE7F1]">
              {config.supportingLine}
            </p>
          </div>
        </div>

        {/* Main Split: Interactive Kerala Route Map (Left) + Active City Showcase (Right) */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Stylized Architectural Kerala Coastal Map + City Selector */}
          <div className="lg:col-span-5">
            <div className="border border-white/15 bg-[#173C5D]/45 p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8FAFCB]">
                  Kerala Route Map · 2027
                </span>
                <span className="font-mono text-[11px] text-[#DCE7F1]">
                  0{activeCityIndex + 1} / 0{config.cities.length}
                </span>
              </div>

              <div className="relative mx-auto my-6 flex max-w-[320px] items-center justify-center">
                <svg
                  viewBox="0 0 340 460"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Map of Kerala showing Kozhikode, Thrissur, Thiruvananthapuram roadshow cities connecting to Kochi"
                >
                  {/* Architectural Grid Lines */}
                  <line x1="0" y1="115" x2="340" y2="115" stroke="#8FAFCB" strokeOpacity="0.12" />
                  <line x1="0" y1="230" x2="340" y2="230" stroke="#8FAFCB" strokeOpacity="0.12" />
                  <line x1="0" y1="345" x2="340" y2="345" stroke="#8FAFCB" strokeOpacity="0.12" />
                  <line x1="170" y1="0" x2="170" y2="460" stroke="#8FAFCB" strokeOpacity="0.12" />

                  {/* Stylized Architectural Outline of Kerala */}
                  <path
                    d="M84,26 L128,44 L142,82 L175,112 L196,154 L204,205 L224,248 L244,296 L272,348 L280,404 L256,434 L224,398 L206,356 L186,312 L166,262 L152,216 L132,168 L108,122 L88,76 Z"
                    fill="#092A49"
                    fillOpacity="0.65"
                    stroke="#8FAFCB"
                    strokeWidth="1.25"
                    strokeOpacity="0.55"
                  />

                  {/* Connecting Roadshow Path: Kozhikode -> Thrissur -> Thiruvananthapuram -> Kochi */}
                  <path
                    d="M118,112 Q148,150 168,192 T244,374 Q210,308 186,242"
                    fill="none"
                    stroke="#8FAFCB"
                    strokeOpacity="0.25"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <path
                    ref={routePathRef}
                    d="M118,112 Q148,150 168,192 T244,374 Q210,308 186,242"
                    fill="none"
                    stroke="#DCE7F1"
                    strokeWidth="2.2"
                    style={{
                      opacity: 0.5 + routeDashProgress * 0.5,
                    }}
                  />

                  {/* City Pins */}
                  {config.cities.map((city, idx) => {
                    const isActive = idx === activeCityIndex;
                    return (
                      <g
                        key={city.id}
                        className="cursor-pointer"
                        onClick={() => setActiveCityIndex(idx)}
                      >
                        {isActive && (
                          <circle
                            cx={city.coordinates.x}
                            cy={city.coordinates.y}
                            r="15"
                            fill="none"
                            stroke="#DCE7F1"
                            strokeWidth="1"
                            strokeOpacity="0.65"
                          />
                        )}
                        <circle
                          cx={city.coordinates.x}
                          cy={city.coordinates.y}
                          r={isActive ? '6.5' : '4.5'}
                          fill={isActive ? '#FFFFFF' : '#8FAFCB'}
                        />
                        <text
                          x={city.coordinates.x + 12}
                          y={city.coordinates.y + 4}
                          fill={isActive ? '#FFFFFF' : '#8FAFCB'}
                          fontSize="10"
                          fontFamily="IBM Plex Mono, monospace"
                          letterSpacing="0.08em"
                        >
                          {city.stepNumber} · {city.id.toUpperCase()}
                        </text>
                      </g>
                    );
                  })}

                  {/* Main Summit Destination Marker: Kochi */}
                  <g>
                    <rect
                      x={config.summitDestination.coordinates.x - 5}
                      y={config.summitDestination.coordinates.y - 5}
                      width="10"
                      height="10"
                      fill="#DCE7F1"
                      stroke="#092A49"
                      strokeWidth="1.5"
                    />
                    <text
                      x={config.summitDestination.coordinates.x + 12}
                      y={config.summitDestination.coordinates.y + 4}
                      fill="#DCE7F1"
                      fontSize="10"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      letterSpacing="0.1em"
                    >
                      KOCHI SUMMIT
                    </text>
                  </g>
                </svg>
              </div>

              {/* City Selector Buttons */}
              <div className="space-y-2 border-t border-white/10 pt-5">
                {config.cities.map((city, idx) => {
                  const isActive = idx === activeCityIndex;
                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => setActiveCityIndex(idx)}
                      className={`flex w-full cursor-pointer items-center justify-between border px-4 py-3.5 text-left transition-colors ${
                        isActive
                          ? 'border-white bg-white text-[#092A49]'
                          : 'border-white/15 bg-transparent text-white hover:border-[#8FAFCB]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs opacity-70">{city.stepNumber}</span>
                        <span className="text-xs font-semibold tracking-[0.12em] uppercase">
                          {city.name}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-[11px] ${
                          isActive ? 'text-[#416A8D]' : 'text-[#8FAFCB]'
                        }`}
                      >
                        {city.regionLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Destination Note */}
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#DCE7F1]">
                <span>{config.summitDestination.label}</span>
                <span className="font-semibold text-white">{config.summitDestination.name}</span>
              </div>
            </div>
          </div>

          {/* Right: Active City Showcase + Scroll Trigger Bands */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCity.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="border border-white/15 bg-[#173C5D]/35"
              >
                {/* City Visual */}
                {activeCity.image ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <SafeEditorialImage
                      src={activeCity.image}
                      alt={activeCity.imageAlt || activeCity.name}
                      loading="lazy"
                      className="h-full w-full"
                      fallbackTitle={activeCity.name}
                      fallbackSubtitle={activeCity.regionLabel}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092A49]/80 via-transparent to-transparent"
                    />
                  </div>
                ) : (
                  <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#173C5D] to-[#092A49] p-8 sm:p-10">
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
                      viewBox="0 0 800 450"
                      fill="none"
                    >
                      <circle cx="640" cy="140" r="110" stroke="#DCE7F1" strokeWidth="0.75" />
                      <line x1="0" y1="320" x2="800" y2="320" stroke="#DCE7F1" strokeWidth="0.75" />
                    </svg>
                    <span className="relative z-10 font-mono text-xs uppercase tracking-[0.2em] text-[#8FAFCB]">
                      Stop {activeCity.stepNumber} · {activeCity.regionLabel}
                    </span>
                    <div className="relative z-10">
                      <p className="font-serif text-3xl italic text-[#DCE7F1] sm:text-4xl">
                        “{activeCity.tagline}”
                      </p>
                    </div>
                  </div>
                )}

                {/* City Details */}
                <div className="p-7 sm:p-10">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.16em] uppercase text-[#8FAFCB]">
                    <span>Stop {activeCity.stepNumber}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeCity.regionLabel}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-3xl font-medium text-white sm:text-4xl">
                    {activeCity.name}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#DCE7F1]/90">
                    {activeCity.description}
                  </p>

                  {/* Configurable Schedule / Venue Status */}
                  <div className="mt-7 grid gap-4 border-y border-white/15 py-5 sm:grid-cols-3">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8FAFCB]">
                        Date
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {activeCity.dateStatus}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8FAFCB]">
                        Venue
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        {activeCity.venueStatus}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8FAFCB]">
                        Registration
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#DCE7F1]">
                        {activeCity.registrationStatus}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#8FAFCB]">
                      City Conversation Focus
                    </p>
                    <ul className="mt-3 space-y-2">
                      {activeCity.focusHighlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#DCE7F1]/85"
                        >
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8FAFCB]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onRegisterCity(`${activeCity.name} Roadshow`)}
                      className="group inline-flex cursor-pointer items-center gap-3 bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#092A49] transition-colors hover:bg-[#DCE7F1]"
                    >
                      <span>Register Interest for {activeCity.id}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Subtle Scroll-Step Markers for natural scroll progression */}
            <div className="mt-6 grid grid-cols-3 gap-4" aria-hidden="true">
              {config.cities.map((city, idx) => (
                <div
                  key={city.id}
                  className={`roadshow-step-marker h-1 transition-colors duration-300 ${
                    idx === activeCityIndex ? 'bg-white' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
