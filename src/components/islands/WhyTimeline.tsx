import { motion, useReducedMotion } from "motion/react";
import type { ReactElement } from "react";

type Point = { icon: string; tag: string; title: string; text: string };

const icons: Record<string, ReactElement> = {
  shield: (
    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3zm-3 9l2 2 4-4" />
  ),
  cap: <path d="M2 9l10-5 10 5-10 5L2 9zm5 3.5V16c0 1.2 2.2 3 5 3s5-1.8 5-3v-3.5M22 9v6" />,
  pulse: <path d="M3 12h4l2-6 4 12 2-6h6" />,
  users: (
    <path d="M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zm-6 9c0-3.3 2.7-6 6-6s6 2.7 6 6M17 5.5a3 3 0 010 5.8M18 14.3c2 .7 3.5 2.6 3.5 5" />
  ),
  pin: (
    <>
      <path d="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
};

function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

/**
 * Desktop: horizontal timeline, equal cards alternating above and below the line.
 * A gold light travels along the line. Mobile: simple vertical timeline.
 */
export default function WhyTimeline({ points }: { points: readonly Point[] }) {
  const reduce = useReducedMotion();
  const D = reduce ? 0 : 1;
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="relative">
      {/* ---------- Desktop ---------- */}
      <div className="relative hidden lg:block [--ch:min(25svh,228px)] [@media(max-height:780px)]:[--ch:min(27svh,192px)]">
        <div className="relative" style={{ height: "calc(var(--ch) * 2 + 4.5rem)" }}>
          {/* line */}
          <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-white/10" />
          <motion.div
            className="absolute left-0 right-0 top-1/2 h-px origin-left -translate-y-1/2 bg-gradient-to-r from-gold via-gold/60 to-gold/10"
            initial={{ scaleX: reduce ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.8 * D, ease }}
          />
          {/* travelling light */}
          {!reduce && (
            <motion.div
              className="absolute top-1/2 h-[3px] w-40 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#ffe27a] to-transparent blur-[1px]"
              initial={{ left: "-10%", opacity: 0 }}
              whileInView={{ left: ["-10%", "105%"], opacity: [0, 1, 1, 0] }}
              viewport={{ once: false, amount: 0.4 }}
              transition={{ duration: 4.5, delay: 2.2, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
            />
          )}

          <ol className="absolute inset-0 grid grid-cols-5">
            {points.map((p, i) => {
              const up = i % 2 === 0;
              return (
                <motion.li
                  key={p.title}
                  className="group relative"
                  initial={{ opacity: reduce ? 1 : 0, y: up ? -18 * D : 18 * D }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8 * D, delay: (0.35 + i * 0.26) * D, ease }}
                >
                  {/* node: the Centium logo icon */}
                  <span className="absolute left-6 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
                    <span className="relative grid h-11 w-11 place-items-center">
                      <span
                        className="absolute inset-0 rounded-full bg-gold/25 motion-safe:animate-ping"
                        style={{ animationDuration: "3.2s", animationDelay: `${i * 0.5}s` }}
                      />
                      <span className="absolute inset-0 rounded-full bg-[#184851] ring-1 ring-gold/40 transition-all duration-500 group-hover:ring-gold group-hover:shadow-[0_0_28px_rgba(228,184,4,0.55)]" />
                      <img
                        src="/logo/icon-white.svg"
                        alt=""
                        aria-hidden="true"
                        className="spin-node relative h-8 w-8 drop-shadow-[0_0_6px_rgba(228,184,4,0.7)] transition-transform duration-500 group-hover:scale-110"
                      />
                    </span>
                  </span>

                  {/* stem */}
                  <span
                    className={`absolute left-6 w-px -translate-x-1/2 bg-gradient-to-b ${
                      up ? "bottom-[calc(50%+1.375rem)] h-[0.875rem] from-gold/10 to-gold/70" : "top-[calc(50%+1.375rem)] h-[0.875rem] from-gold/70 to-gold/10"
                    }`}
                  />

                  {/* card: same size every time, text always left-aligned */}
                  <div
                    className={`absolute left-0 w-[calc(100%-1rem)] ${up ? "bottom-[calc(50%+2.25rem)]" : "top-[calc(50%+2.25rem)]"}`}
                    style={{ height: "var(--ch)" }}
                  >
                    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-image border border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm transition-all duration-500 group-hover:-translate-y-1.5 group-hover:border-gold/60 group-hover:bg-white/[0.09] group-hover:shadow-[0_24px_50px_-24px_rgba(228,184,4,0.35)] [@media(max-height:780px)]:p-4">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gold/12 text-gold ring-1 ring-gold/25 transition-all duration-500 group-hover:bg-gold group-hover:text-teal-deep [@media(max-height:780px)]:h-8 [@media(max-height:780px)]:w-8">
                          <Icon name={p.icon} />
                        </span>
                        <span className="text-[12px] font-medium uppercase tracking-[0.24em] text-gold">{p.tag}</span>
                      </div>
                      <h3 className="mt-4 min-w-0 text-balance font-heading text-[min(1.4vw,2.9svh)] font-light leading-[1.2] text-white [@media(max-height:780px)]:mt-3">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.55] text-white/75 [@media(max-height:780px)]:text-[13.5px] [@media(max-height:780px)]:leading-[1.45]">
                        {p.text}
                      </p>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* ---------- Mobile ---------- */}
      <ol className="relative space-y-8 border-l border-white/15 pl-8 lg:hidden">
        {points.map((p) => (
          <motion.li
            key={p.title}
            className="relative"
            initial={{ opacity: reduce ? 1 : 0, y: 16 * D }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7 * D }}
          >
            <span className="absolute -left-[39px] top-1.5 block h-3 w-3 rounded-full bg-gold shadow-[0_0_14px_rgba(228,184,4,0.8)]" />
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gold/12 text-gold ring-1 ring-gold/25">
                <Icon name={p.icon} />
              </span>
              <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-gold">{p.tag}</span>
            </div>
            <h3 className="mt-3 font-heading text-[22px] font-light text-white">{p.title}</h3>
            <p className="mt-1.5 text-[14px] leading-[1.6] text-white/70">{p.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
