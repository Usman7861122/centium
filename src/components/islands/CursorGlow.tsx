import { useEffect, useRef } from "react";

/**
 * Soft gold light that follows the cursor across the whole section it sits in.
 * Put it as a child of a `relative` section. It never blocks clicks.
 */
export default function CursorGlow({ size = 240, strength = 0.1 }: { size?: number; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = (el?.closest("section") as HTMLElement | null) ?? el?.parentElement;
    if (!el || !host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let tx = 0, ty = 0, x = 0, y = 0, o = 0, to = 0, raf = 0, first = true;

    const loop = () => {
      x += (tx - x) * 0.6;
      y += (ty - y) * 0.6;
      o += (to - o) * 0.18;
      el.style.setProperty("--gx", `${x}px`);
      el.style.setProperty("--gy", `${y}px`);
      el.style.opacity = String(o);
      raf = Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3 || Math.abs(to - o) > 0.01 ? requestAnimationFrame(loop) : 0;
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(loop); };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = host.getBoundingClientRect();
      tx = e.clientX - r.left;
      ty = e.clientY - r.top;
      if (first) { x = tx; y = ty; first = false; }
      to = 1;
      start();
    };
    const onLeave = () => { to = 0; first = true; start(); };

    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-0 mix-blend-screen"
      style={{
        background: `radial-gradient(circle ${size}px at var(--gx, -999px) var(--gy, -999px), rgba(232,198,110,${strength}) 0%, rgba(217,178,90,${strength * 0.4}) 40%, transparent 75%)`,
      }}
    />
  );
}
