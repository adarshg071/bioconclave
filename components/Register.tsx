import { BellRing, Clock, Trophy } from "lucide-react";
import type { EventItem } from "@/data/events";

export default function Register({ event }: { event: EventItem }) {
  return (
    <section id="register" className="scroll-mt-28">
      <div className="overflow-hidden rounded-3xl border-2 border-ink bg-card shadow-[5px_5px_0_0_var(--ink)] sm:shadow-[8px_8px_0_0_var(--ink)]">
        <div className="grid lg:grid-cols-[1.45fr_1fr]">
          {/* Notice */}
          <div className="flex flex-col gap-4 p-6 sm:p-9 lg:p-11">
            <p className="font-mono text-[11px] font-bold tracking-[0.22em] text-signal uppercase">
              {"//"} Registration
            </p>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Registrations will{" "}
              <span className="font-serif text-[1.12em] font-normal italic text-signal">
                open soon
              </span>
            </h2>
            <p className="max-w-lg leading-relaxed text-muted-foreground">
              The competition runs inside {event.name} 2027. Sign-up isn&apos;t
              live yet — entry details and deadlines will be posted here as
              soon as registrations open.
            </p>

            <ul className="mt-auto flex flex-wrap gap-2 pt-2">
              <li className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-background px-3 py-1 font-mono text-[10px] font-bold tracking-[0.08em] text-ink uppercase">
                <Trophy aria-hidden="true" className="size-3.5 text-signal" />
                {event.prize} prize pool
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-background px-3 py-1 font-mono text-[10px] font-bold tracking-[0.08em] text-ink uppercase">
                <Clock aria-hidden="true" className="size-3.5 text-signal" />
                Held during the 48-hour event
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-background px-3 py-1 font-mono text-[10px] font-bold tracking-[0.08em] text-ink uppercase">
                {event.mode}
              </li>
            </ul>
          </div>

          {/* Status block */}
          <div className="flex flex-col justify-between gap-8 border-t-2 border-ink bg-volt p-6 text-paper sm:p-9 lg:border-t-0 lg:border-l-2">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-paper/70 uppercase">
                Registration status
              </span>
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-paper bg-paper text-ink">
                <BellRing aria-hidden="true" className="size-5" />
              </span>
            </div>

            <div>
              <p className="font-heading text-5xl leading-[0.9] font-bold tracking-tight text-paper sm:text-6xl">
                Opening
                <br />
                soon
                <span
                  aria-hidden="true"
                  className="cursor-blink ml-1 inline-block h-[0.72em] w-[0.28em] translate-y-[0.04em] bg-paper align-baseline"
                />
              </p>
              <p className="mt-4 font-mono text-[10px] font-bold tracking-[0.18em] text-paper/75 uppercase">
                Sign-up details will appear here
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
