'use client';

// ---------------------------------------------------------------------------
// AmbientLighting – CSS-based atmospheric glow overlay
// Layers a vignette, pulsing accent-colour glows, and a faint noise texture
// to give the viewport a premium automotive-showroom ambience.
// ---------------------------------------------------------------------------

interface AmbientLightingProps {
  /** Accent colour for the ambient glows (default BMW Blue #1c69d4) */
  color?: string;
  /** Overall intensity 0–1 (default 0.3) */
  intensity?: number;
}

export default function AmbientLighting({
  color = '#1c69d4',
  intensity = 0.3,
}: AmbientLightingProps) {
  // Scale the raw opacity by the intensity knob
  const glowOpacity = (0.05 * intensity) / 0.3; // ~5 % at default intensity
  const secondaryOpacity = (0.035 * intensity) / 0.3;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-3"
      aria-hidden="true"
    >
      {/* 1 ── Vignette: dark edges, transparent centre */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, rgba(0,0,0,0.45) 100%)',
        }}
      />

      {/* 2 ── Primary accent glow – top-centre, slow pulse */}
      <div
        className="absolute inset-0 animate-[ambientPulse_8s_ease-in-out_infinite]"
        style={{
          background: `radial-gradient(ellipse 60% 40% at 50% 0%, ${color} 0%, transparent 70%)`,
          '--ambient-opacity-low': `${glowOpacity}`,
          '--ambient-opacity-high': `${glowOpacity * 1.6}`,
        } as React.CSSProperties}
      />

      {/* 3 ── Secondary accent glow – bottom-right, offset pulse */}
      <div
        className="absolute inset-0 animate-[ambientPulse_10s_ease-in-out_infinite_2s]"
        style={{
          background: `radial-gradient(ellipse 35% 30% at 85% 90%, ${color} 0%, transparent 70%)`,
          '--ambient-opacity-low': `${secondaryOpacity}`,
          '--ambient-opacity-high': `${secondaryOpacity * 1.6}`,
        } as React.CSSProperties}
      />

      {/* 4 ── Subtle noise texture overlay (pure CSS) */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px),' +
            'repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
          backgroundSize: '4px 4px',
        }}
      />
    </div>
  );
}
