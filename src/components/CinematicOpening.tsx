import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ReusableVideo } from './ReusableVideo';
import { SafeEditorialImage } from './SafeEditorialImage';

interface CinematicOpeningProps {
  onComplete: () => void;
}

const MONTAGE_SHOTS = [
  {
    label: 'Women Entrepreneurs',
    src: '/src/assets/images/focus_entrepreneurs_office_1796294262276.jpg',
    alt: 'Woman entrepreneur reviewing strategy blueprints in a sunlit architectural studio',
  },
  {
    label: 'Women in Technology',
    src: '/src/assets/images/focus_tech_founder_1796293632270.jpg',
    alt: 'Woman technology founder at a minimalist oak desk in a bright glass studio',
  },
  {
    label: 'Women on Stage',
    src: '/src/assets/images/summit_auditorium_movement_1796293633740.jpg',
    alt: 'Keynote speaker addressing delegates in a contemporary summit auditorium',
  },
  {
    label: 'Women Collaborating',
    src: '/src/assets/images/intro_women_leadership_1796293632256.jpg',
    alt: 'Women leaders engaged in strategic collaboration around a travertine table',
  },
];

/**
 * Opening Sequence — "A Woman Opening the Door to Opportunities"
 * Video-first architecture wired to `public/media/shepower-opening-door.mp4`.
 * When the master MP4 is not yet mounted, automatically presents the 4-scene
 * architectural cinematography sequence using real editorial photography.
 */
