import { useEffect, useRef } from 'react';

const GLYPHS = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ<>/{}[]#$&*';

export function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let lastTime = 0;
    const frameInterval = 68; // Calm, subtle cadence (~15fps) for crisp readability & low CPU
    const fontSize = 14;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.ceil(width / (fontSize * 1.45));
      drops = Array.from({ length: columns }, () => Math.random() * -60);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const draw = (time: number) => {
      animationId = window.requestAnimationFrame(draw);
      if (time - lastTime < frameInterval) return;
      lastTime = time;

      const width = window.innerWidth;
      const height = window.innerHeight;

      ctx.fillStyle = 'rgba(8, 11, 18, 0.14)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < columns; i++) {
        // Keep density airy so foreground typography always commands focus
        if (i % 2 === 0 && drops[i] < 0) {
          drops[i] += 0.6;
          continue;
        }

        const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = i * fontSize * 1.45;
        const y = drops[i] * fontSize;

        if (y > 0) {
          const isCyan = (i + Math.floor(drops[i])) % 7 === 0;
          ctx.fillStyle = isCyan
            ? 'rgba(0, 229, 255, 0.34)'
            : 'rgba(0, 255, 156, 0.28)';
          ctx.fillText(char, x, y);
        }

        if (y > height + 40 && Math.random() > 0.968) {
          drops[i] = Math.random() * -18;
        }
        drops[i] += 0.92;
      }
    };

    animationId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full opacity-[0.28]"
      />
      {/* Atmospheric obsidian vignettes so text contrast remains razor sharp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(8,11,18,0.22) 0%, rgba(8,11,18,0.78) 65%, rgba(8,11,18,0.96) 100%)',
        }}
      />
      <div className="ambient-glow-green absolute -left-40 top-24 h-[34rem] w-[34rem] rounded-full blur-3xl" />
      <div className="ambient-glow-cyan absolute -right-40 top-[36rem] h-[36rem] w-[36rem] rounded-full blur-3xl" />
    </div>
  );
}
