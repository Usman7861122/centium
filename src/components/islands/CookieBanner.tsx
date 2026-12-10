import { useEffect, useRef, useState } from "react";

type Consent = { necessary: true; preferences: boolean; analytics: boolean; marketing: boolean; savedAt: string };

const KEY = "centium-consent";
const OPEN_EVENT = "centium:open-cookie-settings";

const groups = [
  { id: "necessary", title: "Strictly necessary", text: "Keeps the site working, for example security and your cookie choice. Always on.", locked: true },
  { id: "preferences", title: "Preferences", text: "Remembers small choices you make on the site." },
  { id: "analytics", title: "Analytics", text: "Helps us understand which pages are useful, using anonymous counts." },
  { id: "marketing", title: "Marketing", text: "Lets us measure ads or show relevant messages. We do not use this today." },
] as const;

function read(): Consent | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Consent) : null;
  } catch {
    return null;
  }
}

function save(c: Omit<Consent, "necessary" | "savedAt">) {
  const value: Consent = { necessary: true, ...c, savedAt: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* storage can be blocked: the choice then lasts for this visit only */
  }
  document.cookie = `centium_consent=${c.analytics ? "a" : "-"}${c.marketing ? "m" : "-"}${c.preferences ? "p" : "-"}; max-age=31536000; path=/; SameSite=Lax`;
  window.dispatchEvent(new CustomEvent("centium:consent", { detail: value }));
  return value;
}

export default function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [prefs, setPrefs] = useState({ preferences: false, analytics: false, marketing: false });
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const existing = read();
    if (existing) setPrefs({ preferences: existing.preferences, analytics: existing.analytics, marketing: existing.marketing });
    else {
      const t = window.setTimeout(() => setOpen(true), 900);
      return () => window.clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const show = () => {
      const c = read();
      if (c) setPrefs({ preferences: c.preferences, analytics: c.analytics, marketing: c.marketing });
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, show);
    return () => window.removeEventListener(OPEN_EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && custom && read()) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    if (custom) panel.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open, custom]);

  const close = () => {
    setOpen(false);
    setCustom(false);
  };
  const acceptAll = () => {
    save({ preferences: true, analytics: true, marketing: true });
    setPrefs({ preferences: true, analytics: true, marketing: true });
    close();
  };
  const rejectAll = () => {
    save({ preferences: false, analytics: false, marketing: false });
    setPrefs({ preferences: false, analytics: false, marketing: false });
    close();
  };
  const saveChoices = () => {
    save(prefs);
    close();
  };
  const toggle = (id: "preferences" | "analytics" | "marketing") => setPrefs((p) => ({ ...p, [id]: !p[id] }));

  if (!open) return null;

  const btn = "inline-flex items-center justify-center rounded-md px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300";

  return (
    <div className="fixed inset-x-0 bottom-0 z-[90] p-3 sm:inset-x-auto sm:bottom-5 sm:left-5 sm:p-0" role="region" aria-label="Cookie settings">
      {custom && <div className="fixed inset-0 -z-10 bg-[#0f2f35]/40 backdrop-blur-[2px]" onClick={() => read() && close()} aria-hidden="true" />}
      <div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal={custom}
        aria-labelledby="cookie-title"
        className="w-full rounded-image border border-teal-deep/15 bg-ivory p-6 text-ink shadow-[0_30px_70px_-25px_rgba(24,72,81,0.55)] outline-none sm:w-[26rem] sm:p-7"
      >
        <p id="cookie-title" className="font-heading text-[1.35rem] font-light leading-tight">{custom ? "Cookie settings" : "Your privacy choices"}</p>

        {!custom ? (
          <>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink/70">
              We use a few cookies to keep the site working. With your permission we may also use others to understand how the site is used. You choose.{" "}
              <a href="/cookies" className="text-teal-deep underline decoration-gold underline-offset-4">Cookie policy</a>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={acceptAll} className={`${btn} flex-1 bg-gold text-[#184851] hover:bg-[#184851] hover:text-white`}>Accept all</button>
              <button type="button" onClick={rejectAll} className={`${btn} flex-1 border border-teal-deep/40 text-teal-deep hover:bg-teal-deep hover:text-white`}>Reject non-essential</button>
            </div>
            <button type="button" onClick={() => setCustom(true)} className="mt-4 text-[12px] font-medium uppercase tracking-[0.2em] text-teal-deep underline decoration-gold underline-offset-[6px]">Customize</button>
          </>
        ) : (
          <>
            <ul className="mt-4 max-h-[52svh] divide-y divide-teal-deep/12 overflow-y-auto border-y border-teal-deep/12">
              {groups.map((g) => {
                const on = g.id === "necessary" ? true : prefs[g.id];
                return (
                  <li key={g.id} className="flex items-start justify-between gap-5 py-4">
                    <div>
                      <p className="text-[15px] font-medium text-ink">{g.title}</p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-ink/65">{g.text}</p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={on}
                      aria-label={g.title}
                      disabled={"locked" in g}
                      onClick={() => g.id !== "necessary" && toggle(g.id)}
                      className={`relative mt-1 h-6 w-11 flex-none rounded-full transition-colors duration-300 ${on ? "bg-teal-deep" : "bg-ink/20"} ${"locked" in g ? "opacity-60" : "cursor-pointer"}`}
                    >
                      <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ${on ? "translate-x-5" : ""}`} />
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={saveChoices} className={`${btn} flex-1 bg-gold text-[#184851] hover:bg-[#184851] hover:text-white`}>Save choices</button>
              <button type="button" onClick={acceptAll} className={`${btn} flex-1 border border-teal-deep/40 text-teal-deep hover:bg-teal-deep hover:text-white`}>Accept all</button>
            </div>
            <button type="button" onClick={rejectAll} className="mt-4 text-[12px] font-medium uppercase tracking-[0.2em] text-teal-deep underline decoration-gold underline-offset-[6px]">Reject non-essential</button>
          </>
        )}
      </div>
    </div>
  );
}
