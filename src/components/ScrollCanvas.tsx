'use client';

import { useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollCanvasProps {
  onScrollComplete: () => void;
}

const SCENE_1_COUNT = 120;
const SCENE_2_COUNT = 60;
const SCENE_3_COUNT = 60;
const TOTAL_FRAMES = SCENE_1_COUNT + SCENE_2_COUNT + SCENE_3_COUNT;

function buildFramePaths(): string[] {
  const paths: string[] = [];

  for (let i = 0; i < SCENE_1_COUNT; i++) {
    const padded = String(i).padStart(3, '0');
    paths.push(`/frames/scene-1/frame_${padded}_delay-0.066s.png`);
  }

  for (let i = 0; i < SCENE_2_COUNT; i++) {
    const padded = String(i).padStart(2, '0');
    paths.push(`/frames/scene-2/frame_${padded}_delay-0.066s.png`);
  }

  for (let i = 0; i < SCENE_3_COUNT; i++) {
    const padded = String(i).padStart(2, '0');
    paths.push(`/frames/scene-3/frame_${padded}_delay-0.066s.png`);
  }

  return paths;
}

export default function ScrollCanvas({ onScrollComplete }: ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const rafIdRef = useRef<number>(0);
  const hasCompletedRef = useRef<boolean>(false);
  const progressRef = useRef<number>(0);

  const handleComplete = useCallback(() => {
    if (!hasCompletedRef.current) {
      hasCompletedRef.current = true;
      onScrollComplete();
    }
  }, [onScrollComplete]);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasW = canvas.width;
    const canvasH = canvas.height;
    const imgW = img.naturalWidth;
    const imgH = img.naturalHeight;

    const scale = Math.max(canvasW / imgW, canvasH / imgH);
    const scaledW = imgW * scale;
    const scaledH = imgH * scale;
    const offsetX = (canvasW - scaledW) / 2;
    const offsetY = (canvasH - scaledH) / 2;

    ctx.clearRect(0, 0, canvasW, canvasH);
    ctx.drawImage(img, offsetX, offsetY, scaledW, scaledH);
  }, []);

  const requestDraw = useCallback(() => {
    cancelAnimationFrame(rafIdRef.current);
    rafIdRef.current = requestAnimationFrame(() => {
      drawFrame(currentFrameRef.current);
    });
  }, [drawFrame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
      }

      requestDraw();
    };

    setCanvasSize();

    const framePaths = buildFramePaths();
    const images: HTMLImageElement[] = [];

    framePaths.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        if (index === 0) {
          requestDraw();
        }
      };
      images.push(img);
    });

    imagesRef.current = images;

    const scrollTriggerInstance = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.5,
      onUpdate: (self) => {
        const progress = self.progress;
        progressRef.current = progress;
        const frameIndex = Math.min(
          Math.floor(progress * TOTAL_FRAMES),
          TOTAL_FRAMES - 1
        );

        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          requestDraw();
        }

        /* Auto-trigger when scroll reaches 98%+ */
        if (progress >= 0.98 && !hasCompletedRef.current) {
          hasCompletedRef.current = true;
          setTimeout(() => onScrollComplete(), 600);
        }
      },
      onLeave: () => {
        if (!hasCompletedRef.current) {
          hasCompletedRef.current = true;
          onScrollComplete();
        }
      },
    });

    const handleResize = () => {
      setCanvasSize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(rafIdRef.current);
      scrollTriggerInstance.kill();
      window.removeEventListener('resize', handleResize);
    };
  }, [onScrollComplete, requestDraw]);

  return (
    <>
      {/* Fixed canvas layer */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-screen"
        style={{
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Vignette overlay */}
      <div
        className="fixed top-0 left-0 w-full h-screen"
        style={{
          zIndex: 2,
          pointerEvents: 'none',
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(0, 0, 0, 0.35) 75%, rgba(0, 0, 0, 0.7) 100%)',
        }}
      />

      {/* Scroll container — reduced to 500vh for better pacing */}
      <div
        ref={containerRef}
        id="scroll-container"
        className="relative"
        style={{
          height: '500vh',
          zIndex: 3,
        }}
      >
        {/* Enter cockpit button at the bottom of scroll area */}
        <div
          className="absolute bottom-0 left-0 right-0 flex flex-col items-center justify-center"
          style={{
            height: '100vh',
            zIndex: 10,
          }}
        >
          <button
            onClick={handleComplete}
            className="group relative font-mono font-bold tracking-widest cursor-pointer"
            style={{
              background: 'rgba(0, 245, 255, 0.08)',
              border: '1px solid rgba(0, 245, 255, 0.3)',
              color: '#00f5ff',
              borderRadius: '12px',
              padding: '16px 40px',
              fontSize: '14px',
              letterSpacing: '0.2em',
              textShadow: '0 0 15px rgba(0,245,255,0.4)',
              boxShadow: '0 0 30px rgba(0,245,255,0.1), inset 0 0 30px rgba(0,245,255,0.05)',
              transition: 'all 0.3s ease',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(0, 245, 255, 0.15)';
              e.currentTarget.style.boxShadow = '0 0 50px rgba(0,245,255,0.2), inset 0 0 30px rgba(0,245,255,0.08)';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(0, 245, 255, 0.08)';
              e.currentTarget.style.boxShadow = '0 0 30px rgba(0,245,255,0.1), inset 0 0 30px rgba(0,245,255,0.05)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            ENTER COCKPIT →
          </button>
          <span
            className="font-mono mt-4"
            style={{
              fontSize: '10px',
              color: 'rgba(255,255,255,0.2)',
              letterSpacing: '0.15em',
            }}
          >
            OR KEEP SCROLLING
          </span>
        </div>
      </div>
    </>
  );
}
