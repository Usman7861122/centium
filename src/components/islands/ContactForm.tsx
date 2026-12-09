import { useState, type SyntheticEvent } from "react";

interface Props { reasons: readonly string[]; privacy: string }

// TODO: replace with the real endpoint (Formspree, Netlify Forms, or an Astro API route).
const ENDPOINT = "";

const field =
  "w-full rounded-lg border border-white/15 bg-white/[0.06] px-4 py-3 text-[15px] text-white outline-none transition placeholder:text-white/45 focus:border-gold focus:bg-white/[0.09] focus:shadow-[0_0_0_4px_rgba(217,178,90,0.15)] lg:py-[min(0.75rem,1.5svh)]";
const label = "mb-1.5 block text-[12px] font-medium uppercase tracking-[0.2em] text-white/85";

export default function ContactForm({ reasons, privacy }: Props) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function onSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company")) return; // honeypot
    setState("sending");
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error("bad response");
      } else {
        await new Promise((r) => setTimeout(r, 700)); // demo only
      }
      setState("done");
      form.reset();
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="grid h-full min-h-[18rem] place-items-center text-center" role="status">
        <div>
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold/15 text-gold">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </span>
          <h3 className="mt-6 font-heading text-[1.9rem] font-light text-white">Thank you</h3>
          <p className="mx-auto mt-3 max-w-[30ch] text-[15px] leading-relaxed text-white/70">We got your message. Our team will reply within one working day.</p>
          <button type="button" onClick={() => setState("idle")} className="mt-6 cursor-pointer text-[13px] font-medium uppercase tracking-[0.2em] text-gold underline decoration-gold decoration-2 underline-offset-8">
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex h-full flex-col gap-4 lg:gap-[min(1rem,1.9svh)]">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>Full name</label>
          <input id="cf-name" name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </div>
        <div>
          <label htmlFor="cf-phone" className={label}>Phone <span className="normal-case tracking-normal text-white/55">(optional)</span></label>
          <input id="cf-phone" name="phone" type="tel" autoComplete="tel" placeholder="(415) 000-0000" className={field} />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-email" className={label}>Email</label>
          <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className={field} />
        </div>
        <div>
          <label htmlFor="cf-reason" className={label}>I’m interested in</label>
          <select id="cf-reason" name="reason" defaultValue="" className={`${field} appearance-none [&>option]:text-ink bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23d9b25a%22 stroke-width=%222%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
            <option value="" disabled>Choose one</option>
            {reasons.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
      </div>
      <div className="flex flex-1 flex-col">
        <label htmlFor="cf-msg" className={label}>How can we help?</label>
        <textarea id="cf-msg" name="message" required rows={3} placeholder="A few words are enough." className={`${field} min-h-[6rem] flex-1 resize-none`} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="max-w-[34ch] text-[13px] leading-relaxed text-white/70">{privacy}</p>
        <button
          type="submit"
          disabled={state === "sending"}
          className="btn-glow inline-flex cursor-pointer items-center gap-3 bg-gold px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#184851] transition-colors duration-500 hover:bg-[#e4b804] disabled:opacity-70"
        >
          {state === "sending" ? "Sending…" : "Send message"}
          <span className="block h-px w-8 bg-[#184851]/60" />
        </button>
      </div>
      {state === "error" && <p role="alert" className="text-[13px] text-red-300">Something went wrong. Please try again or call us.</p>}
    </form>
  );
}
