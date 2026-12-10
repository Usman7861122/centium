import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface NavLink {
  label: string;
  href: string;
}

interface Props {
  links: NavLink[];
  cta: NavLink;
  /** "dark" = header sits on a dark/photo hero, so logo and text are white until you scroll */
  overHero?: boolean;
  currentPath?: string;
  groups?: MenuGroup[];
  servicesCta?: { label: string; secondary: string; href: string };
}

interface MenuGroup {
  id: string;
  title: string;
  intro: string;
  flagship: boolean;
  items: { href: string; title: string }[];
}

/** Logo with the dotted icon turning slowly clockwise. The word mark stays still. */
function LogoLayer({ src, mark, visible, alt }: { src: string; mark: string; visible: boolean; alt: string }) {
  return (
    <span aria-hidden={alt ? undefined : true} className={`absolute inset-0 transition-opacity duration-500 ${visible ? "opacity-100" : "opacity-0"}`}>
      {/* icon: the left part of the logo, cut out and turned around its own centre */}
      <img src={mark} alt="" aria-hidden="true" className="spin-logo absolute left-0 top-0 aspect-square h-full w-auto max-w-none" />
      {/* word mark: same image with the icon cut away */}
      <img src={src} alt={alt} className="h-full w-auto [clip-path:inset(0_0_0_18.5%)]" />
    </span>
  );
}

