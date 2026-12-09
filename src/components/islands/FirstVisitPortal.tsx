import { useEffect, useState } from "react";
import "@fontsource/montserrat/800.css";
import GlyphPortal from "../ui/glyph-portal";
import { firstVisit as fv } from "../../data/firstVisit";

const FAMILY = '"Montserrat", Arial, sans-serif';

/** A big word on ivory. Scroll, and the camera moves through a letter into the next scene. */
export default function FirstVisitPortal() {
  const [face, setFace] = useState<string | null>(null);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // The portal measures the letters once, so wait until the font is ready (or give up after 1.6s).
  useEffect(() => {
    let done = false;
    const finish = (v: string) => { if (!done) { done = true; setFace(v); } };
    const timer = window.setTimeout(() => finish("Arial, sans-serif"), 1600);
    document.fonts.load("800 100px Montserrat", fv.word).then(() => finish(FAMILY), () => finish("Arial, sans-serif"));
    return () => { done = true; clearTimeout(timer); };
  }, []);

  return (
    <div data-first-visit className="bg-ivory" style={{ fontFamily: "Montserrat, Arial, sans-serif", containerType: "inline-size" }}>
      <style>{`
        [data-first-visit] [data-gp-caption]{inset:calc(var(--gp-word-bottom,50%) + 86px) 24px auto;justify-content:center;}
        [data-first-visit] [data-gp-hint]{display:none;}
        [data-first-visit] [data-gp-enter]{min-height:48px;padding:0 26px;gap:24px;background:#184851;border:1px solid #184851;border-radius:6px;color:#fff;font-size:12px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;transition:background .3s,border-color .3s,color .3s;}
        [data-first-visit] [data-gp-enter]:hover{background:#d9b25a;border-color:#d9b25a;color:#184851;}
        [data-first-visit] [data-gp-enter]:focus-visible{outline:2px solid #d9b25a;outline-offset:4px;}
        [data-first-visit] [data-gp-touch-picker]{top:auto;bottom:18px;left:50%;}
        [data-first-visit] [data-gp-select]{border-color:transparent;font-size:12px;color:#184851;}
        [data-fv-eyebrow]{position:absolute;inset:auto 24px calc(100% - var(--gp-word-top,35%) + 34px);margin:0;display:flex;justify-content:center;}
        [data-fv-support]{position:absolute;inset:calc(var(--gp-word-bottom,50%) + 28px) 24px auto;margin:0;text-align:center;font-size:17px;font-weight:300;line-height:1.5;color:#184851cc;}
        [data-fv-scroll]{position:absolute;inset:auto 24px 6%;text-align:center;color:#18485199;font-size:11px;letter-spacing:.2em;text-transform:uppercase;}
        @media(any-pointer:coarse){[data-fv-scroll]{bottom:12%;}}
        @container(max-height:560px){[data-fv-scroll]{display:none;}[data-fv-support]{top:calc(var(--gp-word-bottom,50%) + 14px);}[data-first-visit] [data-gp-caption]{top:calc(var(--gp-word-bottom,50%) + 56px);}}
        [data-first-visit] [data-gp-content]{padding:6rem clamp(1.5rem,6cqw,6rem);font-family:inherit;}
        [data-fv-copy]{display:grid;width:min(100%,76rem);margin:auto;grid-template-columns:1fr;gap:2.5rem;align-items:center;}
        [data-fv-kicker]{display:flex;align-items:center;gap:1rem;margin:0 0 1.25rem;color:#d9b25a;font-size:12px;font-weight:500;letter-spacing:.28em;text-transform:uppercase;}
        [data-fv-kicker]::before{content:"";width:2.25rem;height:1px;background:#d9b25a;}
        [data-fv-copy] h2{margin:0;color:#fff;font-weight:300;font-size:clamp(2.1rem,1.2rem + 2.6cqw,3.6rem);line-height:1.08;letter-spacing:-.02em;text-wrap:balance;}
        [data-fv-lead]{margin:1.25rem 0 2rem;max-width:34ch;color:rgba(255,255,255,.78);font-size:1.0625rem;font-weight:300;line-height:1.65;}
        [data-fv-steps]{position:relative;display:flex;flex-direction:column;gap:1rem;margin:0;padding:0;list-style:none;}
        [data-fv-steps]::before{content:"";position:absolute;left:2.1rem;top:2.4rem;bottom:2.4rem;width:1px;background:linear-gradient(180deg,rgba(217,178,90,.7),rgba(217,178,90,.15));}
        [data-fv-step]{position:relative;display:flex;gap:1.25rem;align-items:flex-start;padding:1.4rem 1.6rem 1.4rem 1.25rem;border:1px solid rgba(255,255,255,.14);border-radius:14px;background:rgba(255,255,255,.06);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);transition:background .35s,border-color .35s,transform .35s;}
        [data-fv-step]:hover{background:rgba(255,255,255,.1);border-color:rgba(217,178,90,.55);transform:translateX(4px);}
        [data-fv-no]{position:relative;z-index:1;flex:none;display:grid;place-items:center;width:2.2rem;height:2.2rem;border-radius:999px;background:#184851;border:1px solid #d9b25a;color:#d9b25a;font-size:.8rem;font-weight:500;letter-spacing:.04em;}
        [data-fv-step] h3{margin:.1rem 0 0;color:#fff;font-size:1.25rem;font-weight:400;line-height:1.25;}
        [data-fv-step] p{margin:.45rem 0 0;max-width:44ch;color:rgba(255,255,255,.78);font-size:1rem;line-height:1.6;}
        [data-fv-cta]{display:inline-flex;align-items:center;gap:1rem;border:1px solid #d9b25a;border-radius:6px;padding:1rem 2rem;background:#d9b25a;color:#184851;text-decoration:none;font-size:12px;font-weight:600;letter-spacing:.22em;text-transform:uppercase;transition:background .3s,color .3s,box-shadow .3s;}
        [data-fv-cta]:hover{background:transparent;color:#fff;box-shadow:0 0 0 4px rgba(217,178,90,.18);}
        [data-fv-cta]:focus-visible{outline:2px solid #fff;outline-offset:4px;}
        @container(min-width:900px){[data-fv-copy]{grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:5rem;}}
        @container(max-width:767px){[data-first-visit] [data-gp-content]{padding:5.5rem 1.25rem 1.5rem;}[data-fv-copy]{gap:1.4rem;}[data-fv-kicker]{margin-bottom:.8rem;}[data-fv-copy] h2{font-size:2rem;}[data-fv-lead]{display:none;}[data-fv-copy] h2{margin-bottom:1.1rem;}[data-fv-cta]{padding:.85rem 1.6rem;}[data-fv-steps]{gap:.65rem;}[data-fv-steps]::before{display:none;}[data-fv-step]{gap:.9rem;padding:.9rem 1rem;}[data-fv-step] h3{font-size:1.1rem;}[data-fv-step] p{margin-top:.3rem;font-size:.9rem;line-height:1.5;}[data-fv-no]{width:1.9rem;height:1.9rem;font-size:.75rem;}}
        @container(max-height:700px){[data-fv-step]{padding:1rem 1.4rem 1rem 1.1rem;}[data-fv-step] p{font-size:.95rem;}[data-fv-lead]{margin:1rem 0 1.5rem;}}
      `}</style>

      {face ? (
        <GlyphPortal
          word={fv.word}
          fontFamily={face}
          fontWeight={800}
          scrollLength={narrow ? 1 : 1.4}
          interactive
          enterLabel={fv.enterLabel}
          style={{ "--gp-paper": "#faf8f3", "--gp-ink": "#184851", "--gp-field": "#184851", "--gp-foreground": "#ffffff", fontFamily: "Montserrat, Arial, sans-serif" }}
          background={
            <div style={{ position: "absolute", inset: 0, transform: "scale(var(--gp-field-scale,1))", background: "#184851" }}>
              <div style={{ position: "absolute", inset: 0, backgroundImage: "url(/images/hero.jpg)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.4, mixBlendMode: "luminosity" }} />
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 50% at 20% 0%, rgba(74,146,150,.35), transparent 70%), radial-gradient(45% 45% at 90% 100%, rgba(217,178,90,.18), transparent 70%), linear-gradient(180deg, rgba(24,72,81,.55), rgba(24,72,81,.85))" }} />
            </div>
          }
          front={
            <>
              <p data-fv-eyebrow className="eyebrow text-teal-deep">{fv.eyebrow}</p>
              <p data-fv-support>{fv.support}</p>
              <span data-fv-scroll>Scroll to go inside ↓</span>
            </>
          }
        >
          <div data-fv-copy>
            <div>
              <p data-fv-kicker>{fv.kicker}</p>
              <h2>{fv.title}</h2>
              <p data-fv-lead>{fv.lead}</p>
              <a data-fv-cta href={fv.cta.href}>{fv.cta.label}</a>
            </div>
            <ol data-fv-steps>
              {fv.steps.map((s, i) => (
                <li data-fv-step key={s.title}>
                  <span data-fv-no>{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </GlyphPortal>
      ) : (
        <div role="status" aria-label="Loading" style={{ height: "100svh" }} />
      )}
    </div>
  );
}
