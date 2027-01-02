import { ArrowDown, FlaskConical, MapPin, Trophy } from "lucide-react";
import type { EventItem } from "@/data/events";

export default function Hero({ event }: { event: EventItem }) {
  const facts = [
    { icon: Trophy, label: "Prize pool", value: event.prize },
    {
      icon: FlaskConical,
      label: "Format",
      value: `${event.mode} · 48 hours`,
    },
    { icon: MapPin, label: "Venue", value: event.venue },
  ];

  return (
    <section className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 font-mono text-[11px] font-bold tracking-[0.22em] text-signal uppercase">
          <span aria-hidden="true" className="h-0.5 w-8 bg-signal" />
          Biotech Event · 2027
          <span
            aria-hidden="true"
            className="cursor-blink inline-block h-3.5 w-2 bg-signal"
          />
        </p>
        <h1 className="mt-3 font-heading text-[clamp(2.75rem,11vw,6rem)] leading-[0.92] font-bold tracking-[-0.045em] whitespace-nowrap text-ink xl:text-[7rem]">
          Bio<span className="text-signal">·</span>Conclave
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {event.tagline}
        </p>
        <a
          href="#events"
          className="group mt-6 inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-heading text-sm font-bold text-ink transition-colors hover:border-signal hover:text-signal"
        >
          <span
            aria-hidden="true"
            className="font-mono text-signal transition-transform duration-150 group-hover:translate-x-0.5"
          >
            {">"}
          </span>
          Browse the events
          <ArrowDown
            aria-hidden="true"
            className="size-4 transition-transform duration-150 group-hover:translate-y-0.5"
          />
        </a>
      </div>

      <div className="w-full shrink-0 overflow-hidden rounded-2xl border-2 border-ink bg-card shadow-[5px_5px_0_0_var(--ink)] lg:w-80">
        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 border-b-2 border-ink bg-background/70 px-4 py-2.5"
        >
          <span className="size-2 rounded-full bg-signal" />
          <span className="size-2 rounded-full bg-volt" />
          <span className="size-2 rounded-full bg-violet" />
          <span className="ml-auto font-mono text-[9px] font-bold tracking-[0.2em] text-muted-foreground uppercase">
            event.meta
          </span>
        </div>
        <dl className="divide-y-2 divide-ink">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3.5 px-5 py-3.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-volt text-paper">
                <Icon aria-hidden="true" className="size-4" />
              </span>
              <div className="min-w-0">
                <dt className="font-mono text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase">
                  {label}
                </dt>
                <dd className="mt-0.5 font-heading text-base font-bold text-ink">
                  {value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
