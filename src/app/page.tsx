'use client';

import { useState, useCallback, useEffect } from 'react';
import dynamic from 'next/dynamic';

/* Eagerly loaded — needed immediately */
import Preloader from '@/components/Preloader';

/* Lazy loaded — needed after preloader */
const ScrollCanvas = dynamic(() => import('@/components/ScrollCanvas'), { ssr: false });
const TextOverlay = dynamic(() => import('@/components/TextOverlay'), { ssr: false });
const ParticleField = dynamic(() => import('@/components/effects/ParticleField'), { ssr: false });
const AmbientLighting = dynamic(() => import('@/components/effects/AmbientLighting'), { ssr: false });
const CockpitDashboard = dynamic(() => import('@/components/CockpitDashboard'), { ssr: false });

type Phase = 'preloader' | 'scroll' | 'cockpit';

export default function Home() {
  const [phase, setPhase] = useState<Phase>('preloader');

  const handlePreloaderComplete = useCallback(() => {
    setPhase('scroll');
    /* Ensure page is scrolled to top for the scroll scenes */
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleScrollComplete = useCallback(() => {
    setPhase('cockpit');
    /* Scroll to top of cockpit section */
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  /* Keyboard shortcut: press Escape to skip to cockpit at any phase */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (phase !== 'cockpit') {
          setPhase('cockpit');
          window.scrollTo({ top: 0, behavior: 'instant' });
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [phase]);

  return (
    <main
      className="relative w-full"
      style={{
        background: '#000',
        minHeight: '100vh',
      }}
    >
      {/* ── PHASE 1: PRELOADER ── */}
      {phase === 'preloader' && (
        <Preloader onComplete={handlePreloaderComplete} />
      )}

      {/* ── PHASE 2: SCROLL-DRIVEN CINEMATIC SCENES ── */}
      {phase === 'scroll' && (
        <>
          <ScrollCanvas onScrollComplete={handleScrollComplete} />
          <TextOverlay scrollContainerId="scroll-container" />
          <ParticleField density={35} color="#00f5ff" speed={0.3} />
          <AmbientLighting color="#1c69d4" intensity={0.2} />
        </>
      )}

      {/* ── PHASE 3: COCKPIT DASHBOARD ── */}
      {phase === 'cockpit' && (
        <>
          <CockpitDashboard />
          <ParticleField density={20} color="#1c69d4" speed={0.2} />
          <AmbientLighting color="#0a1628" intensity={0.15} />
        </>
      )}

      {/* Skip hint — visible during preloader and scroll phases */}
      {phase !== 'cockpit' && (
        <div
          className="fixed bottom-6 right-6 font-mono"
          style={{
            zIndex: 9998,
            fontSize: '10px',
            color: 'rgba(255,255,255,0.2)',
            letterSpacing: '0.1em',
          }}
        >
          PRESS ESC TO SKIP
        </div>
      )}
    </main>
  );
}
