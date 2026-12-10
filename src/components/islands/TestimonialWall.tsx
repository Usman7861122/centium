import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type R = { quote: string; name: string; detail: string; tag: string };

const Stars = () => (
  <div className="flex gap-1 text-gold" role="img" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8L12 2.5z" /></svg>
    ))}
  </div>
);

const initials = (n: string) => (n.includes(" and ") ? n.split(" and ").map((x) => x[0]) : n.split(" ").map((x) => x[0])).join("").slice(0, 2);

export default function TestimonialWall({ items }: { items: R[] }) {
  const tags = useMemo(() => ["All", ...Array.from(new Set(items.map((i) => i.tag)))], [items]);
  const [tag, setTag] = useState("All");
  const shown = tag === "All" ? items : items.filter((i) => i.tag === tag);

  return (
    <div>
      <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filter reviews">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tag === t}
            onClick={() => setTag(t)}
            className={`cursor-pointer rounded-full border px-5 py-2.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${tag === t ? "border-teal-deep bg-teal-deep text-white" : "border-teal-deep/25 text-teal-deep hover:border-gold"}`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-12 columns-1 gap-6 md:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {shown.map((r) => (
            <motion.figure
              layout
              key={r.name + r.quote}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-6 break-inside-avoid rounded-image border border-teal-deep/12 bg-white p-8 shadow-[0_18px_40px_-28px_rgba(24,72,81,0.4)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/60"
            >
              <svg viewBox="0 0 48 36" className="absolute right-7 top-7 h-7 w-9 text-gold/25" fill="currentColor" aria-hidden="true"><path d="M0 36V20C0 8 6 1 18 0v6C12 7 9 10 9 16h9v20H0zm27 0V20C27 8 33 1 45 0v6c-6 1-9 4-9 10h9v20H27z" /></svg>
              <Stars />
              <blockquote className="mt-5 text-[17px] leading-[1.7] text-ink/80">{r.quote}</blockquote>
              <figcaption className="mt-7 flex items-center gap-4 border-t border-teal-deep/10 pt-6">
                <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-teal-deep font-heading text-[1.05rem] text-white" aria-hidden="true">{initials(r.name)}</span>
                <span>
                  <span className="block text-[15.5px] font-medium text-ink">{r.name}</span>
                  <span className="block text-[13.5px] text-ink/55">{r.detail}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
