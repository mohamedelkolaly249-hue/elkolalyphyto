import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

export const GoldenParticles: React.FC<{ intensity?: 'subtle' | 'celebration' }> = ({
  intensity = 'subtle',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const count = intensity === 'celebration' ? 75 : 38;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.1 + 0.7,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(Math.random() * 0.35 + 0.12),
      alpha: Math.random() * 0.55 + 0.15,
      phase: Math.random() * Math.PI * 2,
    }));

    const render = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx + Math.sin(t * 0.0008 + p.phase) * 0.15;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        const twinkle = p.alpha * (0.65 + 0.35 * Math.sin(t * 0.002 + p.phase));
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        grad.addColorStop(0, `rgba(240, 212, 114, ${twinkle})`);
        grad.addColorStop(0.5, `rgba(212, 175, 55, ${twinkle * 0.55})`);
        grad.addColorStop(1, 'rgba(212, 175, 55, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [intensity]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Deep emerald radial laboratory atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 15%, rgba(12, 92, 74, 0.38) 0%, transparent 50%), radial-gradient(circle at 82% 80%, rgba(212, 175, 55, 0.08) 0%, transparent 45%), linear-gradient(180deg, #022B25 0%, #011B17 100%)',
        }}
      />
      {/* Subtle botanical SVG filigree corners */}
      <svg
        className="absolute -top-8 -left-8 h-72 w-72 text-[#D4AF37]/[0.07]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M15 180 C45 120, 80 80, 170 20 M55 135 C35 100, 50 65, 90 55 C85 95, 70 120, 55 135 Z M105 90 C90 55, 115 30, 150 28 C142 62, 125 80, 105 90 Z M80 120 C115 110, 145 125, 155 155 C120 155, 95 140, 80 120 Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
      <svg
        className="absolute -right-8 -bottom-8 h-72 w-72 rotate-180 text-[#D4AF37]/[0.07]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path
          d="M15 180 C45 120, 80 80, 170 20 M55 135 C35 100, 50 65, 90 55 C85 95, 70 120, 55 135 Z M105 90 C90 55, 115 30, 150 28 C142 62, 125 80, 105 90 Z M80 120 C115 110, 145 125, 155 155 C120 155, 95 140, 80 120 Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};
