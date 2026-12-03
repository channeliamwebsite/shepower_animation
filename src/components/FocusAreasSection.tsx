import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { focusAreas, type FocusArea } from '../data/focusAreas';
import { SafeEditorialImage } from './SafeEditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface FocusAreasSectionProps {
  items?: FocusArea[];
  onRegisterTrack: (trackTitle: string) => void;
}

export function FocusAreasSection({
  items = focusAreas,
  onRegisterTrack,
}: FocusAreasSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [drawerArea, setDrawerArea] = useState<FocusArea | null>(null);

  const activeArea = items[activeIndex] ?? items[0];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    // Desktop: synchronize chapter scroll bands with active editorial scene
    mm.add('(min-width: 1024px)', () => {
      const triggers = gsap.utils.toArray<HTMLElement>('.focus-scroll-marker');
      triggers.forEach((marker, idx) => {
        ScrollTrigger.create({
          trigger: marker,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    });

    // Mobile & General: subtle clip-path photo reveals on vertically stacked chapters
    mm.add('(max-width: 1023px)', () => {
      gsap.utils.toArray<HTMLElement>('.mobile-chapter-card').forEach((card) => {
        gsap.fromTo(
          card,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [items.length]);

  useEffect(() => {
    if (!drawerArea) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerArea(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [drawerArea]);

  const jumpToChapter = (index: number) => {
    setActiveIndex(index);
    const marker = document.getElementById(`focus-chapter-marker-${index}`);
    if (marker) {
      marker.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const renderChapterVisual = (area: FocusArea, keySuffix: string) => {
    if (area.image) {
      return (
        <motion.div
          key={`${area.id}-${keySuffix}`}
          initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.85 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative aspect-[4/3] w-full overflow-hidden bg-[#DCE7F1]"
        >
          <motion.div
            initial={{ scale: 1.07 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            <SafeEditorialImage
              src={area.image}
              alt={area.imageAlt || area.title}
              loading="lazy"
              className="h-full w-full"
              fallbackTitle={area.title}
              fallbackSubtitle={`Chapter ${area.number}`}
            />
          </motion.div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092A49]/45 via-transparent to-transparent"
          />
        </motion.div>
      );
    }

    // Bespoke Architectural Editorial Plate for chapters without a dedicated photograph
    const toneStyles =
      area.plateTone === 'deep'
        ? 'bg-[#092A49] text-white'
        : area.plateTone === 'steel'
          ? 'bg-[#173C5D] text-white'
          : 'bg-[#DCE7F1] text-[#092A49]';

    return (
      <motion.div
        key={`${area.id}-${keySuffix}`}
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className={`relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden p-8 sm:p-12 ${toneStyles}`}
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
          viewBox="0 0 600 450"
          fill="none"
        >
          <line x1="0" y1="150" x2="600" y2="150" stroke="currentColor" strokeWidth="0.75" />
          <line x1="0" y1="300" x2="600" y2="300" stroke="currentColor" strokeWidth="0.75" />
          <line x1="300" y1="0" x2="300" y2="450" stroke="currentColor" strokeWidth="0.75" />
          <circle cx="450" cy="140" r="88" stroke="currentColor" strokeWidth="0.75" />
          <rect x="60" y="60" width="480" height="330" stroke="currentColor" strokeWidth="0.75" />
        </svg>

        <div className="relative z-10 flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] opacity-75">
          <span>Chapter {area.number}</span>
          <span>{area.subtitle}</span>
        </div>

        <div className="relative z-10 my-auto max-w-lg">
          <p className="font-serif text-3xl italic leading-snug sm:text-4xl">
            “{area.editorialQuote}”
          </p>
        </div>

        <div className="relative z-10 flex items-end justify-between border-t border-current/20 pt-5">
          <span className="font-serif text-6xl font-normal leading-none opacity-90 sm:text-7xl">
            {area.number}
          </span>
          <span className="text-xs font-semibold tracking-[0.16em] uppercase opacity-75">
            She Power 2027 Track
          </span>
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="focus-areas"
      ref={sectionRef}
      className="bg-white py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="mb-12 grid gap-6 border-b border-[#173C5D]/15 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#416A8D]">
              03 · Focus Areas — Editorial Chapters
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.2rem,4.4vw,3.8rem)] font-medium leading-[1.04] tracking-[-0.015em] text-[#092A49]">
              EVERY WOMAN. EVERY AMBITION. EVERY POSSIBILITY.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="text-sm leading-relaxed text-[#092A49]/72">
              Eight distinct chapters spanning leadership, technology, public policy, culinary
              craft, literature, and financial autonomy.
            </p>
          </div>
        </div>

        {/* DESKTOP CINEMATIC CHAPTER STORYTELLING (lg+) */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Left Sticky Stage */}
          <div className="lg:col-span-11">
            <div className="sticky top-24 grid grid-cols-12 items-center gap-10 border border-[#173C5D]/12 bg-[#DCE7F1]/25 p-8 xl:p-12">
              {/* Chapter Number & Navigation Rail */}
              <div className="col-span-12 flex items-center justify-between border-b border-[#173C5D]/12 pb-5">
                <div className="flex flex-wrap items-center gap-2">
                  {items.map((item, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => jumpToChapter(idx)}
                        className={`cursor-pointer px-3 py-1.5 font-mono text-xs transition-colors ${
                          isActive
                            ? 'bg-[#092A49] text-white'
                            : 'bg-white text-[#416A8D] hover:bg-[#DCE7F1] hover:text-[#092A49]'
                        }`}
                      >
                        {item.number}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => jumpToChapter(Math.max(0, activeIndex - 1))}
                    disabled={activeIndex === 0}
                    aria-label="Previous focus chapter"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#173C5D]/20 bg-white text-[#092A49] transition-colors hover:bg-[#092A49] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => jumpToChapter(Math.min(items.length - 1, activeIndex + 1))}
                    disabled={activeIndex === items.length - 1}
                    aria-label="Next focus chapter"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#173C5D]/20 bg-white text-[#092A49] transition-colors hover:bg-[#092A49] hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Active Chapter Narrative (Left 5 Cols) */}
              <div className="col-span-5 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeArea.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-5xl font-normal text-[#416A8D]">
                        {activeArea.number}
                      </span>
                      <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#416A8D]">
                        {activeArea.subtitle}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-4xl font-medium leading-[1.08] text-[#092A49]">
                      {activeArea.title}
                    </h3>

                    <p className="mt-5 text-base leading-relaxed text-[#092A49]/80">
                      {activeArea.description}
                    </p>

                    <ul className="mt-6 space-y-2.5 border-t border-[#173C5D]/12 pt-5">
                      {activeArea.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-sm text-[#092A49]/75"
                        >
                          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#416A8D]" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setDrawerArea(activeArea)}
                        className="inline-flex cursor-pointer items-center gap-2 bg-[#092A49] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#173C5D]"
                      >
                        <span>Explore Chapter</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onRegisterTrack(activeArea.title)}
                        className="cursor-pointer border-b border-[#092A49]/35 pb-1 text-xs font-semibold tracking-[0.12em] uppercase text-[#092A49] transition-colors hover:border-[#092A49]"
                      >
                        Register for Track
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Active Chapter Masked Image Stage (Right 7 Cols) */}
              <div className="col-span-7">
                <AnimatePresence mode="wait">
                  {renderChapterVisual(activeArea, 'desktop')}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Scroll Driver Column (Invisible gentle vertical pacing markers) */}
          <div className="col-span-1 flex flex-col justify-between py-10" aria-hidden="true">
            {items.map((item, idx) => (
              <div
                key={item.id}
                id={`focus-chapter-marker-${idx}`}
                className="focus-scroll-marker flex h-[28vh] items-center justify-center"
              >
                <div
                  className={`h-8 w-[2px] transition-colors duration-300 ${
                    idx === activeIndex ? 'bg-[#092A49]' : 'bg-[#DCE7F1]'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE VERTICALLY STACKED EDITORIAL CHAPTERS (< lg) */}
        <div className="space-y-12 lg:hidden">
          {items.map((area) => (
            <article
              key={area.id}
              className="mobile-chapter-card border border-[#173C5D]/15 bg-[#DCE7F1]/20 p-5 sm:p-8"
            >
              <div className="flex items-baseline justify-between border-b border-[#173C5D]/12 pb-4">
                <span className="font-serif text-4xl font-normal text-[#416A8D]">
                  {area.number}
                </span>
                <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#416A8D]">
                  {area.subtitle}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-3xl font-medium text-[#092A49]">
                {area.title}
              </h3>

              <div className="mt-5">{renderChapterVisual(area, 'mobile')}</div>

              <p className="mt-5 text-sm leading-relaxed text-[#092A49]/80 sm:text-base">
                {area.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setDrawerArea(area)}
                  className="inline-flex cursor-pointer items-center gap-2 bg-[#092A49] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white"
                >
                  <span>Explore Chapter</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onRegisterTrack(area.title)}
                  className="cursor-pointer border-b border-[#092A49]/35 pb-1 text-xs font-semibold tracking-[0.12em] uppercase text-[#092A49]"
                >
                  Register Track
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Chapter Details Drawer */}
      <AnimatePresence>
        {drawerArea && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-end bg-[#092A49]/55 backdrop-blur-xs"
            onClick={() => setDrawerArea(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="focus-drawer-title"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto bg-white p-7 text-[#092A49] shadow-2xl sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#173C5D]/15 pb-5">
                  <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#416A8D]">
                    Chapter {drawerArea.number}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerArea(null)}
                    aria-label="Close chapter details"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#173C5D]/20 text-[#092A49] transition-colors hover:bg-[#092A49] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3
                  id="focus-drawer-title"
                  className="mt-7 font-serif text-3xl font-medium leading-tight text-[#092A49] sm:text-4xl"
                >
                  {drawerArea.title}
                </h3>
                <p className="mt-2 text-xs font-medium tracking-[0.14em] uppercase text-[#416A8D]">
                  {drawerArea.subtitle}
                </p>

                <p className="mt-6 text-base leading-relaxed text-[#092A49]/80">
                  {drawerArea.description}
                </p>

                <div className="mt-8 border-t border-[#173C5D]/12 pt-7">
                  <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#092A49]">
                    Key Summit Outcomes
                  </h4>
                  <ul className="mt-4 space-y-4">
                    {drawerArea.outcomes.map((outcome, i) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-4 border-b border-[#173C5D]/8 pb-4 text-sm leading-relaxed text-[#092A49]/80"
                      >
                        <span className="font-mono text-xs text-[#416A8D]">0{i + 1}</span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 border-t border-[#173C5D]/12 pt-6">
                <button
                  type="button"
                  onClick={() => {
                    const title = drawerArea.title;
                    setDrawerArea(null);
                    onRegisterTrack(title);
                  }}
                  className="w-full cursor-pointer bg-[#092A49] px-6 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:bg-[#173C5D]"
                >
                  Register Interest for This Chapter
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
