'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TextOverlayProps {
  scrollContainerId: string;
}

interface TextBlock {
  id: string;
  startPct: number;
  endPct: number;
  render: () => React.ReactNode;
}

const textBlocks: TextBlock[] = [
  {
    id: 'name-reveal',
    startPct: 5,
    endPct: 20,
    render: () => (
      <div className="flex flex-col items-center gap-4">
        <h1
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-white"
          style={{
            textShadow:
              '0 0 40px rgba(255, 255, 255, 0.3), 0 0 80px rgba(28, 105, 212, 0.2)',
            fontFamily: 'var(--font-sans), system-ui, sans-serif',
          }}
        >
          SNEHITH GUNDA
        </h1>
        <p
          className="text-xs sm:text-sm md:text-base tracking-[0.3em] sm:tracking-[0.4em] text-white/70 font-light"
          style={{
            textShadow: '0 0 20px rgba(255, 255, 255, 0.15)',
          }}
        >
          AI/ML ENGINEER • FULL STACK DEVELOPER • RESEARCHER
        </p>
      </div>
    ),
  },
  {
    id: 'start-journey',
    startPct: 15,
    endPct: 25,
    render: () => (
      <div className="flex flex-col items-center gap-8">
        <p
          className="text-lg sm:text-xl md:text-2xl tracking-[0.5em] text-white/90 font-light"
          style={{
            textShadow: '0 0 30px rgba(255, 255, 255, 0.2)',
          }}
        >
          START THE JOURNEY
        </p>
        {/* Pulsing scroll indicator */}
        <div className="flex flex-col items-center gap-1 animate-bounce">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="text-white/60"
          >
            <path
              d="M7 10L12 15L17 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className="text-white/30 -mt-3"
          >
            <path
              d="M7 10L12 15L17 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    ),
  },
  {
    id: 'digital-garage',
    startPct: 40,
    endPct: 55,
    render: () => (
      <h2
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-[0.2em] sm:tracking-[0.3em] text-white text-center"
        style={{
          textShadow:
            '0 0 60px rgba(28, 105, 212, 0.3), 0 0 120px rgba(28, 105, 212, 0.1)',
        }}
      >
        WELCOME TO MY
        <br />
        <span className="font-bold">DIGITAL GARAGE</span>
      </h2>
    ),
  },
  {
    id: 'driver-authenticated',
    startPct: 65,
    endPct: 75,
    render: () => (
      <div className="flex flex-col items-center gap-3">
        <div
          className="w-16 h-[1px] mb-2"
          style={{ backgroundColor: '#00f5ff', opacity: 0.5 }}
        />
        <p
          className="text-lg sm:text-xl md:text-2xl font-mono tracking-[0.5em]"
          style={{
            color: '#00f5ff',
            textShadow:
              '0 0 20px rgba(0, 245, 255, 0.5), 0 0 40px rgba(0, 245, 255, 0.25), 0 0 80px rgba(0, 245, 255, 0.1)',
            fontFamily: 'var(--font-mono), ui-monospace, monospace',
          }}
        >
          DRIVER AUTHENTICATED
        </p>
        <div
          className="w-16 h-[1px] mt-2"
          style={{ backgroundColor: '#00f5ff', opacity: 0.5 }}
        />
      </div>
    ),
  },
  {
    id: 'welcome-name',
    startPct: 75,
    endPct: 85,
    render: () => (
      <h2
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light text-white"
        style={{
          textShadow:
            '0 0 40px rgba(255, 149, 0, 0.3), 0 0 80px rgba(255, 149, 0, 0.15)',
        }}
      >
        WELCOME,{' '}
        <span
          className="font-bold"
          style={{
            color: '#ff9500',
            textShadow:
              '0 0 30px rgba(255, 149, 0, 0.5), 0 0 60px rgba(255, 149, 0, 0.25)',
          }}
        >
          SNEHITH
        </span>
      </h2>
    ),
  },
  {
    id: 'select-mode',
    startPct: 85,
    endPct: 95,
    render: () => (
      <div className="flex flex-col items-center gap-2">
        <p
          className="text-2xl sm:text-3xl md:text-4xl tracking-[0.2em] sm:tracking-[0.3em] text-white/90 font-light"
          style={{
            textShadow: '0 0 30px rgba(28, 105, 212, 0.4)',
            animation: 'subtlePulse 3s ease-in-out infinite',
          }}
        >
          SELECT A DRIVING MODE
        </p>
      </div>
    ),
  },
];

export default function TextOverlay({ scrollContainerId }: TextOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const setBlockRef = (id: string, el: HTMLDivElement | null) => {
    if (el) {
      blockRefs.current.set(id, el);
    } else {
      blockRefs.current.delete(id);
    }
  };

  useEffect(() => {
    const triggerElement = document.getElementById(scrollContainerId);
    if (!triggerElement) return;

    const triggers: ScrollTrigger[] = [];

    textBlocks.forEach((block) => {
      const el = blockRefs.current.get(block.id);
      if (!el) return;

      gsap.set(el, { opacity: 0, y: 30, scale: 0.97 });

      const totalScroll = triggerElement.offsetHeight - window.innerHeight;
      const startScroll = totalScroll * (block.startPct / 100);
      const endScroll = totalScroll * (block.endPct / 100);
      const midScroll = (startScroll + endScroll) / 2;

      const fadeInDuration = (midScroll - startScroll);
      const fadeOutDuration = (endScroll - midScroll);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: `${startScroll}px top`,
          end: `${endScroll}px top`,
          scrub: 0.3,
          onEnter: () => {},
          onLeave: () => {},
        },
      });

      tl.to(el, {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: fadeInDuration,
        ease: 'power2.out',
      });

      tl.to(el, {
        opacity: 0,
        y: -30,
        scale: 1.02,
        duration: fadeOutDuration,
        ease: 'power2.in',
      });

      if (tl.scrollTrigger) {
        triggers.push(tl.scrollTrigger);
      }
    });

    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, [scrollContainerId]);

  return (
    <>
      {/* Inline keyframes for subtle pulse animation */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes subtlePulse {
              0%, 100% {
                opacity: 0.9;
                text-shadow: 0 0 30px rgba(28, 105, 212, 0.4);
              }
              50% {
                opacity: 1;
                text-shadow: 0 0 50px rgba(28, 105, 212, 0.6),
                  0 0 100px rgba(28, 105, 212, 0.2);
              }
            }
          `,
        }}
      />

      <div
        ref={overlayRef}
        className="fixed top-0 left-0 w-full h-screen"
        style={{
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        {textBlocks.map((block) => (
          <div
            key={block.id}
            ref={(el) => setBlockRef(block.id, el)}
            className="absolute inset-0 flex items-center justify-center px-4"
            style={{ opacity: 0 }}
          >
            {block.render()}
          </div>
        ))}
      </div>
    </>
  );
}
