import { Dna } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      className={cn(
        "group inline-flex shrink-0 items-center gap-2.5 sm:gap-3",
        className,
      )}
      aria-label="Bio-Conclave home"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-signal text-primary-foreground shadow-[2px_2px_0_0_var(--ink)] transition-transform duration-200 group-hover:-rotate-6">
        <Dna className="size-5" strokeWidth={2.5} aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-base font-bold tracking-tight text-ink sm:text-lg">
          Bio-Conclave
        </span>
        <span className="mt-1 hidden font-mono text-[9px] font-bold tracking-[0.22em] text-muted-foreground uppercase sm:block">
          Biotech Dept. · 2027
        </span>
      </span>
    </a>
  );
}
