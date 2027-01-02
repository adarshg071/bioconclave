import { ArrowUpRight, CalendarDays, MapPin, Trophy } from "lucide-react";
import type { EventItem } from "@/data/events";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}

export default function EventList({ items }: { items: EventItem[] }) {
  return (
    <section id="events" className="scroll-mt-28">
      <div className="mb-7 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
        <div>
          <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-signal uppercase">
            {"//"} Events
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Available{" "}
            <span className="font-serif text-[1.12em] font-normal italic">
              events
            </span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          Every active event in one place. More will appear here as they open.
        </p>
      </div>

      <div className="flex flex-col gap-6 sm:gap-8">
        {items.map((event, index) => (
          <article
            key={event.id}
            className="overflow-hidden rounded-3xl border-2 border-ink bg-card shadow-[5px_5px_0_0_var(--ink)] transition-transform duration-200 hover:-translate-y-0.5 sm:shadow-[8px_8px_0_0_var(--ink)]"
          >
            <div className="grid lg:grid-cols-[1.3fr_1fr]">
              {/* Identity */}
              <div className="flex flex-col gap-4 p-5 sm:p-7 lg:p-9">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-volt px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-paper uppercase shadow-[2px_2px_0_0_var(--ink)]">
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-paper opacity-75" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-paper" />
                    </span>
                    {event.statusLabel}
                  </span>
                  <span className="inline-flex items-center rounded-full border-2 border-ink bg-background px-3 py-1 font-mono text-[10px] font-bold tracking-[0.14em] text-ink uppercase">
                    {event.mode}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-auto font-mono text-xs font-bold text-signal/70"
                  >
                    [{String(index + 1).padStart(2, "0")}]
                  </span>
                </div>

                <div>
                  <p className="mb-1.5 font-mono text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
                    <span className="text-signal">$</span> event --id={event.id}
                  </p>
                  <h3 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    {event.name}
                  </h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">
                    {event.tagline}
                  </p>
                </div>

                <ul className="mt-auto flex flex-wrap gap-2 pt-1">
                  {event.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border-2 border-ink bg-background px-3 py-1 font-mono text-[10px] font-bold tracking-[0.08em] text-ink uppercase"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dates + action */}
              <div className="flex flex-col justify-between gap-6 border-t-2 border-ink bg-muted p-5 sm:p-7 lg:border-t-0 lg:border-l-2 lg:p-9">
                <dl className="flex flex-col gap-3">
                  <div className="flex flex-col gap-0.5 rounded-xl border-2 border-ink bg-card px-4 py-3 shadow-[3px_3px_0_0_var(--ink)]">
                    <dt className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase">
                      <CalendarDays
                        aria-hidden="true"
                        className="size-3.5 text-signal"
                      />
                      Event starts
                    </dt>
                    <dd className="font-heading text-base font-bold text-ink">
                      {formatDate(event.eventStart)}
                    </dd>
                  </div>
                  <div className="flex flex-col gap-0.5 rounded-xl border-2 border-ink bg-card px-4 py-3 shadow-[3px_3px_0_0_var(--ink)]">
                    <dt className="flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase">
                      <CalendarDays
                        aria-hidden="true"
                        className="size-3.5 text-signal"
                      />
                      Event ends
                    </dt>
                    <dd className="font-heading text-base font-bold text-ink">
                      {formatDate(event.eventEnd)}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="inline-flex items-center gap-2 font-heading text-base font-bold text-ink">
                      <Trophy
                        aria-hidden="true"
                        className="size-4 text-signal"
                      />
                      {event.prize}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin aria-hidden="true" className="size-3.5" />
                      {event.venue}
                    </span>
                  </div>
                  <a
                    href="#countdown"
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border-2 border-ink bg-signal px-4 font-heading text-sm font-bold text-paper shadow-[3px_3px_0_0_var(--ink)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--ink)] active:translate-y-0 active:shadow-[1px_1px_0_0_var(--ink)]"
                  >
                    Countdown
                    <ArrowUpRight aria-hidden="true" className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
