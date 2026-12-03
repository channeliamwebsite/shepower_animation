import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { statistics, type StatisticMetric } from '../data/statistics';

gsap.registerPlugin(ScrollTrigger);

interface ImpactSectionProps {
  items?: StatisticMetric[];
}

export function ImpactSection({ items = statistics }: ImpactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [displayValues, setDisplayValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(items.map((item) => [item.id, item.value]))
  );

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const initialZero = Object.fromEntries(
      items.map((item) => [item.id, item.id === 'founded-year' ? 2000 : 0])
    );
    setDisplayValues(initialZero);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 78%',
        once: true,
        onEnter: () => {
          items.forEach((metric) => {
            const counter = {
              val: metric.id === 'founded-year' ? 2000 : 0,
            };
            gsap.to(counter, {
              val: metric.value,
              duration: 1.4,
              ease: 'power3.out',
              onUpdate: () => {
                setDisplayValues((prev) => ({
                  ...prev,
                  [metric.id]: Math.round(counter.val),
                }));
              },
            });
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [items]);

  const formatMetric = (metric: StatisticMetric, current: number) => {
    const numStr = metric.padZero && current < 10 ? `0${current}` : `${current}`;
    return `${numStr}${metric.suffix}`;
  };

  return (
    <section
      id="legacy"
      ref={sectionRef}
      aria-label="Impact and Legacy"
      className="border-y border-[#173C5D]/12 bg-[#DCE7F1]/55 py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#173C5D]/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#416A8D]">
              02 · Impact & Legacy
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[#092A49] sm:text-3xl">
              A verified record of steady regional momentum.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#416A8D]">
            Channeliam She Power Archive · 2019–2027
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-[#173C5D]/15 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((metric, idx) => (
            <div
              key={metric.id}
              className="flex flex-col justify-between bg-white p-7 sm:p-9"
            >
              <div>
                <span className="font-mono text-xs text-[#416A8D]">0{idx + 1}</span>
                <p className="mt-5 font-serif text-[clamp(3.25rem,5.5vw,4.75rem)] font-medium leading-none tracking-tight text-[#092A49] tabular-nums">
                  {formatMetric(metric, displayValues[metric.id] ?? metric.value)}
                </p>
              </div>

              <div className="mt-8 border-t border-[#173C5D]/12 pt-5">
                <h3 className="text-sm font-semibold tracking-wide uppercase text-[#092A49]">
                  {metric.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#092A49]/75">
                  {metric.context}
                </p>
                <p className="mt-3 font-mono text-[11px] text-[#416A8D]">
                  {metric.sourceNote}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
