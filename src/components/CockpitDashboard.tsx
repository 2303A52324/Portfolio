'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import dynamic from 'next/dynamic';
import GearSelector from './GearSelector';
import Speedometer from './Speedometer';
import RPMGauge from './RPMGauge';
import HUDOverlay from './HUDOverlay';

const AboutSection = dynamic(() => import('./sections/AboutSection'), { ssr: false });
const SkillsSection = dynamic(() => import('./sections/SkillsSection'), { ssr: false });
const ProjectsSection = dynamic(() => import('./sections/ProjectsSection'), { ssr: false });
const ResearchSection = dynamic(() => import('./sections/ResearchSection'), { ssr: false });
const ContactSection = dynamic(() => import('./sections/ContactSection'), { ssr: false });
const ResumeSection = dynamic(() => import('./sections/ResumeSection'), { ssr: false });

interface GearConfig {
  speed: number;
  rpm: number;
  section: string;
  sectionLabel: string;
  component: React.ComponentType;
}

const GEAR_MAP: Record<string, GearConfig> = {
  R: { speed: -10, rpm: 1500, section: 'contact', sectionLabel: 'CONTACT', component: ContactSection },
  N: { speed: 0, rpm: 800, section: 'resume', sectionLabel: 'RESUME', component: ResumeSection },
  '1': { speed: 20, rpm: 2500, section: 'about', sectionLabel: 'ABOUT ME', component: AboutSection },
  '2': { speed: 50, rpm: 4000, section: 'skills', sectionLabel: 'SKILLS', component: SkillsSection },
  '3': { speed: 80, rpm: 5500, section: 'projects', sectionLabel: 'PROJECTS', component: ProjectsSection },
  '4': { speed: 120, rpm: 7000, section: 'research', sectionLabel: 'RESEARCH', component: ResearchSection },
};

const SPIKE_RPM = 6500;

const sectionVariants = {
  initial: { opacity: 0, y: 40, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
  exit: { opacity: 0, y: -30, filter: 'blur(4px)', transition: { duration: 0.3, ease: [0.55, 0.06, 0.68, 0.19] as [number, number, number, number] } },
};

export default function CockpitDashboard() {
  const [currentGear, setCurrentGear] = useState('N');
  const [speed, setSpeed] = useState(0);
  const [rpm, setRPM] = useState(800);
  const spikeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const speedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const gearConfig = GEAR_MAP[currentGear];

  const handleGearChange = useCallback((gear: string) => {
    const config = GEAR_MAP[gear];
    if (!config) return;

    setCurrentGear(gear);

    /* RPM spike then settle */
    setRPM(SPIKE_RPM);
    if (spikeTimerRef.current) clearTimeout(spikeTimerRef.current);
    spikeTimerRef.current = setTimeout(() => {
      setRPM(config.rpm);
    }, 400);

    /* Speed ramps after a short delay */
    if (speedTimerRef.current) clearTimeout(speedTimerRef.current);
    speedTimerRef.current = setTimeout(() => {
      setSpeed(config.speed);
    }, 200);
  }, []);

  /* Keyboard shortcuts */
  useEffect(() => {
    const keyMap: Record<string, string> = {
      '1': '1', '2': '2', '3': '3', '4': '4',
      r: 'R', R: 'R', n: 'N', N: 'N',
    };

    const handler = (e: KeyboardEvent) => {
      const gear = keyMap[e.key];
      if (gear && gear !== currentGear) {
        handleGearChange(gear);
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [currentGear, handleGearChange]);

  /* Cleanup timers */
  useEffect(() => {
    return () => {
      if (spikeTimerRef.current) clearTimeout(spikeTimerRef.current);
      if (speedTimerRef.current) clearTimeout(speedTimerRef.current);
    };
  }, []);

  const ActiveSection = gearConfig.component;

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        minHeight: '100vh',
        background: '#0a0a0a',
      }}
    >
      {/* Background: last frame of scene-3 with dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'url(/frames/scene-3/frame_59_delay-0.066s.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'rgba(0, 0, 0, 0.82)',
          backdropFilter: 'blur(2px)',
        }}
      />

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.5) 100%)',
        }}
      />

      {/* HUD Overlay */}
      <HUDOverlay
        currentSection={gearConfig.sectionLabel}
        speed={speed}
        gear={currentGear}
      />

      {/* Gear Selector — left side */}
      <div
        className="fixed flex items-center"
        style={{
          left: '20px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 40,
        }}
      >
        <GearSelector currentGear={currentGear} onGearChange={handleGearChange} />

        {/* Gear legend */}
        <div
          className="ml-3 flex flex-col gap-1"
          style={{ opacity: 0.3 }}
        >
          {Object.entries(GEAR_MAP).map(([gear, config]) => (
            <span
              key={gear}
              className="font-mono"
              style={{
                fontSize: '8px',
                color: currentGear === gear ? '#00f5ff' : 'rgba(255,255,255,0.4)',
                letterSpacing: '0.08em',
                lineHeight: '18px',
                transition: 'color 0.2s ease',
              }}
            >
              {gear}: {config.sectionLabel}
            </span>
          ))}
        </div>
      </div>

      {/* Content area — center */}
      <div
        className="relative flex items-start justify-center"
        style={{
          minHeight: '100vh',
          paddingTop: '80px',
          paddingBottom: '240px',
          paddingLeft: '120px',
          paddingRight: '40px',
          zIndex: 20,
        }}
      >
        <div className="w-full max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={gearConfig.section}
              variants={sectionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <ActiveSection />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Speedometer — bottom left */}
      <div
        className="fixed"
        style={{
          left: '24px',
          bottom: '24px',
          zIndex: 40,
          opacity: 0.85,
        }}
      >
        <Speedometer speed={Math.abs(speed)} maxSpeed={200} />
      </div>

      {/* RPM Gauge — bottom right */}
      <div
        className="fixed"
        style={{
          right: '24px',
          bottom: '24px',
          zIndex: 40,
          opacity: 0.85,
        }}
      >
        <RPMGauge rpm={rpm} maxRPM={8000} />
      </div>

      {/* Bottom center: gear shift hint */}
      <div
        className="fixed bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2"
        style={{ zIndex: 40, opacity: 0.25 }}
      >
        <span className="font-mono" style={{ fontSize: '9px', color: '#fff', letterSpacing: '0.15em' }}>
          SHIFT GEARS: PRESS
        </span>
        {['R', 'N', '1', '2', '3', '4'].map((g) => (
          <span
            key={g}
            className="font-mono font-bold"
            style={{
              fontSize: '9px',
              padding: '2px 5px',
              borderRadius: '3px',
              border: '1px solid rgba(255,255,255,0.15)',
              color: currentGear === g ? '#00f5ff' : 'rgba(255,255,255,0.4)',
              background: currentGear === g ? 'rgba(0,245,255,0.08)' : 'transparent',
              transition: 'all 0.2s ease',
            }}
          >
            {g}
          </span>
        ))}
      </div>
    </div>
  );
}