export function CinematicOpening({ onComplete }: CinematicOpeningProps) {
  const [scene, setScene] = useState<1 | 2 | 3 | 4>(1);
  const [montageIndex, setMontageIndex] = useState(0);
  const [hasMasterVideo, setHasMasterVideo] = useState(true);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onComplete();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onComplete]);

  // Sequence timing when rendering the storyboarded photo-film fallback
  useEffect(() => {
    if (hasMasterVideo) return;

    const t1 = window.setTimeout(() => setScene(2), 2000);
    const t2 = window.setTimeout(() => setScene(3), 4000);
    const t3 = window.setTimeout(() => setScene(4), 7200);
    const t4 = window.setTimeout(() => onComplete(), 10200);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [hasMasterVideo, onComplete]);

  useEffect(() => {
    if (hasMasterVideo || scene !== 3) return;
    const interval = window.setInterval(() => {
      setMontageIndex((prev) => (prev + 1) % MONTAGE_SHOTS.length);
    }, 800);
    return () => window.clearInterval(interval);
  }, [hasMasterVideo, scene]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[70] flex flex-col justify-between overflow-hidden bg-[#092A49] text-white"
      role="dialog"
      aria-modal="true"
      aria-label="She Power Summit 2027 Opening Film"
    >
      {/* Top Bar: Subtle Edition Identifier + Discreet Skip Intro */}
      <div className="relative z-30 flex items-center justify-between px-6 py-6 sm:px-10">
        <span className="font-serif text-sm tracking-[0.22em] uppercase text-white/80">
          {siteConfig.brandName} · 2027
        </span>

        <button
          type="button"
          onClick={onComplete}
          className="group inline-flex cursor-pointer items-center gap-2 border border-white/25 bg-[#092A49]/60 px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-[#092A49]"
        >
          <span>Skip Intro</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      {/* Video-First Master Layer or 4-Scene Film Storyboard */}
      <div className="absolute inset-0">
        {hasMasterVideo ? (
          <ReusableVideo
            src={siteConfig.mediaAssets.openingVideoUrl}
            posterUrl={siteConfig.mediaAssets.openingPosterUrl}
            posterAlt="Woman walking down a steel-blue architectural corridor toward an open sunlit doorway"
            loop={false}
            muted={true}
            autoPlay={true}
            onEnded={onComplete}
            onVideoUnavailable={() => setHasMasterVideo(false)}
            className="h-full w-full"
          />
        ) : (
          <div className="relative h-full w-full">
            {/* Scene 1 & Scene 2: The Approach + Opening the Door */}
            <AnimatePresence mode="sync">
              {(scene === 1 || scene === 2) && (
                <motion.div
                  key="door-corridor"
                  initial={{ opacity: 0, scale: 1.01 }}
                  animate={{
                    opacity: 1,
                    scale: scene === 1 ? 1.05 : 1.13,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
                    scale: { duration: 2.8, ease: [0.22, 1, 0.36, 1] },
                  }}
                  className="absolute inset-0"
                >
                  <SafeEditorialImage
                    src={siteConfig.mediaAssets.openingPosterUrl}
                    alt="Confident Indian woman walking along a steel-blue architectural corridor toward warm golden daylight"
                    loading="eager"
                    className="h-full w-full"
                  />

                  {/* Daylight bloom expanding on Scene 2 */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: scene === 2 ? 0.65 : 0 }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.92)_0%,rgba(220,231,241,0.45)_38%,transparent_70%)]"
                  />
                </motion.div>
              )}

              {/* Scene 3: The World of Opportunities Montage */}
              {scene === 3 && (
                <motion.div
                  key={`montage-${montageIndex}`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <SafeEditorialImage
                    src={MONTAGE_SHOTS[montageIndex].src}
                    alt={MONTAGE_SHOTS[montageIndex].alt}
                    loading="eager"
                    className="h-full w-full"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[#173C5D]/40" />
                </motion.div>
              )}

              {/* Scene 4: She Power Identity */}
              {scene === 4 && (
                <motion.div
                  key="identity-frame"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 bg-[#092A49]"
                >
                  <SafeEditorialImage
                    src={siteConfig.mediaAssets.heroPosterUrl}
                    alt="She Power Summit 2027 editorial portrait"
                    loading="eager"
                    className="h-full w-full opacity-55"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092A49] via-[#092A49]/65 to-[#173C5D]/45" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Cinematic Deep Navy Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092A49]/90 via-transparent to-[#092A49]/55"
        />
      </div>

      {/* Foreground Scene Storytelling Overlay */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 pb-12 sm:px-10 sm:pb-16">
        {!hasMasterVideo && scene === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8FAFCB]">
              01 · The Approach
            </p>
            <p className="mt-2 font-serif text-2xl font-normal text-white sm:text-3xl">
              Every transformation begins with a quiet step forward.
            </p>
          </motion.div>
        )}

        {!hasMasterVideo && scene === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#DCE7F1]">
              02 · Opening the Door
            </p>
            <p className="mt-2 font-serif text-2xl font-normal text-white sm:text-3xl">
              When one woman opens the door, daylight enters for thousands more.
            </p>
          </motion.div>
        )}

        {!hasMasterVideo && scene === 3 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#8FAFCB]">
                03 · The World of Opportunities
              </p>
              <p className="mt-2 font-serif text-2xl font-normal text-white sm:text-3xl">
                {MONTAGE_SHOTS[montageIndex].label}
              </p>
            </div>
            <span className="font-mono text-xs text-white/70">
              0{montageIndex + 1} / 0{MONTAGE_SHOTS.length}
            </span>
          </motion.div>
        )}

        {(!hasMasterVideo && scene === 4) || hasMasterVideo ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8FAFCB]">
              {siteConfig.summitTitle}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[0.95] text-white">
              HER WORLD. HER WAY. HER POWER.
            </h1>
            <p className="mt-4 text-sm text-[#DCE7F1] sm:text-base">
              {siteConfig.heroSubtitle}
            </p>
          </motion.div>
        ) : null}

        {/* Minimal Film Progress Rail */}
        {!hasMasterVideo && (
          <div className="mt-8 h-[1.5px] w-full bg-white/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 10.2, ease: 'linear' }}
              className="h-full origin-left bg-[#8FAFCB]"
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}
