import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { previousEditions, type PreviousEdition } from '../data/editions';
import { SafeEditorialImage } from './SafeEditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface EditionsSectionProps {
  items?: PreviousEdition[];
}

export function EditionsSection({ items = previousEditions }: EditionsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeEdition, setActiveEdition] = useState<PreviousEdition | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.edition-panel',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!activeEdition) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEdition(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeEdition]);

  return (
    <section
      id="previous-editions"
      ref={sectionRef}
      className="border-t border-[#173C5D]/12 bg-[#DCE7F1]/35 py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#173C5D]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#416A8D]">
              07 · Previous Editions
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2.25rem,4.4vw,3.85rem)] font-medium leading-[1.04] tracking-[-0.015em] text-[#092A49]">
              FOUR EDITIONS. COUNTLESS STORIES.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#092A49]/75">
            Tracing Channeliam’s She Power journey from a national virtual hackathon in 2020 to
            landmark regional summits in Kochi.
          </p>
        </div>

        {/* Four Data-Driven Editorial Edition Showcases */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {items.map((edition, idx) => (
            <article
              key={edition.id}
              className="edition-panel group flex flex-col justify-between border border-[#173C5D]/15 bg-white transition-all duration-300 hover:border-[#092A49]"
            >
              <div>
                {edition.image ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#092A49]">
                    <SafeEditorialImage
                      src={edition.image}
                      alt={edition.imageAlt || edition.title}
                      loading="lazy"
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                      fallbackTitle={edition.title}
                      fallbackSubtitle={edition.location}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092A49]/65 via-transparent to-transparent"
                    />
                  </div>
                ) : (
                  <div
                    className={`relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden p-7 sm:p-9 ${
                      idx === 0
                        ? 'bg-[#092A49] text-white'
                        : idx === 1
                          ? 'bg-[#173C5D] text-white'
                          : 'bg-[#416A8D] text-white'
                    }`}
                  >
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
                      viewBox="0 0 640 360"
                      fill="none"
                    >
                      <line x1="0" y1="180" x2="640" y2="180" stroke="white" strokeWidth="0.75" />
                      <line x1="320" y1="0" x2="320" y2="360" stroke="white" strokeWidth="0.75" />
                      <circle cx="520" cy="110" r="70" stroke="white" strokeWidth="0.75" />
                    </svg>
                    <span className="relative z-10 font-mono text-xs uppercase tracking-[0.2em] text-[#DCE7F1]">
                      {edition.editionNumber} · Archive Plate
                    </span>
                    <p className="relative z-10 max-w-md font-serif text-2xl italic text-white sm:text-3xl">
                      “{edition.theme}”
                    </p>
                  </div>
                )}

                <div className="p-7 sm:p-9">
                  <div className="flex items-center justify-between border-b border-[#173C5D]/12 pb-4">
                    <span className="font-mono text-xs font-medium tracking-[0.18em] uppercase text-[#416A8D]">
                      {edition.editionNumber}
                    </span>
                    <span className="font-serif text-3xl font-medium text-[#092A49] tabular-nums">
                      {edition.year}
                    </span>
                  </div>

                  <p className="mt-5 text-xs font-medium tracking-[0.12em] uppercase text-[#416A8D]">
                    {edition.location}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-[#092A49] transition-colors group-hover:text-[#173C5D]">
                    {edition.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#092A49]/75 sm:text-base">
                    {edition.shortDescription}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#173C5D]/12 px-7 py-5 sm:px-9">
                <span className="truncate pr-4 text-xs text-[#416A8D]">
                  {edition.partners.slice(0, 2).join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveEdition(edition)}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 text-xs font-semibold tracking-[0.14em] uppercase text-[#092A49] transition-colors hover:text-[#416A8D]"
                >
                  <span>Explore Edition</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Edition Archive Modal */}
      <AnimatePresence>
        {activeEdition && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveEdition(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#092A49]/65 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edition-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#173C5D]/15 bg-white p-7 text-[#092A49] shadow-2xl sm:p-10"
            >
              <button
                type="button"
                onClick={() => setActiveEdition(null)}
                aria-label="Close edition dossier"
                className="absolute right-6 top-6 flex h-10 w-10 cursor-pointer items-center justify-center border border-[#173C5D]/20 text-[#092A49] transition-colors hover:bg-[#092A49] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#416A8D]">
                {activeEdition.editionNumber} · {activeEdition.year}
              </p>

              <h3
                id="edition-modal-title"
                className="mt-3 pr-12 font-serif text-3xl font-medium text-[#092A49] sm:text-4xl"
              >
                {activeEdition.title}
              </h3>

              <p className="mt-1 text-xs font-medium tracking-[0.12em] uppercase text-[#416A8D]">
                {activeEdition.location}
              </p>

              <p className="mt-6 text-base leading-relaxed text-[#092A49]/80">
                {activeEdition.extendedStory}
              </p>

              <div className="mt-8 border-t border-[#173C5D]/12 pt-6">
                <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#092A49]">
                  Key Highlights
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#092A49]/80">
                  {activeEdition.keyHighlights.map((highlight, idx) => (
                    <li key={highlight} className="flex gap-3">
                      <span className="font-mono text-xs text-[#416A8D]">0{idx + 1}</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 grid gap-6 border-t border-[#173C5D]/12 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#092A49]">
                    Featured Voices
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#092A49]/75">
                    {activeEdition.featuredSpeakers.join(' · ')}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#092A49]">
                    Ecosystem Partners
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#092A49]/75">
                    {activeEdition.partners.join(' · ')}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
