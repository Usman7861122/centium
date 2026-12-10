import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * The Centium dot mark as a living field.
 * - Rings turn very slowly, and every dot drifts a little on its own.
 * - Near the cursor, dots move away, grow and glow, then settle back.
 * - Moving the cursor leaves a trail of tiny white and gold particles.
 * Drawn on a canvas (800 x 800 units) so it stays smooth.
 */
const VIEW = 800;
const C = VIEW / 2;
const REACH = 150; // how far the cursor affects dots (in view units)

const rings = [
  { r: 62, n: 7, size: 2.4, dur: 140, dir: 1 },
  { r: 124, n: 13, size: 2.9, dur: 180, dir: -1 },
  { r: 186, n: 19, size: 3.5, dur: 220, dir: 1 },
  { r: 248, n: 25, size: 4.1, dur: 260, dir: -1 },
  { r: 310, n: 31, size: 4.7, dur: 300, dir: 1 },
  { r: 372, n: 37, size: 5.3, dur: 340, dir: -1 },
];

interface Dot {
  a0: number;
  r: number;
  size: number;
  w: number; // turning speed (radians per second)
  alpha: number;
  seed: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  size: number;
  gold: boolean;
}

function makeDots(): Dot[] {
  const dots: Dot[] = [];
  rings.forEach((ring, i) => {
    for (let k = 0; k < ring.n; k++) {
      dots.push({
        a0: (k / ring.n) * Math.PI * 2 + i * 0.35,
        r: ring.r,
        size: ring.size,
        w: (ring.dir * Math.PI * 2) / ring.dur,
        alpha: 0.2 + i * 0.06,
        seed: Math.random() * 100,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
      });
    }
  });
  return dots;
}

export default function HeroDots({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dots = makeDots();
    const particles: Particle[] = [];
    const mouse = { x: -999, y: -999, active: false, energy: 0, lastX: -999, lastY: -999 };
    let size = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      size = rect.width;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onMove = (e: PointerEvent) => {
      if (reduce || e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * VIEW;
      const y = ((e.clientY - rect.top) / rect.height) * VIEW;
      const inside = x > -60 && x < VIEW + 60 && y > -60 && y < VIEW + 60;
      mouse.active = inside;
      if (!inside) return;
      const moved = Math.hypot(x - mouse.lastX, y - mouse.lastY);
      mouse.x = x;
      mouse.y = y;
      if (mouse.lastX > -900) {
        mouse.energy = Math.min(1, mouse.energy + moved / 120);
        const count = Math.min(3, 1 + Math.floor(moved / 14));
        for (let i = 0; i < count && particles.length < 160; i++) {
          particles.push({
            x: x + (Math.random() - 0.5) * 8,
            y: y + (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 0.9,
            vy: (Math.random() - 0.5) * 0.9 - 0.15,
            life: 1,
            decay: 0.011 + Math.random() * 0.01,
            size: 0.8 + Math.random() * 1.9,
            gold: Math.random() < 0.28,
          });
        }
      }
      mouse.lastX = x;
      mouse.lastY = y;
    };
    const onLeave = () => {
      mouse.active = false;
      mouse.lastX = -999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !raf && !reduce) raf = requestAnimationFrame(frame);
    });
    io.observe(canvas);

    const draw = (s: number) => {
      const k = (size / VIEW) * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(k, 0, 0, k, 0, 0);

      // Soft golden glow under the cursor
      if (mouse.active && mouse.energy > 0.02) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 110);
        g.addColorStop(0, `rgba(217,178,90,${0.2 * mouse.energy})`);
        g.addColorStop(1, "rgba(217,178,90,0)");
        ctx.fillStyle = g;
        ctx.fillRect(mouse.x - 110, mouse.y - 110, 220, 220);
      }

      // Dots
      for (const d of dots) {
        const ang = d.a0 + d.w * s;
        const bx = C + Math.cos(ang) * d.r + Math.sin(s * 0.7 + d.seed) * 2.4;
        const by = C + Math.sin(ang) * d.r + Math.cos(s * 0.55 + d.seed * 1.3) * 2.4;

        let near = 0;
        if (!reduce) {
          const dx = bx + d.ox - mouse.x;
          const dy = by + d.oy - mouse.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (mouse.active && dist < REACH) {
            near = 1 - dist / REACH;
            const f = near * near * 2.1;
            d.vx += (dx / dist) * f;
            d.vy += (dy / dist) * f;
          }
          d.vx += -d.ox * 0.04;
          d.vy += -d.oy * 0.04;
          d.vx *= 0.88;
          d.vy *= 0.88;
          d.ox += d.vx;
          d.oy += d.vy;
        }

        ctx.beginPath();
        ctx.arc(bx + d.ox, by + d.oy, d.size * (1 + near * 0.7), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${Math.min(0.95, d.alpha + near * 0.55)})`;
        ctx.fill();
      }

      // Center gold dot, breathing
      const pulse = 1 + 0.35 * (0.5 + 0.5 * Math.sin((s / 7) * Math.PI * 2));
      ctx.beginPath();
      ctx.arc(C, C, 9 * (reduce ? 1 : pulse), 0, Math.PI * 2);
      ctx.fillStyle = "#d9b25a";
      ctx.globalAlpha = 0.9;
      ctx.fill();
      ctx.globalAlpha = 1;

      // Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? `rgba(228,184,4,${p.life * 0.9})` : `rgba(255,255,255,${p.life * 0.8})`;
        ctx.fill();
      }
      mouse.energy *= 0.96;
    };

    const start = performance.now();
    const frame = (now: number) => {
      raf = 0;
      draw((now - start) / 1000);
      if (visible) raf = requestAnimationFrame(frame);
    };

    if (reduce) draw(0);
    else raf = requestAnimationFrame(frame);
    requestAnimationFrame(() => setReady(true));

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute max-w-none transition-opacity duration-[2400ms] ease-out ${
        compact
          ? "right-[-30%] top-1/2 h-[190%] w-auto -translate-y-1/2 aspect-square [mask-image:radial-gradient(circle,#000_50%,transparent_74%)] sm:right-[-6%] sm:h-[210%] sm:[mask-image:linear-gradient(to_left,#000_40%,transparent_85%)]"
          : "left-1/2 top-[34%] h-[112vw] w-[112vw] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(circle,#000_52%,transparent_74%)] sm:left-auto sm:right-[-55vh] sm:top-1/2 sm:h-[118vh] sm:w-[118vh] sm:translate-x-0 sm:[mask-image:linear-gradient(to_left,#000_45%,transparent_85%)] lg:-right-[12vh] lg:h-[104vh] lg:w-[104vh] lg:[mask-image:linear-gradient(to_left,#000_45%,transparent_88%)]"
      } ${
        ready ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
