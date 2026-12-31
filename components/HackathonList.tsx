import { ArrowUpRight, MapPin, Trophy } from "lucide-react";
import type { Hackathon } from "@/data/hackathons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}

export default function HackathonList({ items }: { items: Hackathon[] }) {
  return (
    <section id="hackathons" className="scroll-mt-24">
      <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
            {"//"} ongoing
          </p>
          <h2 className="mt-1.5 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">
            Available Hackathons
          </h2>
        </div>
        <p className="max-w-sm text-sm text-muted-foreground">
          Every active challenge in one place. More will appear here as they
          open.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {items.map((h) => (
          <Card
            key={h.id}
            className="gap-5 border border-border/70 bg-card/60 ring-0 backdrop-blur-sm transition-colors hover:border-primary/30"
          >
            <CardHeader className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  className="h-6 gap-2 bg-primary/10 text-primary"
                >
                  <span
                    className="size-1.5 animate-pulse rounded-full bg-emerald-400"
                    aria-hidden="true"
                  />
                  {h.statusLabel}
                </Badge>
                <Badge
                  variant="outline"
                  className="h-6 border-border/70 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground"
                >
                  {h.mode}
                </Badge>
              </div>
              <CardTitle className="mt-2 font-heading text-xl font-semibold tracking-tight">
                {h.name}
              </CardTitle>
              <CardDescription className="leading-relaxed">
                {h.tagline}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-4">
              <ul className="flex flex-wrap gap-2">
                {h.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-border/70 bg-background/50 px-2.5 py-1 text-xs text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <dl className="grid grid-cols-2 gap-3 rounded-xl border border-border/60 bg-background/40 p-4">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    Registration ends
                  </dt>
                  <dd className="mt-1 text-sm font-medium">
                    {formatDate(h.registrationEnd)}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    Submission deadline
                  </dt>
                  <dd className="mt-1 text-sm font-medium">
                    {formatDate(h.submissionEnd)}
                  </dd>
                </div>
              </dl>
            </CardContent>

            <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-border/60 bg-background/30">
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <Trophy className="size-4 text-primary" />
                <span className="font-medium text-foreground">{h.prize}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  {h.venue}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="gap-1.5 text-primary hover:text-primary"
              >
                <a href="#countdown">
                  Countdown
                  <ArrowUpRight />
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
