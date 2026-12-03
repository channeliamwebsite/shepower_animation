/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CinematicOpening } from './components/CinematicOpening';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { ImpactSection } from './components/ImpactSection';
import { FocusAreasSection } from './components/FocusAreasSection';
import { RoadshowSection } from './components/RoadshowSection';
import { SpeakersSection } from './components/SpeakersSection';
import { AgendaSection } from './components/AgendaSection';
import { EditionsSection } from './components/EditionsSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';
import { summitCmsService } from './services/wpApi';
import { speakers as defaultSpeakers, type Speaker } from './data/speakers';
import { focusAreas as defaultFocusAreas, type FocusArea } from './data/focusAreas';
import { agendaItems as defaultAgendaItems, type AgendaItem } from './data/agenda';
import { roadshowConfig as defaultRoadshow, type RoadshowConfig } from './data/roadshow';
import { previousEditions as defaultEditions, type PreviousEdition } from './data/editions';
import { statistics as defaultStats, type StatisticMetric } from './data/statistics';

gsap.registerPlugin(ScrollTrigger);

const INTRO_SEEN_KEY = 'shepower_2027_intro_seen';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [selectedTrack, setSelectedTrack] = useState<string>('');
  const [showOpening, setShowOpening] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return false;
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== 'true';
  });

  // WordPress REST API-ready state hydrated immediately with verified local datasets
  const [speakersData, setSpeakersData] = useState<Speaker[]>(defaultSpeakers);
  const [focusAreasData, setFocusAreasData] = useState<FocusArea[]>(defaultFocusAreas);
  const [agendaData, setAgendaData] = useState<AgendaItem[]>(defaultAgendaItems);
  const [roadshowData, setRoadshowData] = useState<RoadshowConfig>(defaultRoadshow);
  const [editionsData, setEditionsData] = useState<PreviousEdition[]>(defaultEditions);
  const [statsData, setStatsData] = useState<StatisticMetric[]>(defaultStats);

  useEffect(() => {
    const controller = new AbortController();

    async function syncWordPressData() {
      const [sp, fa, ag, rs, ed, st] = await Promise.all([
        summitCmsService.getSpeakers({ signal: controller.signal }),
        summitCmsService.getFocusAreas({ signal: controller.signal }),
        summitCmsService.getAgenda({ signal: controller.signal }),
        summitCmsService.getRoadshow({ signal: controller.signal }),
        summitCmsService.getEditions({ signal: controller.signal }),
        summitCmsService.getStatistics({ signal: controller.signal }),
      ]);
      if (!controller.signal.aborted) {
        setSpeakersData(sp);
        setFocusAreasData(fa);
        setAgendaData(ag);
        setRoadshowData(rs);
        setEditionsData(ed);
        setStatsData(st);
      }
    }

    syncWordPressData();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleCompleteOpening = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
    setShowOpening(false);
    window.setTimeout(() => ScrollTrigger.refresh(), 100);
  }, []);

  const handleReplayOpening = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowOpening(true);
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const targetId = href.startsWith('#') ? href.slice(1) : href;
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(targetEl, { offset: -64 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const openRegistration = useCallback((trackName = '') => {
    setSelectedTrack(trackName);
    setRegisterOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#092A49]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-[#092A49] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <AnimatePresence>
        {showOpening && <CinematicOpening onComplete={handleCompleteOpening} />}
      </AnimatePresence>

      <Navbar
        onNavigate={handleNavigate}
        onOpenRegister={() => openRegistration()}
      />

      <main id="main-content">
        <HeroSection
          onExplore={() => handleNavigate('#about')}
          onRegister={() => openRegistration()}
        />

        <IntroSection />

        <ImpactSection items={statsData} />

        <FocusAreasSection
          items={focusAreasData}
          onRegisterTrack={(trackTitle) => openRegistration(trackTitle)}
        />

        <RoadshowSection
          config={roadshowData}
          onRegisterCity={(cityLabel) => openRegistration(cityLabel)}
        />

        <SpeakersSection items={speakersData} />

        <AgendaSection items={agendaData} />

        <EditionsSection items={editionsData} />

        <FinalCtaSection onRegister={() => openRegistration()} />
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenRegister={() => openRegistration()}
        onReplayOpening={handleReplayOpening}
      />

      <RegistrationModal
        isOpen={registerOpen}
        initialTrack={selectedTrack}
        onClose={() => setRegisterOpen(false)}
      />
    </div>
  );
}
