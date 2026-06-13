'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface RPMGaugeProps {
  rpm: number;
  maxRPM?: number;
}

export default function RPMGauge({ rpm, maxRPM = 8000 }: RPMGaugeProps) {
  const size = 200;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 80;
  const startAngle = -225;
  const endAngle = 45;
  const totalSweep = endAngle - startAngle;
  const redlineRPM = 6000;

  const clampedRPM = Math.min(Math.max(rpm, 0), maxRPM);
  const needleAngle = startAngle + (clampedRPM / maxRPM) * totalSweep;

  const segments = useMemo(() => {
    const segCount = 32;
    const segs: { startA: number; endA: number; active: boolean; redzone: boolean }[] = [];
    for (let i = 0; i < segCount; i++) {
      const fraction = i / segCount;
      const nextFraction = (i + 1) / segCount;
      const rpmAtSeg = fraction * maxRPM;
      const sA = startAngle + fraction * totalSweep;
      const eA = startAngle + nextFraction * totalSweep - 1;
      segs.push({
        startA: sA,
        endA: eA,
        active: rpmAtSeg <= clampedRPM,
        redzone: rpmAtSeg >= redlineRPM,
      });
    }
    return segs;
  }, [clampedRPM, maxRPM, startAngle, totalSweep, redlineRPM]);

  const markings = useMemo(() => {
    const marks: { value: number; x1: number; y1: number; x2: number; y2: number; lx: number; ly: number }[] = [];
    for (let v = 0; v <= 8; v++) {
      const fraction = (v * 1000) / maxRPM;
      const angle = (startAngle + fraction * totalSweep) * (Math.PI / 180);
      const innerR = radius - 8;
      const outerR = radius + 2;
      const labelR = radius - 22;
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
  }, [maxRPM, cx, cy, radius, startAngle, totalSweep]);

  const segmentArc = (sA: number, eA: number, r: number) => {
    const sr = sA * (Math.PI / 180);
    const er = eA * (Math.PI / 180);
    const x1 = cx + r * Math.cos(sr);
    const y1 = cy + r * Math.sin(sr);
    const x2 = cx + r * Math.cos(er);
    const y2 = cy + r * Math.sin(er);
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
  };

  const needleEnd = useMemo(() => {
    const rad = needleAngle * (Math.PI / 180);
    return {
      x: cx + (radius - 12) * Math.cos(rad),
      y: cy + (radius - 12) * Math.sin(rad),
    };
  }, [cx, cy, radius, needleAngle]);

  const rpmColor = clampedRPM >= redlineRPM ? '#e22718' : '#00f5ff';

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <filter id="rpm-needle-glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="rpm-seg-glow">
            <feGaussianBlur stdDeviation="1.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background ring */}
        <circle cx={cx} cy={cy} r={radius + 6} fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="12" />

        {/* Segments */}
        {segments.map((seg, i) => (
          <path
            key={i}
            d={segmentArc(seg.startA, seg.endA, radius)}
            fill="none"
            stroke={
              seg.active
                ? seg.redzone
                  ? '#e22718'
                  : '#00d4ff'
                : seg.redzone
                  ? 'rgba(226,39,24,0.15)'
                  : 'rgba(255,255,255,0.06)'
            }
            strokeWidth="5"
            strokeLinecap="butt"
            opacity={seg.active ? (seg.redzone ? 0.9 : 0.7) : 1}
            filter={seg.active ? 'url(#rpm-seg-glow)' : undefined}
          />
        ))}

        {/* Redline zone overlay marker */}
        {(() => {
          const redFrac = redlineRPM / maxRPM;
          const redAngle = startAngle + redFrac * totalSweep;
          const rad = redAngle * (Math.PI / 180);
          const x = cx + (radius + 10) * Math.cos(rad);
          const y = cy + (radius + 10) * Math.sin(rad);
          return (
            <text
              x={x} y={y}
              fill="rgba(226,39,24,0.4)"
              fontSize="7"
              fontFamily="monospace"
              textAnchor="middle"
              dominantBaseline="central"
            >
              RED
            </text>
          );
        })()}

        {/* Tick marks & labels */}
        {markings.map((m) => (
          <g key={m.value}>
            <line
              x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2}
              stroke={m.value >= 6 ? 'rgba(226,39,24,0.6)' : 'rgba(255,255,255,0.4)'}
              strokeWidth="1.5"
            />
            <text
              x={m.lx} y={m.ly}
              fill={m.value >= 6 ? 'rgba(226,39,24,0.5)' : 'rgba(255,255,255,0.4)'}
              fontSize="9"
              fontFamily="monospace"
              fontWeight="bold"
              textAnchor="middle"
              dominantBaseline="central"
            >
              {m.value}
            </text>
          </g>
        ))}

        {/* Needle */}
        <motion.line
          x1={cx} y1={cy}
          x2={needleEnd.x} y2={needleEnd.y}
          stroke={rpmColor}
          strokeWidth="2"
          strokeLinecap="round"
          filter="url(#rpm-needle-glow)"
          initial={false}
          animate={{ x2: needleEnd.x, y2: needleEnd.y }}
          transition={{ type: 'spring', stiffness: 80, damping: 12 }}
        />

        {/* Needle center cap */}
        <circle cx={cx} cy={cy} r="4" fill="#1a1a1a" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="2" fill={rpmColor} />

        {/* Needle glow tip */}
        <motion.circle
          cx={needleEnd.x} cy={needleEnd.y} r="3"
          fill={rpmColor}
          opacity={0.5}
          filter="url(#rpm-needle-glow)"
          initial={false}
          animate={{ cx: needleEnd.x, cy: needleEnd.y }}
          transition={{ type: 'spring', stiffness: 80, damping: 12 }}
        />

        {/* Label */}
        <text
          x={cx} y={cy + 42}
          fill="rgba(255,255,255,0.12)"
          fontSize="7"
          fontFamily="monospace"
          textAnchor="middle"
          letterSpacing="0.12em"
        >
          RPM ×1000
        </text>
      </svg>

      {/* Digital RPM readout */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        style={{ paddingTop: '8px' }}
      >
        <motion.span
          className="font-mono font-bold tabular-nums"
          style={{
            fontSize: '26px',
            color: clampedRPM >= redlineRPM ? '#e22718' : '#fff',
            textShadow: `0 0 12px ${rpmColor}44`,
            lineHeight: 1,
          }}
          key={Math.round(clampedRPM / 100)}
          initial={{ opacity: 0.7, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.15 }}
        >
          {Math.round(clampedRPM)}
        </motion.span>
        <span
          className="font-mono"
          style={{ fontSize: '8px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em', marginTop: '2px' }}
        >
          RPM
        </span>
      </div>
    </div>
  );
}
