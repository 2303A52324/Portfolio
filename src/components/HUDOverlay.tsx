'use client';

import { useEffect, useState } from 'react';

interface HUDOverlayProps {
  currentSection: string;
  speed: number;
  gear: string;
}

export default function HUDOverlay({ currentSection, speed, gear }: HUDOverlayProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0" style={{ zIndex: 50 }}>
      {/* M-Stripe top line */}
      <div
        style={{
          height: '3px',
          background: 'linear-gradient(90deg, #e22718 0%, #e22718 33%, #1c69d4 33%, #1c69d4 66%, #7b2fbe 66%, #7b2fbe 100%)',
        }}
      />

      {/* HUD Bar */}
      <div
        className="flex items-center justify-between px-6"
        style={{
          height: '44px',
          background: 'rgba(10, 10, 10, 0.75)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(0, 245, 255, 0.08)',
          boxShadow: '0 1px 20px rgba(0, 245, 255, 0.03)',
        }}
      >
        {/* Left: M Logo */}
        <div className="flex items-center gap-3">
          <span
            className="font-mono font-bold"
            style={{
              fontSize: '14px',
              letterSpacing: '0.05em',
              background: 'linear-gradient(90deg, #e22718, #1c69d4, #7b2fbe)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            ///M
          </span>
          <span
            className="font-mono"
            style={{
              fontSize: '10px',
              color: 'rgba(255,255,255,0.25)',
              letterSpacing: '0.1em',
            }}
          >
            PERFORMANCE
          </span>
        </div>

        {/* Center: Section name */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{
              background: '#00f5ff',
              boxShadow: '0 0 6px rgba(0,245,255,0.5)',
              animation: 'pulse 2s ease-in-out infinite',
            }}
          />
          <span
            className="font-mono font-semibold"
            style={{
              fontSize: '12px',
              letterSpacing: '0.35em',
              color: 'rgba(255,255,255,0.8)',
              textShadow: '0 0 12px rgba(0,245,255,0.15)',
            }}
          >
            {currentSection}
          </span>
        </div>

        {/* Right: Speed + Gear + Clock */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span
              className="font-mono font-bold tabular-nums"
              style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}
            >
              {Math.abs(Math.round(speed))}
            </span>
            <span
              className="font-mono"
              style={{ fontSize: '8px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}
            >
              km/h
            </span>
          </div>

          <div
            className="flex items-center justify-center font-mono font-bold"
            style={{
              width: '22px',
              height: '22px',
              borderRadius: '4px',
              fontSize: '11px',
              color: '#00f5ff',
              border: '1px solid rgba(0,245,255,0.2)',
              background: 'rgba(0,245,255,0.05)',
              textShadow: '0 0 8px rgba(0,245,255,0.3)',
            }}
          >
            {gear}
          </div>

          <span
            className="font-mono tabular-nums"
            style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.05em' }}
          >
            {time}
          </span>
        </div>
      </div>

      {/* Scanline effect (very subtle) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)',
          zIndex: 1,
        }}
      />
    </div>
  );
}
