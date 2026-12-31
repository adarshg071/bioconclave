import {
  ArrowUpRight,
  CalendarDays,
  LayoutGrid,
  MapPin,
  Timer,
  Trophy,
} from "lucide-react";
import Logo from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { Hackathon } from "@/data/hackathons";

function formatShort(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}

export default function Nav({
  hackathon,
  registerUrl,
}: {
  hackathon: Hackathon;
  registerUrl: string;
}) {
  const facts = [
    { icon: CalendarDays, label: "Registration ends", value: formatShort(hackathon.registrationEnd) },
    { icon: Trophy, label: "Prize pool", value: hackathon.prize },
    { icon: MapPin, label: "Venue", value: hackathon.venue },
  ];

  return (
    <aside className="sticky top-0 hidden h-svh flex-col gap-6 overflow-y-auto border-r border-border/70 bg-sidebar/60 px-5 py-6 backdrop-blur lg:flex">
      <Logo />

      <Separator />

      <nav aria-label="Primary" className="flex flex-col gap-1">
        <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Navigate
        </p>
        <Button
          variant="ghost"
          size="lg"
          asChild
          className="h-10 justify-start gap-3 px-3 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <a href="#countdown">
            <Timer />
            Countdown
          </a>
        </Button>
        <Button
          variant="ghost"
          size="lg"
          asChild
          className="h-10 justify-start gap-3 px-3 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <a href="#hackathons">
            <LayoutGrid />
            Hackathons
          </a>
        </Button>
      </nav>

      <div className="mt-auto flex flex-col gap-5">
        <div className="rounded-xl border border-border/70 bg-background/50 p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Event snapshot
          </p>
          <dl className="mt-3 flex flex-col gap-3">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-2.5">
                <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="min-w-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="mt-0.5 text-sm leading-snug text-foreground">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <Button size="lg" asChild className="h-10 w-full justify-between px-4">
          <a href={registerUrl}>
            Register now
            <ArrowUpRight />
          </a>
        </Button>
      </div>
    </aside>
  );
}
