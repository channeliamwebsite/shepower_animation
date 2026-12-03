import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SafeEditorialImage } from './SafeEditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface FinalCtaSectionProps {
  onRegister: () => void;
}

export function FinalCtaSection({ onRegister }: FinalCtaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-stagger-line',
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 1.07 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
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
      ref={sectionRef}
      aria-label="Register Your Interest"
      className="relative overflow-hidden bg-[#092A49] py-28 text-white md:py-36 lg:py-44"
    >
      {/* Cinematic Background Portrait with Subtle Parallax */}
      <div ref={photoRef} className="pointer-events-none absolute inset-0 will-change-transform">
        <SafeEditorialImage
          src={siteConfig.mediaAssets.finalCtaImageUrl}
          alt="Confident Indian woman leader overlooking a misty architectural horizon at golden hour"
          loading="lazy"
          className="h-full w-full"
          imgClassName="object-cover object-center"
          fallbackTitle="YOUR WORLD. YOUR WAY. YOUR POWER."
        />
      </div>

      {/* Controlled Deep Blue / Midnight Navy Gradient Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#092A49]/92 via-[#173C5D]/72 to-[#092A49]/45"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-6 text-xs font-semibold tracking-[0.2em] uppercase text-[#8FAFCB]">
              08 · {siteConfig.summitTitle}
            </p>
            <h2 className="font-serif text-[clamp(2.85rem,6.6vw,5.85rem)] font-medium leading-[0.95] tracking-[-0.02em] text-white">
              {siteConfig.finalCta.headlineLines.map((line) => (
                <span key={line} className="block overflow-hidden py-0.5">
                  <span className="cta-stagger-line inline-block">{line}</span>
                </span>
              ))}
            </h2>
          </div>

          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed text-[#DCE7F1] sm:text-lg">
              {siteConfig.finalCta.supportingText}
            </p>
            <button
              type="button"
              onClick={onRegister}
              className="group mt-8 inline-flex cursor-pointer items-center gap-3 whitespace-nowrap shrink-0 bg-white px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#092A49] transition-colors duration-200 hover:bg-[#DCE7F1]"
            >
              <span>{siteConfig.finalCta.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
