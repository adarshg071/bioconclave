"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import type { Hackathon } from "@/data/hackathons";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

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

export default function Countdown({
  hackathon,
  registered,
}: {
  hackathon: Hackathon;
  registered: boolean;
}) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const deadlineIso = registered
    ? hackathon.submissionEnd
    : hackathon.registrationEnd;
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

  const label = registered
    ? ended
      ? "Submissions closed"
      : "Submissions close in"
    : ended
      ? "Registrations closed"
      : "Registration closes in";

  const ctaHref = registered
    ? hackathon.submissionUrl
    : hackathon.registrationUrl;
  const ctaText = registered
    ? "Submit your project"
    : "Register for Bio-Conclave";

  return (
    <Card
      id="countdown"
      className="scroll-mt-24 gap-5 border border-border/70 bg-background/60 p-5 ring-0 backdrop-blur-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Badge
          variant="secondary"
          className="h-6 gap-2 bg-primary/10 text-primary"
        >
          <span
            className="size-1.5 animate-pulse rounded-full bg-emerald-400"
            aria-hidden="true"
          />
          {registered ? "You're registered" : hackathon.statusLabel}
        </Badge>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {hackathon.mode} · {hackathon.venue}
        </span>
      </div>

      <p
        className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground"
        aria-live="polite"
      >
        {label}
      </p>

      <div
        className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3"
        role="timer"
        aria-label={label}
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center gap-1.5 rounded-xl border border-border/70 bg-card/80 px-3 py-3.5"
          >
            <span className="font-mono text-3xl font-semibold tabular-nums tracking-tight sm:text-4xl">
              {unit.value}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4 shrink-0 text-primary" />
          <span>
            {registered ? "Submission deadline" : "Registration deadline"} ·{" "}
            <span className="text-foreground">{deadline}</span>
          </span>
        </p>
        <a
          href={ctaHref}
          className={buttonVariants({
            size: "lg",
            className: "h-10 w-full gap-2 px-4 sm:w-auto",
          })}
        >
          {ctaText}
          <ArrowRight />
        </a>
      </div>
    </Card>
  );
}
