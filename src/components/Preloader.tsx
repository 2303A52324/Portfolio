'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

function generateFramePaths(): string[] {
  const paths: string[] = [];

  // Scene 1: 120 frames with 3-digit padding (frame_000 to frame_119)
  for (let i = 0; i < 120; i++) {
    const padded = String(i).padStart(3, '0');
    paths.push(`/frames/scene-1/frame_${padded}_delay-0.066s.png`);
  }

  // Scene 2: 60 frames with 2-digit padding (frame_00 to frame_59)
  for (let i = 0; i < 60; i++) {
    const padded = String(i).padStart(2, '0');
    paths.push(`/frames/scene-2/frame_${padded}_delay-0.066s.png`);
  }

  // Scene 3: 60 frames with 2-digit padding (frame_00 to frame_59)
  for (let i = 0; i < 60; i++) {
    const padded = String(i).padStart(2, '0');
    paths.push(`/frames/scene-3/frame_${padded}_delay-0.066s.png`);
  }

  return paths;
}

const FRAME_PATHS = generateFramePaths();
const TOTAL_FRAMES = FRAME_PATHS.length; // 240

export default function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [progress, setProgress] = useState(0);
  const [imagesReady, setImagesReady] = useState(false);
  const loadedCountRef = useRef(0);

  // ── Image preloading ──────────────────────────────────────────────────
  const preloadImages = useCallback(() => {
    loadedCountRef.current = 0;

    FRAME_PATHS.forEach((src) => {
      const img = new Image();
      img.src = src;

      const onFinish = () => {
        loadedCountRef.current += 1;
        const pct = Math.round((loadedCountRef.current / TOTAL_FRAMES) * 100);
        setProgress(pct);

        if (loadedCountRef.current >= TOTAL_FRAMES) {
          setImagesReady(true);
        }
      };

      img.onload = onFinish;
      img.onerror = onFinish; // count failed loads so progress still completes
    });
  }, []);

  // ── Master GSAP timeline ─────────────────────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });
      timelineRef.current = tl;

      // 1 ─ Black hold
      tl.set('.preloader-content', { opacity: 1 });
      tl.to({}, { duration: 0.5 });

      // 2 ─ M-stripe line draws across center
      tl.fromTo(
        '.m-stripe',
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.8, ease: 'power2.inOut' }
      );

      // 3 ─ 'BOOTING SYSTEM...' typewriter
      tl.to('.boot-text', {
        duration: 0.06,
        onStart: () => {
          typeText('.boot-text', 'BOOTING SYSTEM...', 45);
        },
      });
      tl.to({}, { duration: 1.0 });

      // 4 ─ 'ENGINE CHECK... ✓'
      tl.to('.engine-text', {
        duration: 0.06,
        onStart: () => {
          typeText('.engine-text', 'ENGINE CHECK...', 45);
        },
      });
      tl.to({}, { duration: 0.8 });
      tl.to('.engine-check', {
        opacity: 1,
        duration: 0.3,
        onStart: () => {
          const el = document.querySelector('.engine-check');
          if (el) el.textContent = ' ✓';
        },
      });
      tl.to('.engine-check', {
        textShadow: '0 0 12px #22c55e, 0 0 24px #22c55e',
        duration: 0.4,
        ease: 'power1.out',
      });

      // 5 ─ 'INITIALIZING DISPLAY...'
      tl.to('.init-text', {
        duration: 0.06,
        onStart: () => {
          typeText('.init-text', 'INITIALIZING DISPLAY...', 40);
        },
      });
      tl.to({}, { duration: 0.6 });

      // 6 ─ Progress bar appears
      tl.fromTo(
        '.progress-container',
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
      );

      // 7 ─ Start preloading & wait for completion
      tl.call(() => {
        preloadImages();
      });
      tl.addPause('awaitImages');

      // ── Post-load sequence (resumed when images finish) ───────────

      // 8 ─ 'DRIVER PROFILE LOADED...'
      tl.to('.driver-text', {
        duration: 0.06,
        onStart: () => {
          typeText('.driver-text', 'DRIVER PROFILE LOADED...', 40);
        },
      });
      tl.to({}, { duration: 0.8 });

      // 9 ─ Name reveal
      tl.fromTo(
        '.name-reveal',
        { opacity: 0, scale: 0.85, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.0,
          ease: 'power3.out',
        }
      );
      tl.to('.name-reveal', {
        textShadow:
          '0 0 20px rgba(28,105,212,0.8), 0 0 60px rgba(28,105,212,0.4), 0 0 100px rgba(28,105,212,0.2)',
        duration: 0.8,
        ease: 'power1.inOut',
      });
      tl.to({}, { duration: 0.6 });

      // 10 ─ 'SYSTEM READY' + M-stripe flash
      tl.to('.ready-text', {
        duration: 0.06,
        onStart: () => {
          typeText('.ready-text', 'SYSTEM READY', 50);
        },
      });
      tl.to({}, { duration: 0.4 });
      tl.to('.m-stripe', {
        opacity: 0,
        duration: 0.1,
      });
      tl.to('.m-stripe', {
        opacity: 1,
        duration: 0.1,
      });
      tl.to('.m-stripe', {
        opacity: 0,
        duration: 0.1,
      });
      tl.to('.m-stripe', {
        opacity: 1,
        duration: 0.15,
      });
      tl.to({}, { duration: 0.6 });

      // 11 ─ Fade out with scale-up
      tl.to(containerRef.current, {
        opacity: 0,
        scale: 1.05,
        duration: 0.8,
        ease: 'power2.inOut',
      });
    }, containerRef);

    return () => {
      ctx.revert();
      timelineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Resume timeline after images load ─────────────────────────────────
  useEffect(() => {
    if (imagesReady && timelineRef.current) {
      // Small delay so the 100% is visible before continuing
      const id = setTimeout(() => {
        timelineRef.current?.play('awaitImages');
      }, 400);
      return () => clearTimeout(id);
    }
  }, [imagesReady]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#000' }}
    >
      {/* Scanline overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)',
        }}
      />

      {/* Main content */}
      <div className="preloader-content relative z-20 flex w-full max-w-xl flex-col items-center gap-5 px-6 opacity-0">
        {/* M-stripe line */}
        <div
          className="m-stripe mb-4 h-[2px] w-full origin-center"
          style={{
            background: 'linear-gradient(90deg, #e22718 0%, #2d5ea6 50%, #6f2da8 100%)',
            opacity: 0,
            boxShadow: '0 0 10px rgba(226,39,24,0.3), 0 0 10px rgba(111,45,168,0.3)',
          }}
        />

        {/* Boot text lines */}
        <div className="flex w-full flex-col gap-2 font-mono text-sm tracking-widest">
          <span className="boot-text" style={{ color: '#00f5ff', minHeight: '1.25rem' }} />
          <span className="flex items-center">
            <span className="engine-text" style={{ color: '#00f5ff', minHeight: '1.25rem' }} />
            <span
              className="engine-check font-bold"
              style={{ color: '#22c55e', opacity: 0 }}
            />
          </span>
          <span className="init-text" style={{ color: '#00f5ff', minHeight: '1.25rem' }} />
        </div>

        {/* Progress bar */}
        <div className="progress-container mt-2 w-full opacity-0">
          <div className="flex items-center justify-between font-mono text-xs tracking-wider"
            style={{ color: '#00f5ff' }}
          >
            <span>LOADING ASSETS</span>
            <span className="tabular-nums">{progress}%</span>
          </div>
          <div
            className="relative mt-1.5 h-[2px] w-full overflow-hidden rounded-full"
            style={{ backgroundColor: '#1a1a1a' }}
          >
            <div
              className="absolute left-0 top-0 h-full rounded-full transition-all duration-200 ease-out"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #00f5ff, #1c69d4)',
                boxShadow: '0 0 8px rgba(0,245,255,0.6), 0 0 20px rgba(0,245,255,0.3)',
              }}
            />
          </div>
        </div>

        {/* Driver profile text */}
        <div className="mt-4 flex w-full flex-col items-center gap-4 font-mono text-sm tracking-widest">
          <span className="driver-text self-start" style={{ color: '#00f5ff', minHeight: '1.25rem' }} />

          {/* Name reveal */}
          <h1
            className="name-reveal text-center text-4xl font-bold tracking-wide text-white opacity-0 md:text-6xl"
            style={{
              fontFamily: "'Orbitron', ui-monospace, monospace",
              textShadow: '0 0 10px rgba(28,105,212,0.3)',
            }}
          >
            SNEHITH GUNDA
          </h1>

          <span className="ready-text self-start" style={{ color: '#00f5ff', minHeight: '1.25rem' }} />
        </div>

        {/* Bottom M-stripe accent (pulsing) */}
        <div
          className="mt-6 h-[1px] w-3/4 animate-pulse"
          style={{
            background: 'linear-gradient(90deg, transparent, #e22718, #2d5ea6, #6f2da8, transparent)',
            opacity: 0.6,
          }}
        />
      </div>
    </div>
  );
}

// ── Typewriter helper ─────────────────────────────────────────────────────
function typeText(selector: string, text: string, speed: number = 50): void {
  const el = document.querySelector(selector);
  if (!el) return;
  el.textContent = '';
  let i = 0;

  const interval = setInterval(() => {
    if (i < text.length) {
      el.textContent += text[i];
      i++;
    } else {
      clearInterval(interval);
    }
  }, speed);
}
