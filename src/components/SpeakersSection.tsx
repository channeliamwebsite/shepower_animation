import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  speakerCategories,
  speakers,
  type Speaker,
  type SpeakerCategory,
} from '../data/speakers';
import { SafeEditorialImage } from './SafeEditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface SpeakersSectionProps {
  items?: Speaker[];
}

export function SpeakersSection({ items = speakers }: SpeakersSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<SpeakerCategory>('All');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);

  const filteredSpeakers = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((s) => s.category === activeCategory);
  }, [activeCategory, items]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.speakers-header-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: 'smooth' });
      setScrollProgress(0);
    }
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedSpeaker) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSpeaker(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedSpeaker]);

  const handleRailScroll = () => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(1);
      return;
    }
    setScrollProgress(el.scrollLeft / maxScroll);
  };

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.78, 640);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="speakers"
      ref={sectionRef}
      className="border-t border-[#173C5D]/12 bg-[#DCE7F1]/45 py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="speakers-header-reveal flex flex-col justify-between gap-8 border-b border-[#173C5D]/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#416A8D]">
              05 · Voices & Faculty ({items.length} Curated Profiles)
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.25rem,4.4vw,3.85rem)] font-medium leading-[1.04] tracking-[-0.015em] text-[#092A49]">
              VOICES THAT INSPIRE WHAT’S NEXT.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#092A49]/75 sm:text-base">
              Verified leaders, founders, policymakers, and specialists from She Power editions
              alongside forthcoming 2027 sector chairs.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              aria-label="Scroll speakers left"
              className="flex h-12 w-12 cursor-pointer items-center justify-center border border-[#173C5D]/20 bg-white text-[#092A49] transition-colors hover:border-[#092A49] hover:bg-[#092A49] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              aria-label="Scroll speakers right"
              className="flex h-12 w-12 cursor-pointer items-center justify-center border border-[#173C5D]/20 bg-white text-[#092A49] transition-colors hover:border-[#092A49] hover:bg-[#092A49] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter speakers by focus area"
          className="speakers-header-reveal mt-8 flex flex-wrap gap-2"
        >
          {speakerCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer whitespace-nowrap shrink-0 px-4 py-2 text-xs font-medium tracking-[0.06em] transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#092A49] text-white'
                    : 'border border-[#173C5D]/15 bg-white text-[#092A49]/80 hover:border-[#416A8D] hover:text-[#092A49]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Editorial Speaker Gallery */}
      <div
        ref={railRef}
        onScroll={handleRailScroll}
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-12"
      >
        {filteredSpeakers.map((speaker, idx) => (
          <article
            key={speaker.id}
            onClick={() => setSelectedSpeaker(speaker)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedSpeaker(speaker);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`View profile for ${speaker.name}`}
            className="group w-[290px] shrink-0 cursor-pointer snap-start border border-[#173C5D]/15 bg-white transition-all duration-300 hover:border-[#092A49] sm:w-[330px]"
          >
            {/* Portrait Frame */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#092A49]">
              {speaker.imageUrl ? (
                <SafeEditorialImage
                  src={speaker.imageUrl}
                  alt={speaker.imageAlt || speaker.name}
                  loading="lazy"
                  className="h-full w-full"
                  imgClassName="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  fallbackTitle={speaker.name}
                  fallbackSubtitle={speaker.organization}
                />
              ) : (
                <div
                  className={`relative flex h-full w-full flex-col justify-between p-7 transition-transform duration-700 ease-out group-hover:scale-[1.02] ${
                    speaker.verifiedRecord
                      ? idx % 2 === 0
                        ? 'bg-[#092A49] text-white'
                        : 'bg-[#173C5D] text-white'
                      : 'bg-[#DCE7F1] text-[#092A49]'
                  }`}
                >
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
                    viewBox="0 0 300 400"
                    fill="none"
                  >
                    <rect
                      x="24"
                      y="24"
                      width="252"
                      height="352"
                      stroke="currentColor"
                      strokeWidth="0.75"
                    />
                    <line x1="24" y1="300" x2="276" y2="300" stroke="currentColor" strokeWidth="0.75" />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] opacity-75">
                    <span>{speaker.verifiedRecord ? 'Verified Voice' : '2027 Slot'}</span>
                    <span>{String(idx + 1).padStart(2, '0')}</span>
                  </div>

                  <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
                    <span
                      className={`font-serif text-6xl font-normal tracking-wider ${
                        speaker.verifiedRecord ? 'text-[#DCE7F1]' : 'text-[#173C5D]'
                      }`}
                    >
                      {speaker.initials}
                    </span>
                    <span aria-hidden="true" className="mt-4 h-px w-10 bg-current opacity-35" />
                  </div>

                  <div className="relative z-10 text-[11px] tracking-[0.12em] uppercase opacity-75">
                    <span className="truncate block">{speaker.editionBadge}</span>
                  </div>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-[#092A49]/90 via-[#092A49]/50 to-transparent p-5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase text-white">
                  Read Profile →
                </span>
              </div>
            </div>

            {/* Editorial Metadata Block */}
            <div className="p-6">
              <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] uppercase text-[#416A8D]">
                <span className="truncate">{speaker.category}</span>
                <span aria-hidden="true" className="text-[#092A49]/30">
                  ·
                </span>
                <span className="truncate text-[#092A49]/60">{speaker.editionBadge}</span>
              </div>

              <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#092A49] transition-colors group-hover:text-[#173C5D]">
                {speaker.name}
              </h3>

              <p className="mt-1.5 text-sm font-medium text-[#092A49]/85">
                {speaker.designation}
              </p>
              <p className="mt-0.5 text-xs text-[#416A8D]">{speaker.organization}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Horizontal Progress Track */}
      <div className="mx-auto mt-6 max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-6">
          <div className="h-[2px] flex-1 overflow-hidden bg-[#173C5D]/15">
            <div
              className="h-full bg-[#092A49] transition-transform duration-150 ease-out"
              style={{
                width: '100%',
                transform: `scaleX(${Math.max(0.12, scrollProgress)})`,
                transformOrigin: 'left center',
              }}
            />
          </div>
          <span className="font-mono text-xs text-[#416A8D] tabular-nums">
            Showing {filteredSpeakers.length} of {items.length}
          </span>
        </div>
      </div>

      {/* Speaker Bio Modal */}
      <AnimatePresence>
        {selectedSpeaker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedSpeaker(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#092A49]/65 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="speaker-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl border border-[#173C5D]/15 bg-white p-7 text-[#092A49] shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setSelectedSpeaker(null)}
                aria-label="Close speaker profile"
                className="absolute right-6 top-6 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#173C5D]/20 text-[#092A49] transition-colors hover:bg-[#092A49] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#416A8D]">
                {selectedSpeaker.category} · {selectedSpeaker.editionBadge}
              </p>

              <h3
                id="speaker-modal-title"
                className="mt-4 pr-10 font-serif text-3xl font-medium text-[#092A49] sm:text-4xl"
              >
                {selectedSpeaker.name}
              </h3>

              <p className="mt-2 text-sm font-semibold text-[#092A49]">
                {selectedSpeaker.designation}
              </p>
              <p className="text-sm text-[#416A8D]">{selectedSpeaker.organization}</p>

              <div className="mt-6 border-t border-[#173C5D]/15 pt-6">
                <p className="text-base leading-relaxed text-[#092A49]/80">
                  {selectedSpeaker.bio}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