export default function Header({ links, cta, overHero = false, currentPath = "/", groups = [], servicesCta }: Props) {
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);

  // Open right away, close after a short pause so moving the mouse never makes it flicker.
  const openMega = () => { window.clearTimeout(closeTimer.current); setMega(true); };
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
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 lg:px-12">
          {/* Logo */}
          <a href="/" aria-label="Centium Health, home" className="relative block h-9 lg:h-10">
            {/* invisible copy keeps the link the right size */}
            <img src="/logo/logo-horizontal.svg" alt="" aria-hidden="true" className="invisible h-full w-auto" />
            <LogoLayer src="/logo/logo-horizontal.svg" mark="/logo/mark-horizontal.svg" visible={!light} alt="Centium Health" />
            <LogoLayer src="/logo/logo-horizontal-on-dark.svg" mark="/logo/mark-on-dark.svg" visible={light} alt="" />
          </a>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            {links.map((l) => {
              const active = currentPath.startsWith(l.href);
              const isServices = l.href === "/services" && groups.length > 0;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-haspopup={isServices ? "true" : undefined}
                  aria-expanded={isServices ? mega : undefined}
                  onMouseEnter={isServices ? openMega : () => closeMega(0)}
                  onFocus={isServices ? openMega : undefined}
                  aria-current={active ? "page" : undefined}
                  className={`group relative text-[13px] font-medium uppercase tracking-[0.18em] transition-colors duration-500 ${textColor}`}
                >
                  {isServices ? (
                    <span className="inline-flex items-center gap-1.5">
                      {l.label}
                      <svg aria-hidden="true" viewBox="0 0 10 6" className={`h-[6px] w-[10px] flex-none transition-transform duration-300 ${mega ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M1 1l4 4 4-4" /></svg>
                    </span>
                  ) : (
                    l.label
                  )}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-500 ${
                      active || (isServices && mega) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
            <a
              href={cta.href}
              className={`btn-glow border px-6 py-2.5 text-[12px] font-medium uppercase tracking-[0.18em] transition-all duration-500 ${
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
            className={`relative flex h-11 w-11 items-center justify-center lg:hidden ${textColor}`}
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

        {/* Services mega menu */}
        <AnimatePresence>
          {mega && groups.length > 0 && (
            <motion.div
              key="mega"
              initial={reduce ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={openMega}
              className="absolute inset-x-0 top-full hidden border-b border-teal-deep/10 bg-ivory shadow-[0_28px_50px_-24px_rgba(24,72,81,0.35)] lg:block"
            >
              <div className="mx-auto max-w-[1400px] px-12 pb-7 pt-6">
                <div className="grid grid-cols-4 gap-6">
                  {groups.map((g) => (
                    <div
                      key={g.id}
                      className={`rounded-2xl px-5 pb-5 pt-5 ${g.flagship ? "bg-[#184851]/[0.06]" : ""}`}
                    >
                      <a
                        href={`/services/${g.id}`}
                        onClick={() => setMega(false)}
                        className="group/t block min-h-[6.6rem]"
                      >
                        <span className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.2em] text-teal-deep">
                          {g.title}
                          <span aria-hidden="true" className="translate-x-0 text-gold opacity-0 transition-all duration-300 group-hover/t:translate-x-1 group-hover/t:opacity-100">→</span>
                        </span>
                        <span className="mt-2 block max-w-[30ch] text-[13.5px] font-light leading-snug text-ink/65">{g.intro}</span>
                      </a>
                      <span className="mt-4 block h-px bg-gradient-to-r from-gold/70 to-transparent" />
                      <ul className="mt-3 space-y-0.5">
                        {g.items.map((i, idx) => (
                          <li key={i.href}>
                            <a
                              href={i.href}
                              onClick={() => setMega(false)}
                              className={`group/l relative flex items-start gap-2 rounded-md py-1.5 text-[14.5px] leading-snug text-ink/85 transition-colors duration-200 hover:text-teal-deep focus-visible:text-teal-deep ${g.flagship && idx === 0 ? "font-medium" : ""}`}
                            >
                              <span aria-hidden="true" className="mt-[0.62em] h-px w-2.5 flex-none bg-gold/70 transition-all duration-300 group-hover/l:w-4" />
                              <span>{i.title}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                {servicesCta && (
                  <div className="mt-6 flex items-center justify-between gap-6 border-t border-teal-deep/10 pt-6">
                    <p className="text-[14.5px] font-light text-ink/70">Not sure where to start? We will help you choose.</p>
                    <div className="flex items-center gap-3">
                      <a
                        href={servicesCta.href}
                        onClick={() => setMega(false)}
                        className="rounded-md border border-gold bg-gold px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-teal-deep transition-colors duration-300 hover:bg-transparent"
                      >
                        {servicesCta.label}
                      </a>
                      <a
                        href={servicesCta.href}
                        onClick={() => setMega(false)}
                        className="rounded-md border border-teal-deep/40 px-6 py-3 text-[12px] font-medium uppercase tracking-[0.18em] text-teal-deep transition-colors duration-300 hover:bg-teal-deep hover:text-white"
                      >
                        {servicesCta.secondary}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
            className="fixed inset-0 z-40 flex flex-col justify-between gap-8 overflow-y-auto bg-teal-deep px-6 pb-10 pt-28 text-white lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="space-y-6">
                {links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: reduce ? 0 : 0.1 + i * 0.06, duration: 0.5, ease: "easeOut" }}
                  >
                    {l.href === "/services" && groups.length > 0 ? (
                      <div>
                        <div className="flex items-center justify-between">
                          <a href={l.href} onClick={() => setOpen(false)} className="font-heading text-3xl font-light tracking-wide">{l.label}</a>
                          <button
                            type="button"
                            onClick={() => setMobileServices((v) => !v)}
                            aria-expanded={mobileServices}
                            aria-label={mobileServices ? "Hide services" : "Show services"}
                            className="flex h-11 w-11 items-center justify-center text-gold"
                          >
                            <span aria-hidden="true" className={`text-xl transition-transform duration-300 ${mobileServices ? "rotate-180" : ""}`}>⌄</span>
                          </button>
                        </div>
                        {mobileServices && (
                          <div className="mt-4 space-y-6 border-l border-gold/40 pl-5">
                            {groups.map((g) => (
                              <div key={g.id}>
                                <a href={`/services/${g.id}`} onClick={() => setOpen(false)} className="text-[12px] font-medium uppercase tracking-[0.2em] text-gold">{g.title}</a>
                                <ul className="mt-2 space-y-1">
                                  {g.items.map((i) => (
                                    <li key={i.href}>
                                      <a href={i.href} onClick={() => setOpen(false)} className="block py-1 text-[15px] font-light text-white/85">{i.title}</a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="font-heading text-3xl font-light tracking-wide"
                      >
                        {l.label}
                      </a>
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
