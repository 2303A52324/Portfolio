'use client';

import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GearSelectorProps {
  currentGear: string;
  onGearChange: (gear: string) => void;
}

const GEARS = ['R', 'N', '1', '2', '3', '4'] as const;

const GEAR_LABELS: Record<string, string> = {
  R: 'REV',
  N: 'NTL',
  '1': 'D1',
  '2': 'D2',
  '3': 'D3',
  '4': 'D4',
};

const KEY_MAP: Record<string, string> = {
  r: 'R',
  R: 'R',
  n: 'N',
  N: 'N',
  '1': '1',
  '2': '2',
  '3': '3',
  '4': '4',
};

export default function GearSelector({ currentGear, onGearChange }: GearSelectorProps) {
  const activeIndex = GEARS.indexOf(currentGear as (typeof GEARS)[number]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const gear = KEY_MAP[e.key];
      if (gear && gear !== currentGear) {
        onGearChange(gear);
      }
    },
    [currentGear, onGearChange]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const knobY = activeIndex * 52;

  return (
    <div
      className="relative flex flex-col items-center"
      style={{
        width: '72px',
        background: 'linear-gradient(180deg, rgba(20,20,20,0.95) 0%, rgba(10,10,10,0.98) 100%)',
        borderRadius: '14px',
        border: '1px solid rgba(255,255,255,0.08)',
        padding: '20px 0',
        boxShadow:
          '0 0 30px rgba(0,245,255,0.04), inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 32px rgba(0,0,0,0.6)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* M-Stripe accent at top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2"
        style={{
          width: '36px',
          height: '3px',
          borderRadius: '0 0 2px 2px',
          background: 'linear-gradient(90deg, #e22718 0%, #1c69d4 50%, #7b2fbe 100%)',
        }}
      />

      {/* Track rail */}
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          width: '2px',
          height: `${(GEARS.length - 1) * 52}px`,
          top: '44px',
          background: 'linear-gradient(180deg, #444 0%, #222 100%)',
          borderRadius: '1px',
        }}
      />

      {/* Animated gear knob */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ top: '32px', zIndex: 10 }}
        animate={{ y: knobY }}
        transition={{ type: 'spring', stiffness: 400, damping: 28, mass: 0.8 }}
      >
        <motion.div
          key={currentGear}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          style={{
            width: '28px',
            height: '24px',
            borderRadius: '6px',
            background: 'linear-gradient(180deg, #00d4ff 0%, #0090cc 100%)',
            boxShadow:
              '0 0 16px rgba(0,213,255,0.6), 0 0 40px rgba(0,213,255,0.2), inset 0 1px 0 rgba(255,255,255,0.3)',
          }}
        />
      </motion.div>

      {/* RPM spike pulse on gear change */}
      <AnimatePresence>
        <motion.div
          key={`pulse-${currentGear}`}
          className="absolute inset-0 rounded-[14px]"
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            boxShadow: '0 0 30px rgba(0,213,255,0.5), inset 0 0 20px rgba(0,213,255,0.1)',
            pointerEvents: 'none',
          }}
        />
      </AnimatePresence>

      {/* Gear positions */}
      <div className="relative flex flex-col items-center" style={{ gap: '28px', zIndex: 5 }}>
        {GEARS.map((gear, index) => {
          const isActive = currentGear === gear;
          return (
            <button
              key={gear}
              onClick={() => {
                if (gear !== currentGear) onGearChange(gear);
              }}
              className="relative flex items-center justify-center cursor-pointer group"
              style={{
                width: '56px',
                height: '24px',
                background: 'transparent',
                border: 'none',
                outline: 'none',
              }}
              aria-label={`Shift to gear ${gear}`}
            >
              {/* Notch dot */}
              <div
                className="absolute"
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: isActive ? '#00d4ff' : '#333',
                  boxShadow: isActive ? '0 0 8px rgba(0,213,255,0.6)' : 'none',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  transition: 'all 0.2s ease',
                }}
              />

              {/* Label */}
              <span
                className="absolute font-mono text-xs font-semibold select-none"
                style={{
                  right: index === 0 ? 'auto' : '-2px',
                  left: index === 0 ? '-2px' : 'auto',
                  [index % 2 === 0 ? 'right' : 'left']: '0px',
                  color: isActive ? '#00f5ff' : 'rgba(255,255,255,0.4)',
                  textShadow: isActive
                    ? '0 0 10px rgba(0,245,255,0.5)'
                    : 'none',
                  transition: 'all 0.2s ease',
                  fontSize: '11px',
                  letterSpacing: '0.05em',
                }}
              >
                {gear}
              </span>

              {/* Side label on hover */}
              <span
                className="absolute opacity-0 group-hover:opacity-100 font-mono pointer-events-none"
                style={{
                  [index % 2 === 0 ? 'left' : 'right']: '0px',
                  fontSize: '8px',
                  color: 'rgba(255,255,255,0.25)',
                  letterSpacing: '0.1em',
                  transition: 'opacity 0.15s ease',
                }}
              >
                {GEAR_LABELS[gear]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom M badge */}
      <div
        className="absolute bottom-2 font-mono font-bold"
        style={{
          fontSize: '9px',
          color: 'rgba(255,255,255,0.15)',
          letterSpacing: '0.15em',
        }}
      >
        M
      </div>
    </div>
  );
}
