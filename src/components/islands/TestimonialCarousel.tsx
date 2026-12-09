import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface Item { quote: string; name: string; detail: string }
interface Props { items: readonly Item[]; note: string; interval?: number }

/** Quotes that change on their own. Arrows, dots, swipe and keys also work. Pauses on hover. */
export default function TestimonialCarousel({ items, note, interval = 7000 }: Props) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const n = items.length;

  const go = useCallback((to: number, d: number) => { setDir(d); setI(((to % n) + n) % n); }, [n]);
  const next = useCallback(() => go(i + 1, 1), [go, i]);
  const prev = useCallback(() => go(i - 1, -1), [go, i]);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(next, interval);
    return () => clearTimeout(t);
  }, [i, paused, reduce, next, interval]);

  const it = items[i];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Patient testimonials"
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); }}
      className="outline-none"
    >
      <svg viewBox="0 0 48 36" className="h-9 w-12 text-gold" fill="currentColor" aria-hidden="true">
        <path d="M0 36V21.6C0 9.6 6.4 2.4 18 0l2.4 5.2C13.6 7.2 10.4 11 10 16h9.6V36H0Zm27.6 0V21.6C27.6 9.6 34 2.4 45.6 0L48 5.2c-6.8 2-10 5.8-10.4 10.8h9.6V36h-19.6Z" />
      </svg>

      {/* All slides sit in one grid cell, so the height never jumps. */}
      <div className="relative mt-6 grid">
        {items.map((s, k) => (
          <div key={k} aria-hidden="true" className="invisible col-start-1 row-start-1">
            <p className="text-balance font-heading text-[max(1.6rem,min(2.5vw,4.8svh))] font-light leading-[1.3]">{s.quote}</p>
            <p className="mt-6 text-[14px]">{s.name}, {s.detail}</p>
          </div>
        ))}
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.figure
            key={i}
            custom={dir}
            className="col-start-1 row-start-1 m-0"
            aria-live={paused ? "polite" : "off"}
            initial={{ opacity: 0, x: reduce ? 0 : 36 * dir }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduce ? 0 : -36 * dir }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            drag={reduce ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => { if (info.offset.x < -60) next(); else if (info.offset.x > 60) prev(); }}
          >
            <blockquote className="text-balance font-heading text-[max(1.6rem,min(2.5vw,4.8svh))] font-light leading-[1.3] tracking-[-0.01em] text-ink">
              {it.quote}
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-4 text-[14px] text-ink/70">
              <span className="h-px w-10 bg-gold" />
              {it.name}, {it.detail}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex items-center justify-between gap-6 lg:mt-[min(3.5rem,6svh)]">
        <div className="flex items-center gap-3">
          {items.map((_, k) => (
            <button
              key={k}
              type="button"
              aria-label={`Show testimonial ${k + 1}`}
              aria-current={k === i}
              onClick={() => go(k, k > i ? 1 : -1)}
              className="group relative h-6 w-10 cursor-pointer"
            >
              <span className="absolute left-0 right-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-teal-deep/15" />
              <span
                key={k === i ? `a${i}${paused}` : `b${k}`}
                className={`absolute left-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gold ${k === i ? "" : "w-0"}`}
                style={k === i ? { width: reduce || paused ? "100%" : undefined, animation: reduce || paused ? "none" : `tc-fill ${interval}ms linear forwards` } : undefined}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          {[{ l: "Previous testimonial", f: prev, d: "M15 5l-7 7 7 7" }, { l: "Next testimonial", f: next, d: "M9 5l7 7-7 7" }].map((b) => (
            <button
              key={b.l}
              type="button"
              aria-label={b.l}
              onClick={b.f}
              className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-teal-deep/25 text-teal-deep transition-all duration-300 hover:border-gold hover:bg-gold/10 hover:text-teal-deep"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={b.d} /></svg>
            </button>
          ))}
        </div>
      </div>
      <p className="mt-5 text-[12px] text-ink/50">{note}</p>
    </div>
  );
}
