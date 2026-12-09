import { useEffect, useState } from "react";

interface Hour { day: number; name: string; open: number | null; close: number | null }
interface Props { hours: readonly Hour[]; timezone: string }

const fmt = (h: number) => `${((h + 11) % 12) + 1}${h < 12 ? " AM" : " PM"}`;

/** Working hours. Marks today (in the practice's time zone) and shows if the office is open now. */
export default function ContactHours({ hours, timezone }: Props) {
  const [now, setNow] = useState<{ day: number; hour: number } | null>(null);

  useEffect(() => {
    const read = () => {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: timezone, weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
      const wd = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
      const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
      const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
      setNow({ day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd), hour: h + m / 60 });
    };
    read();
    const t = setInterval(read, 60000);
    return () => clearInterval(t);
  }, [timezone]);

  const today = now ? hours.find((x) => x.day === now.day) : undefined;
  const isOpen = !!(now && today && today.open !== null && today.close !== null && now.hour >= today.open && now.hour < today.close);

  return (
    <div className="flex flex-col rounded-image border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm lg:p-[min(1.6rem,2.8svh)]">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-[12px] font-medium uppercase tracking-[0.28em] text-gold">Working hours <span className="ml-2 normal-case tracking-normal text-white/40">Pacific Time</span></h3>
        {now && (
          <span className="inline-flex items-center gap-2 text-[12px] text-white/75">
            <span className="relative flex h-2 w-2">
              {isOpen && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${isOpen ? "bg-emerald-400" : "bg-white/35"}`} />
            </span>
            {isOpen ? `Open now · until ${fmt(today!.close as number)}` : "Closed now"}
          </span>
        )}
      </div>

      <ul className="mt-3 flex flex-1 flex-col divide-y divide-white/10 lg:mt-[min(0.7rem,1.2svh)]">
        {hours.map((h) => {
          const isToday = now?.day === h.day;
          return (
            <li
              key={h.day}
              className={`relative flex flex-1 items-center justify-between py-2 text-[15px] transition-colors ${isToday ? "text-white" : "text-white/80"}`}
            >
              {isToday && <span className="absolute -left-6 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-gold lg:-left-[min(1.6rem,2.8svh)]" />}
              <span className="flex items-center gap-3">
                {h.name}
                {isToday && <span className="rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#184851]">Today</span>}
              </span>
              <span className={h.open === null ? "text-white/60" : ""}>{h.open === null ? "Closed" : `${fmt(h.open)} – ${fmt(h.close as number)}`}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
