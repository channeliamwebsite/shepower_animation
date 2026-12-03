import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { agendaItems, agendaTracks, type AgendaItem, type AgendaTrack } from '../data/agenda';

gsap.registerPlugin(ScrollTrigger);

interface AgendaSectionProps {
  items?: AgendaItem[];
}

export function AgendaSection({ items = agendaItems }: AgendaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);
  const [selectedTrack, setSelectedTrack] = useState<AgendaTrack>('All');
  const [expandedId, setExpandedId] = useState<string | null>(items[0]?.id ?? null);

  const filteredItems = useMemo(() => {
    if (selectedTrack === 'All') return items;
    return items.filter((item) => item.track === selectedTrack);
  }, [items, selectedTrack]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.agenda-row-reveal',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      if (timelineLineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.agenda-timeline-container',
              start: 'top 70%',
              end: 'bottom 70%',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="agenda"
      ref={sectionRef}
      className="border-t border-[#173C5D]/12 bg-white py-20 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#416A8D]">
                06 · Summit Agenda
              </p>
              <h2 className="mt-4 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#092A49]">
                ONE DAY. MANY PERSPECTIVES.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#092A49]/75 sm:text-base">
                Structured around She Power’s proven one-day summit schedule—from morning check-in
                and inaugural policy insights to hands-on afternoon clinics and closing reflections.
              </p>

              <div
                className="mt-8 flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter agenda by format"
              >
                {agendaTracks.map((track) => {
                  const active = selectedTrack === track;
                  return (
                    <button
                      key={track}
                      role="tab"
                      aria-selected={active}
                      type="button"
                      onClick={() => setSelectedTrack(track)}
                      className={`cursor-pointer whitespace-nowrap shrink-0 px-3.5 py-2 text-xs font-medium tracking-[0.06em] transition-colors ${
                        active
                          ? 'bg-[#092A49] text-white'
                          : 'border border-[#173C5D]/20 bg-white text-[#092A49]/75 hover:border-[#416A8D] hover:text-[#092A49]'
                      }`}
                    >
                      {track}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Animated Timeline */}
          <div className="agenda-timeline-container relative pl-6 sm:pl-8 lg:col-span-8">
            {/* Animated Vertical Progress Rail */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 top-0 w-[2px] bg-[#DCE7F1]"
            >
              <div
                ref={timelineLineRef}
                className="h-full w-full origin-top bg-[#092A49]"
              />
            </div>

            <div className="border-t border-[#173C5D]/15">
              {filteredItems.map((item, index) => {
                const isOpen = expandedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="agenda-row-reveal relative border-b border-[#173C5D]/15 transition-colors duration-200 hover:bg-[#DCE7F1]/25"
                  >
                    {/* Timeline Node Indicator */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[29px] top-9 h-2.5 w-2.5 border transition-colors sm:-left-[37px] ${
                        isOpen
                          ? 'border-[#092A49] bg-[#092A49]'
                          : 'border-[#416A8D] bg-white'
                      }`}
                    />

                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="grid w-full cursor-pointer grid-cols-1 gap-4 px-2 py-7 text-left sm:grid-cols-12 sm:items-center sm:px-4"
                    >
                      <div className="sm:col-span-4">
                        <p className="font-mono text-xs font-medium tracking-wider text-[#173C5D] tabular-nums">
                          {item.time}
                        </p>
                        <div className="mt-1.5 flex items-center gap-2 text-[11px] font-medium tracking-[0.1em] uppercase text-[#416A8D]">
                          <span>{item.track}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.duration}</span>
                        </div>
                      </div>

                      <div className="sm:col-span-7">
                        <h3 className="font-serif text-xl font-medium leading-snug text-[#092A49] sm:text-2xl">
                          <span className="mr-3 font-mono text-xs text-[#8FAFCB]">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          {item.title}
                        </h3>
                      </div>

                      <div className="flex justify-end sm:col-span-1">
                        <ChevronDown
                          className={`h-4 w-4 text-[#416A8D] transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-[#092A49]' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="grid grid-cols-1 gap-4 px-2 pb-7 pt-1 sm:grid-cols-12 sm:px-4">
                        <div className="hidden sm:col-span-4 sm:block">
                          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#416A8D]">
                            Hall · {item.location}
                          </p>
                        </div>
                        <div className="space-y-3 sm:col-span-8">
                          <p className="text-sm leading-relaxed text-[#092A49]/80 sm:text-base">
                            {item.summary}
                          </p>
                          <p className="border-t border-[#173C5D]/12 pt-3 text-xs font-medium text-[#173C5D]">
                            Outcome:{' '}
                            <span className="font-normal text-[#092A49]/75">
                              {item.focusOutcome}
                            </span>
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
