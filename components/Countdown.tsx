"use client";

import { useEffect, useState } from "react";
import { ArrowDown, CalendarDays, MapPin } from "lucide-react";
import type { EventItem } from "@/data/events";
import { cn } from "@/lib/utils";

const TZ = "Asia/Kolkata";

function formatDeadline(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: TZ,
  }).format(new Date(iso));
}

function getTimeLeft(target: number, now: number) {
  const ms = Math.max(0, target - now);
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
    seconds: Math.floor(ms / 1000) % 60,
    ended: ms === 0,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

// Dark ink dots that sit on top of the vermilion stage.
const dotsBackground = {
  backgroundImage:
    "radial-gradient(oklch(0.17 0.014 58 / 0.55) 1.5px, transparent 1.5px)",
  backgroundSize: "18px 18px",
};

function Rings() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 600"
      className="pointer-events-none absolute -top-32 -right-32 size-[24rem] text-paper opacity-[0.16] sm:-top-44 sm:-right-44 sm:size-[38rem]"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
    >
      <circle cx="300" cy="300" r="288" />
      <circle cx="300" cy="300" r="228" />
      <circle cx="300" cy="300" r="168" />
      <circle cx="300" cy="300" r="108" />
      <circle cx="300" cy="300" r="48" />
      <path d="M12 300h576M300 12v576" strokeWidth="2" strokeDasharray="4 14" />
    </svg>
  );
}

function Ticker({ event }: { event: EventItem }) {
  const items = [
    "Bio·Conclave 2027",
    "Biotech Event",
    "48-hour sprint",
    `Prize pool ${event.prize}`,
    `${event.mode} · ${event.venue}`,
    "Registrations opening soon",
  ];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-b-2 border-ink bg-ink py-2.5 text-paper"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-5 pr-5 font-mono text-[10px] font-bold tracking-[0.22em] whitespace-nowrap uppercase sm:text-[11px]"
          >
            {items.map((item) => (
              <span key={item} className="flex items-center gap-5">
                <span>{item}</span>
                <span className="size-1.5 rotate-45 bg-flame" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Countdown({ event }: { event: EventItem }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // The main countdown is always for the start of the event itself.
  const deadlineIso = event.eventStart;
  const deadline = formatDeadline(deadlineIso);
  const left =
    now === null ? null : getTimeLeft(new Date(deadlineIso).getTime(), now);
  const ended = left?.ended ?? false;

  const units = [
    { label: "Days", value: left ? pad(left.days) : "--" },
    { label: "Hours", value: left ? pad(left.hours) : "--" },
    { label: "Minutes", value: left ? pad(left.minutes) : "--" },
    { label: "Seconds", value: left ? pad(left.seconds) : "--" },
  ];

  const lead = "The event";
  const tail = ended ? "is live" : "starts in";

  return (
    <section
      id="countdown"
      className="relative scroll-mt-24 overflow-hidden rounded-[1.75rem] border-2 border-ink bg-flame text-paper shadow-[6px_6px_0_0_var(--ink)] sm:rounded-[2.25rem] sm:shadow-[12px_12px_0_0_var(--ink)]"
    >
      <Ticker event={event} />

      <div className="relative overflow-hidden p-5 sm:p-8 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.13]"
          style={dotsBackground}
        />
        <Rings />

        <div className="relative flex flex-col">
          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-ink uppercase shadow-[2px_2px_0_0_var(--ink)] sm:text-[11px]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-flame opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-flame" />
              </span>
              <span className="sr-only">Status: </span>
              {event.statusLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-sun px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.14em] text-paper uppercase shadow-[2px_2px_0_0_var(--ink)] sm:text-[11px]">
              <MapPin className="size-3.5" aria-hidden="true" />
              {event.mode}
              <span className="hidden sm:inline">· {event.venue}</span>
            </span>
          </div>

          {/* Label */}
          <h2 className="mt-6 font-heading text-3xl font-bold tracking-tight text-balance text-paper sm:mt-8 sm:text-5xl lg:text-6xl">
            {lead}{" "}
            <span className="font-serif text-[1.15em] font-normal italic">
              {tail}
            </span>
          </h2>

          {/* The timer — the main event */}
          <div
            role="timer"
            aria-label={
              left
                ? `${lead} ${tail}. ${left.days} days, ${left.hours} hours, ${left.minutes} minutes, ${left.seconds} seconds remaining.`
                : `${lead} ${tail}. Loading countdown.`
            }
            className="mt-5 grid grid-cols-2 gap-3 sm:mt-7 sm:grid-cols-4 sm:gap-3 lg:gap-5"
          >
            {units.map((unit) => {
              const isSeconds = unit.label === "Seconds";
              return (
                <div
                  key={unit.label}
                  className={cn(
                    "relative flex flex-col overflow-hidden rounded-2xl border-2 border-ink shadow-[4px_4px_0_0_var(--ink)] sm:rounded-[1.4rem] sm:shadow-[7px_7px_0_0_var(--ink)]",
                    isSeconds
                      ? "bg-ink text-paper"
                      : "bg-paper text-ink",
                  )}
                >
                  <span className="flex flex-1 items-center justify-center px-2 pt-4 pb-2 font-mono text-[clamp(4rem,22vw,5.5rem)] leading-none font-extrabold tracking-[-0.06em] tabular-nums sm:px-3 sm:pt-5 sm:pb-3 sm:text-[clamp(4rem,11.5vw,11rem)]">
                    {unit.value}
                  </span>
                  <span
                    className={cn(
                      "flex items-center justify-center gap-2 border-t-2 border-ink py-2 font-mono text-[10px] font-bold tracking-[0.28em] uppercase sm:py-2.5 sm:text-xs sm:tracking-[0.32em]",
                      isSeconds
                        ? "bg-paper text-ink"
                        : "bg-ink text-paper",
                    )}
                  >
                    {isSeconds && (
                      <span
                        aria-hidden="true"
                        className="size-1.5 animate-pulse rounded-full bg-flame"
                      />
                    )}
                    {unit.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Event start + CTA to registration */}
          <div className="mt-6 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-paper text-ink shadow-[2px_2px_0_0_var(--ink)]">
                <CalendarDays className="size-5" aria-hidden="true" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-paper/75 uppercase">
                  Event starts · IST
                </span>
                <span className="mt-0.5 font-heading text-base font-bold text-paper sm:text-lg">
                  {deadline}
                </span>
              </span>
            </p>

            <a
              href="#register"
              className="group/cta inline-flex h-13 w-full items-center justify-center gap-2 rounded-2xl border-2 border-ink bg-ink px-6 font-heading text-base font-bold text-paper shadow-[4px_4px_0_0_var(--paper)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_var(--paper)] focus-visible:outline-paper active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0_0_var(--paper)] sm:h-14 sm:w-auto sm:px-8 sm:text-lg"
            >
              Register for competition
              <ArrowDown
                aria-hidden="true"
                className="size-5 transition-transform duration-150 group-hover/cta:translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
