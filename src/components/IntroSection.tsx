import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { siteConfig } from '../data/siteConfig';
import { SafeEditorialImage } from './SafeEditorialImage';

gsap.registerPlugin(ScrollTrigger);

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoMaskRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.intro-text-reveal',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        }
      );

      if (photoMaskRef.current) {
        gsap.fromTo(
          photoMaskRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.15,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: photoMaskRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.intro-parallax-img',
          { scale: 1.08, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: photoMaskRef.current,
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
    <section id="about" ref={sectionRef} className="bg-white py-20 md:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Narrative */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="intro-text-reveal text-xs font-semibold tracking-[0.2em] uppercase text-[#416A8D]">
                01 · {siteConfig.introContent.eyebrow}
              </p>

              <h2 className="intro-text-reveal mt-5 font-serif text-[clamp(2.2rem,4.1vw,3.65rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#092A49]">
                {siteConfig.introContent.headline}
              </h2>

              <div className="intro-text-reveal mt-8 space-y-6 text-base leading-[1.75] text-[#092A49]/80 sm:text-[17px]">
                <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:leading-none first-letter:text-[#173C5D]">
                  {siteConfig.introContent.leadParagraph}
                </p>
                <p>{siteConfig.introContent.secondaryParagraph}</p>
              </div>
            </div>

            <div className="intro-text-reveal mt-10 border border-[#173C5D]/15 bg-[#DCE7F1]/45 p-7 sm:p-8">
              <p className="font-serif text-xl italic leading-relaxed text-[#092A49] sm:text-2xl">
                “{siteConfig.introContent.missionCallout}”
              </p>
              <p className="mt-4 text-xs font-medium tracking-[0.14em] uppercase text-[#416A8D]">
                {siteConfig.founderCredit}
              </p>
            </div>
          </div>

          {/* Right Column: Masked Editorial Photography */}
          <div className="lg:col-span-6">
            <div
              ref={photoMaskRef}
              className="relative h-full min-h-[380px] overflow-hidden bg-[#DCE7F1] sm:min-h-[480px]"
            >
              <SafeEditorialImage
                src={siteConfig.mediaAssets.introImageUrl}
                alt="Three Indian women leaders collaborating in a sunlit modern studio"
                loading="lazy"
                className="h-full w-full"
                imgClassName="intro-parallax-img object-cover"
                fallbackTitle="Women Leadership & Collaboration"
              />
            </div>
            <p className="mt-3 font-serif text-xs italic text-[#416A8D]">
              Fig. 01 — Strategy dialogues connecting founders, policy voices, and builders.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
