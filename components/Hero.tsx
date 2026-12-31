import type { ReactNode } from "react";
import type { Hackathon } from "@/data/hackathons";
import { Badge } from "@/components/ui/badge";

function Helix() {
  return (
    <svg
      className="pointer-events-none absolute -right-16 top-1/2 hidden h-[125%] w-auto -translate-y-1/2 opacity-60 sm:block"
      viewBox="0 0 240 720"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="helixGrad"
          x1="0"
          y1="0"
          x2="0"
          y2="720"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
          <stop offset="30%" stopColor="var(--primary)" stopOpacity="0.55" />
          <stop offset="55%" stopColor="oklch(0.78 0.16 155)" stopOpacity="0.75" />
          <stop offset="100%" stopColor="oklch(0.78 0.16 155)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#helixGrad)" strokeWidth="2">
        <path d="M120 0 C 220 60 20 120 120 180 C 220 240 20 300 120 360 C 220 420 20 480 120 540 C 220 600 20 660 120 720" />
        <path d="M120 0 C 20 60 220 120 120 180 C 20 240 220 300 120 360 C 20 420 220 480 120 540 C 20 600 220 660 120 720" />
        {[60, 150, 240, 330, 420, 510, 600, 690].map((y) => (
          <line
            key={y}
            x1="70"
            x2="170"
            y1={y}
            y2={y}
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
        ))}
      </g>
    </svg>
  );
}

export default function Hero({
  hackathon,
  children,
}: {
  hackathon: Hackathon;
  children: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-border/70 bg-card/60 p-5 shadow-2xl shadow-black/30 backdrop-blur-sm sm:p-10 lg:p-12">
      <Helix />
      <div className="relative flex flex-col gap-7">
        <div>
          <Badge
            variant="outline"
            className="h-7 gap-2 border-primary/30 bg-primary/10 px-3 font-mono text-[11px] uppercase tracking-[0.18em] text-primary"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
            </span>
            Biotech Hackathon · 2027
          </Badge>
          <h1 className="mt-5 font-heading text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Bio<span className="text-primary">·</span>Conclave
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {hackathon.tagline}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
