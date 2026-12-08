import { useEffect, useRef } from 'react';

interface PetalsCanvasProps {
  desktopCount: number;
  mobileCount: number;
  className?: string;
}

interface Petal {
  x: number;
  y: number;
  s: number;
  vy: number;
  vx: number;
  rot: number;
  vr: number;
  ph: number;
  f: number;
}

export function PetalsCanvas({ desktopCount, mobileCount, className = 'petals' }: PetalsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let petals: Petal[] = [];
    let visible = true;
    let rafId = 0;
    let lastTime = performance.now();

    const spawn = (initial: boolean): Petal => ({
      x: (Math.random() * 1.2 - 0.1) * W,
      y: initial ? Math.random() * H : -20 - Math.random() * H * 0.3,
      s: 6 + Math.random() * 7,
      vy: 26 + Math.random() * 30,
      vx: 14 + Math.random() * 22,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() * 2 - 1) * 1.1,
      ph: Math.random() * Math.PI * 2,
      f: 0.6 + Math.random() * 0.9,
    });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      W = Math.max(1, rect.width || window.innerWidth);
      H = Math.max(1, rect.height || window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = window.innerWidth < 760 ? mobileCount : desktopCount;
      if (petals.length !== targetCount) {
        petals = Array.from({ length: targetCount }, () => spawn(true));
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) {
          lastTime = performance.now();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    const drawPetal = (p: Petal) => {
      const s = p.s;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(p.ph)));

      const grad = ctx.createLinearGradient(-s, 0, s, 0);
      grad.addColorStop(0, 'rgba(250, 214, 218, 0.95)');
      grad.addColorStop(1, 'rgba(236, 160, 172, 0.9)');
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(-s, 0);
      ctx.quadraticCurveTo(-0.2 * s, -0.75 * s, s, -0.12 * s);
      ctx.lineTo(0.72 * s, 0);
      ctx.lineTo(s, 0.12 * s);
      ctx.quadraticCurveTo(-0.2 * s, 0.75 * s, -s, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.ph += dt * p.f * 2;
        p.x += (p.vx + Math.sin(p.ph) * 18) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;

        if (p.y > H + 20 || p.x > W + 30) {
          petals[i] = spawn(false);
        } else {
          drawPetal(p);
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [desktopCount, mobileCount]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
