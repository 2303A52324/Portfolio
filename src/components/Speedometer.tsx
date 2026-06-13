'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface SpeedometerProps {
  speed: number;
  maxSpeed?: number;
}

export default function Speedometer({ speed, maxSpeed = 200 }: SpeedometerProps) {
  const size = 200;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 80;
  const startAngle = -225;
  const endAngle = 45;
  const totalSweep = endAngle - startAngle;

  const clampedSpeed = Math.min(Math.max(speed, 0), maxSpeed);
  const needleAngle = startAngle + (clampedSpeed / maxSpeed) * totalSweep;

  const markings = useMemo(() => {
    const marks: { value: number; x1: number; y1: number; x2: number; y2: number; lx: number; ly: number }[] = [];
    for (let v = 0; v <= maxSpeed; v += 20) {
      const fraction = v / maxSpeed;
      const angle = (startAngle + fraction * totalSweep) * (Math.PI / 180);
      const innerR = radius - 8;
      const outerR = radius + 2;
      const labelR = radius - 20;
      marks.push({
        value: v,
        x1: cx + innerR * Math.cos(angle),
        y1: cy + innerR * Math.sin(angle),
        x2: cx + outerR * Math.cos(angle),
        y2: cy + outerR * Math.sin(angle),
        lx: cx + labelR * Math.cos(angle),
        ly: cy + labelR * Math.sin(angle),
      });
    }
    return marks;
  }, [maxSpeed, cx, cy, radius, startAngle, totalSweep]);

  const arcPath = useMemo(() => {
    const startRad = startAngle * (Math.PI / 180);
    const endRad = endAngle * (Math.PI / 180);
    const x1 = cx + radius * Math.cos(startRad);
    const y1 = cy + radius * Math.sin(startRad);
    const x2 = cx + radius * Math.cos(endRad);
    const y2 = cy + radius * Math.sin(endRad);
    const largeArc = totalSweep > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`;
  }, [cx, cy, radius, startAngle, endAngle, totalSweep]);

  const filledArcPath = useMemo(() => {
    const startRad = startAngle * (Math.PI / 180);
    const currentRad = needleAngle * (Math.PI / 180);
    const x1 = cx + radius * Math.cos(startRad);
    const y1 = cy + radius * Math.sin(startRad);
    const x2 = cx + radius * Math.cos(currentRad);
    const y2 = cy + radius * Math.sin(currentRad);
    const sweep = needleAngle - startAngle;
    const largeArc = sweep > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`;
  }, [cx, cy, radius, startAngle, needleAngle]);

  const speedColor = useMemo(() => {
    const ratio = clampedSpeed / maxSpeed;
    if (ratio < 0.4) return '#22c55e';
    if (ratio < 0.7) return '#ff9500';
    return '#e22718';
  }, [clampedSpeed, maxSpeed]);

  const needleEnd = useMemo(() => {
    const rad = needleAngle * (Math.PI / 180);
    return {
      x: cx + (radius - 12) * Math.cos(rad),
      y: cy + (radius - 12) * Math.sin(rad),
    };
  }, [cx, cy, radius, needleAngle]);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <filter id="speed-needle-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="speed-arc-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="50%" stopColor="#ff9500" />
            <stop offset="100%" stopColor="#e22718" />
          </linearGradient>
        </defs>

        {/* Background ring */}
        <circle cx={cx} cy={cy} r={radius + 6} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="12" />

        {/* Track arc */}
        <path d={arcPath} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" strokeLinecap="round" />

        {/* Filled arc */}
        {clampedSpeed > 0 && (
          <motion.path
            d={filledArcPath}
            fill="none"
            stroke="url(#speed-arc-gradient)"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}

        {/* Tick marks */}
        {markings.map((m) => (
          <g key={m.value}>
            <line
              x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2}
              stroke={m.value % 40 === 0 ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.2)'}
              strokeWidth={m.value % 40 === 0 ? 1.5 : 0.8}
            />
            {m.value % 40 === 0 && (
              <text
                x={m.lx} y={m.ly}
                fill="rgba(255,255,255,0.45)"
                fontSize="8"
                fontFamily="monospace"
                textAnchor="middle"
                dominantBaseline="central"
              >
                {m.value}
              </text>
            )}
          </g>
        ))}

        {/* Needle */}
        <motion.line
          x1={cx} y1={cy}
          x2={needleEnd.x} y2={needleEnd.y}
          stroke={speedColor}
          strokeWidth="2"
          strokeLinecap="round"
          filter="url(#speed-needle-glow)"
          initial={false}
          animate={{ x2: needleEnd.x, y2: needleEnd.y }}
          transition={{ type: 'spring', stiffness: 80, damping: 12 }}
        />

        {/* Needle center cap */}
        <circle cx={cx} cy={cy} r="4" fill="#1a1a1a" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="2" fill={speedColor} />

        {/* Needle glow tip */}
        <motion.circle
          cx={needleEnd.x} cy={needleEnd.y} r="3"
          fill={speedColor}
          opacity={0.6}
          filter="url(#speed-needle-glow)"
          initial={false}
          animate={{ cx: needleEnd.x, cy: needleEnd.y }}
          transition={{ type: 'spring', stiffness: 80, damping: 12 }}
        />

        {/* M badge at bottom */}
        <text
          x={cx} y={cy + 42}
          fill="rgba(255,255,255,0.12)"
          fontSize="10"
          fontFamily="monospace"
          fontWeight="bold"
          textAnchor="middle"
          letterSpacing="0.15em"
        >
          ///M
        </text>
      </svg>

      {/* Digital readout */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ paddingTop: '10px' }}
      >
        <motion.span
          className="font-mono font-bold tabular-nums"
          style={{
            fontSize: '28px',
            color: '#fff',
            textShadow: `0 0 12px ${speedColor}44`,
            lineHeight: 1,
          }}
          key={Math.round(clampedSpeed)}
          initial={{ opacity: 0.7, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.15 }}
        >
          {Math.round(clampedSpeed)}
        </motion.span>
        <span
          className="font-mono"
          style={{ fontSize: '8px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', marginTop: '2px' }}
        >
          km/h
        </span>
      </div>
    </div>
  );
}
