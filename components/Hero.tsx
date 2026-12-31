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
        <p className="flex items-center gap-3 font-mono text-[11px] font-bold tracking-[0.22em] text-flame uppercase">
          <span aria-hidden="true" className="h-0.5 w-8 bg-flame" />
          Biotech Event · 2027
        </p>
        <h1 className="mt-3 font-heading text-[clamp(2.75rem,11vw,6rem)] leading-[0.92] font-bold tracking-[-0.045em] whitespace-nowrap text-ink xl:text-[7rem]">
          Bio<span className="text-flame">·</span>Conclave
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {event.tagline}
        </p>
        <a
          href="#events"
          className="mt-6 inline-flex items-center gap-2 border-b-2 border-ink pb-1 font-heading text-sm font-bold text-ink transition-colors hover:border-flame hover:text-flame"
        >
          Browse the events
          <ArrowDown aria-hidden="true" className="size-4" />
        </a>
      </div>

      <dl className="w-full shrink-0 divide-y-2 divide-ink overflow-hidden rounded-2xl border-2 border-ink bg-card shadow-[5px_5px_0_0_var(--ink)] lg:w-80">
        {facts.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center gap-3.5 px-5 py-3.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-sun text-paper">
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
    </section>
  );
}
