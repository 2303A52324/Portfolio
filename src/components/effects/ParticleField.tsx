'use client';

import { useEffect, useRef, useCallback } from 'react';

// ---------------------------------------------------------------------------
// ParticleField – Canvas-based floating particle system
// Creates a subtle ambient atmosphere of glowing dust motes drifting upward,
// reminiscent of floating particles in a premium automotive showroom.
// ---------------------------------------------------------------------------

interface ParticleFieldProps {
  /** Number of particles to render (default 50) */
  density?: number;
  /** Particle colour – hex string (default HUD Cyan #00f5ff) */
  color?: string;
  /** Base drift speed multiplier (default 0.5) */
  speed?: number;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  opacity: number;
  velocityY: number;
  velocityX: number;
  /** Individual drift phase so particles don't move in lockstep */
  driftPhase: number;
}

/** Parse a hex colour string into [r, g, b] */
function hexToRgb(hex: string): [number, number, number] {
  const sanitised = hex.replace('#', '');
  const bigint = parseInt(sanitised, 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
}

export default function ParticleField({
  density = 50,
  color = '#00f5ff',
  speed = 0.5,
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);

  // ---- Particle factory --------------------------------------------------
  const createParticle = useCallback(
    (width: number, height: number, startAtBottom = false): Particle => ({
      x: Math.random() * width,
      y: startAtBottom ? height + Math.random() * 20 : Math.random() * height,
      size: 1 + Math.random() * 2, // 1–3 px radius
      opacity: 0.1 + Math.random() * 0.5, // 0.1–0.6
      velocityY: -(0.15 + Math.random() * 0.35) * speed, // upward drift
      velocityX: (Math.random() - 0.5) * 0.3 * speed, // slight lateral wander
      driftPhase: Math.random() * Math.PI * 2,
    }),
    [speed],
  );

  // ---- Main effect -------------------------------------------------------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const [r, g, b] = hexToRgb(color);

    // Size canvas to viewport
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Initialise particle pool
    particlesRef.current = Array.from({ length: density }, () =>
      createParticle(canvas.width, canvas.height),
    );

    // ---- Animation loop ---------------------------------------------------
    let elapsed = 0;
    const animate = () => {
      elapsed += 0.016; // ~60 fps timestep for drift phase
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const p of particlesRef.current) {
        // Lateral sine-wave wander layered on top of base velocityX
        const sway = Math.sin(elapsed * 0.6 + p.driftPhase) * 0.25;

        p.x += p.velocityX + sway * speed;
        p.y += p.velocityY;

        // Wrap particles that leave the viewport
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        // Draw glowing dot with radial gradient
        const gradient = ctx.createRadialGradient(
          p.x, p.y, 0,
          p.x, p.y, p.size * 2.5,
        );
        gradient.addColorStop(0, `rgba(${r},${g},${b},${p.opacity})`);
        gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    // ---- Cleanup ----------------------------------------------------------
    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [density, color, speed, createParticle]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-5"
      aria-hidden="true"
    />
  );
}
