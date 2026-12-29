import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface NavChild { label: string; href: string }
interface NavItem { label: string; href: string; children?: NavChild[] }

interface Props {
  items: NavItem[];
  cta: { label: string; href: string };
  /** true when the page starts with a dark hero image (white logo + text at the top) */
  overHero?: boolean;
  currentPath?: string;
}

/** Logo. The dotted icon and the word mark stay still. */
function LogoLayer({ src, mark, visible, alt }: { src: string; mark: string; visible: boolean; alt: string }) {
  return (
    <span aria-hidden={alt ? undefined : true} className={`absolute inset-0 transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
      {/* icon: the left part of the logo, cut out and turned around its own centre */}
      <img src={mark} alt="" aria-hidden="true" className="absolute left-0 top-0 aspect-square h-full w-auto max-w-none" />
      {/* word mark: same image with the icon cut away */}
      <img src={src} alt={alt} className="h-full w-auto [clip-path:inset(0_0_0_18.5%)]" />
    </span>
  );
}

export default function Header({ items, cta, overHero = false, currentPath = "/" }: Props) {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const mega = openMenu !== null;
  const setMega = (v: boolean) => { if (!v) setOpenMenu(null); };
  const closeTimer = useRef<number | undefined>(undefined);

  // Open right away, close after a short pause so moving the mouse never makes it flicker.
  const openMega = (label: string) => { window.clearTimeout(closeTimer.current); setOpenMenu(label); };
  const closeMega = (delay = 160) => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(false), delay);
  };

  // Scroll behavior: solid bar after 24px, hide when scrolling down, show when scrolling up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (y > 120 && y > last + 4) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu: lock page scroll and close with Escape
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMega(false); } };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = overHero && !scrolled && !open && !mega; // white text on dark hero
  const textColor = light ? "text-white" : "text-ink";

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hidden && !open && !mega ? "-100%" : 0 }}
        transition={{ duration: reduce ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
        className={[
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          mega
            ? "bg-ivory border-b border-teal-deep/10"
            : scrolled || open
            ? "bg-ivory/85 backdrop-blur-xl border-b border-teal-deep/10"
            : "bg-transparent border-b border-transparent",
        ].join(" ")}
        onMouseLeave={() => closeMega()}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setMega(false); }}
      >
        <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 lg:px-8 min-[1500px]:px-12">
          {/* Logo */}
          <a href="/" aria-label="Centium Health, home" className="relative block h-11 flex-none">
            {/* invisible copy keeps the link the right size */}
            <img src="/logo/logo-horizontal.svg" alt="" aria-hidden="true" className="invisible h-full w-auto" />
            <LogoLayer src="/logo/logo-horizontal.svg" mark="/logo/mark-horizontal.svg" visible={!light} alt="Centium Health" />
            <LogoLayer src="/logo/logo-horizontal-on-dark.svg" mark="/logo/mark-on-dark.svg" visible={light} alt="" />
          </a>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-4 min-[1380px]:flex min-[1500px]:gap-6 min-[1380px]:pl-6">
            {items.map((l) => {
              const active = currentPath === l.href || (l.href !== "/" && currentPath.startsWith(l.href + "/"));
              const has = !!l.children;
              const isOpen = openMenu === l.label;
              return (
                <div key={l.label} className="relative" onMouseEnter={() => (has ? openMega(l.label) : closeMega(0))}>
                  <a
                    href={l.href}
                    aria-haspopup={has ? "true" : undefined}
                    aria-expanded={has ? isOpen : undefined}
                    onFocus={has ? () => openMega(l.label) : undefined}
                    aria-current={active ? "page" : undefined}
                    className={`group relative whitespace-nowrap text-[11.5px] font-medium uppercase tracking-[0.06em] transition-colors duration-500 min-[1500px]:text-[12px] min-[1500px]:tracking-[0.14em] ${textColor}`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      {l.label}
                      {has && <svg aria-hidden="true" viewBox="0 0 10 6" className={`h-[6px] w-[10px] flex-none transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1l4 4 4-4" /></svg>}
                    </span>
                    <span className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ${active || isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                  </a>
                  <AnimatePresence>
                    {has && isOpen && (
                      <motion.ul
                        key="dd"
                        initial={reduce ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: reduce ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full z-50 mt-5 min-w-[17rem] -translate-x-1/2 rounded-image border border-teal-deep/10 bg-ivory p-2 shadow-[0_28px_50px_-24px_rgba(24,72,81,0.4)]"
                      >
                        {l.children!.map((c) => (
                          <li key={c.href + c.label}>
                            <a href={c.href} onClick={() => setMega(false)} className="group/l flex items-center gap-3 rounded-md px-4 py-2.5 text-[14.5px] normal-case tracking-normal text-ink/85 transition-colors hover:bg-teal-deep/[0.06] hover:text-teal-deep">
                              <span aria-hidden="true" className="h-px w-2.5 flex-none bg-gold/70 transition-all duration-300 group-hover/l:w-4" />
                              {c.label}
                            </a>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
            <a
              href={cta.href}
              className={`btn-glow border px-4 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] whitespace-nowrap transition-all duration-500 ${
                light
                  ? "border-white/70 text-white hover:bg-white hover:text-teal-deep"
                  : "border-teal-deep text-teal-deep hover:bg-teal-deep hover:text-white"
              }`}
            >
              {cta.label}
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`relative flex h-11 w-11 items-center justify-center min-[1380px]:hidden ${textColor}`}
          >
            <span
              className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
                open ? "translate-y-0 rotate-45" : "-translate-y-[5px]"
              }`}
            />
            <span
              className={`absolute h-px w-6 bg-current transition-transform duration-300 ${
                open ? "translate-y-0 -rotate-45" : "translate-y-[5px]"
              }`}
            />
          </button>
        </div>

        </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35 }}
            className="fixed inset-0 z-40 flex flex-col justify-between gap-8 overflow-y-auto bg-teal-deep px-6 pb-10 pt-28 text-white min-[1380px]:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="space-y-6">
                {items.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.05 + i * 0.04, duration: 0.5, ease: "easeOut" }}
                  >
                    <div className="flex items-center justify-between">
                      <a href={l.href} onClick={() => setOpen(false)} className="font-heading text-[1.75rem] font-light tracking-wide">{l.label}</a>
                      {l.children && (
                        <button type="button" onClick={() => setMobileOpen(mobileOpen === l.label ? null : l.label)} aria-expanded={mobileOpen === l.label} aria-label={`Show ${l.label} links`} className="flex h-11 w-11 items-center justify-center text-gold">
                          <span aria-hidden="true" className={`text-xl transition-transform duration-300 ${mobileOpen === l.label ? "rotate-180" : ""}`}>⌄</span>
                        </button>
                      )}
                    </div>
                    {l.children && mobileOpen === l.label && (
                      <ul className="mt-2 space-y-1 border-l border-gold/40 pl-5">
                        {l.children.map((c) => (<li key={c.href + c.label}><a href={c.href} onClick={() => setOpen(false)} className="block py-1.5 text-[15.5px] font-light text-white/85">{c.label}</a></li>))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.a
              href={cta.href}
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.5 }}
              className="btn-glow self-start bg-gold px-8 py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] text-teal-deep"
            >
              {cta.label}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
