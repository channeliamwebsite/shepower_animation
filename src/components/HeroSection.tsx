import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowDownRight, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ReusableVideo } from './ReusableVideo';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onExplore: () => void;
  onRegister: () => void;
}

export function HeroSection({ onExplore, onRegister }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-media-zoom',
        { scale: 1.07 },
        { scale: 1, duration: 1.8, ease: 'power3.out' }
      );

      gsap.fromTo(
        '.hero-stagger-word',
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.11,
          ease: 'power3.out',
          delay: 0.15,
        }
      );

      gsap.fromTo(
        '.hero-fade-item',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.52,
        }
      );

      if (mediaWrapRef.current) {
        gsap.to(mediaWrapRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#092A49] text-white"
    >
      {/* Video-First Hero Media Background with Steel-Blue Architectural Parallax */}
      <div
        ref={mediaWrapRef}
        className="pointer-events-none absolute inset-0 -top-8 bottom-0 will-change-transform"
      >
        <ReusableVideo
          src={siteConfig.mediaAssets.heroVideoUrl}
          posterUrl={siteConfig.mediaAssets.heroPosterUrl}
          posterAlt="Confident Indian woman leader standing inside a sunlit modern architectural atrium"
          className="hero-media-zoom h-full w-full"
          mediaClassName="object-cover object-[center_20%] md:object-center"
          fallbackTitle="HER WORLD. HER WAY. HER POWER."
        />
      </div>

      {/* Controlled Deep Blue & Midnight Navy Scrim Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#092A49]/90 via-[#173C5D]/45 to-[#416A8D]/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092A49]/92 via-[#092A49]/25 to-transparent"
      />

      {/* Lower-Left Editorial Foreground */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-32 sm:px-8 md:pb-16 lg:px-12 lg:pb-20">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            {/* Edition & Location Metadata */}
            <div className="hero-fade-item mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tracking-[0.2em] uppercase text-[#DCE7F1]">
              <span className="text-[#8FAFCB]">{siteConfig.summitTitle}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span>{siteConfig.editionTag}</span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span>{siteConfig.locationLabel}</span>
            </div>

            {/* Oversized Serif Headline */}
            <h1 className="font-serif text-[clamp(2.85rem,7vw,6rem)] font-medium leading-[0.94] tracking-[-0.02em] text-white">
              {siteConfig.conceptHeadlineLines.map((line) => (
                <span key={line} className="block overflow-hidden py-0.5">
                  <span className="hero-stagger-word inline-block">{line}</span>
                </span>
              ))}
            </h1>

            {/* Subtitle & Intro Line */}
            <div className="hero-fade-item mt-6 max-w-xl border-t border-white/20 pt-5">
              <p className="font-serif text-xl italic leading-snug text-[#DCE7F1] sm:text-2xl">
                {siteConfig.heroSubtitle}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
                {siteConfig.heroIntroLine}
              </p>
            </div>

            {/* Actions */}
            <div className="hero-fade-item mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplore}
                className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap shrink-0 bg-white px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#092A49] transition-colors duration-200 hover:bg-[#DCE7F1]"
              >
                <span>Explore the Summit</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onRegister}
                className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap shrink-0 border border-white/55 bg-[#092A49]/40 px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-[#173C5D]"
              >
                <span>Register Interest</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Subtle Scroll Indicator */}
          <button
            type="button"
            onClick={onExplore}
            className="hero-fade-item hidden cursor-pointer items-center gap-3 self-end border-b border-white/25 pb-2 text-[11px] font-medium tracking-[0.2em] uppercase text-[#DCE7F1] transition-colors hover:border-white hover:text-white lg:inline-flex"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
