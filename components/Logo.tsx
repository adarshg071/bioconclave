import { Dna } from "lucide-react";

export default function Logo() {
  return (
    <a
      href="#top"
      className="group inline-flex items-center gap-3"
      aria-label="Bio-Conclave home"
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_24px_-6px_var(--primary)] transition-transform group-hover:-rotate-6">
        <Dna className="size-5" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-heading text-base font-semibold tracking-tight">
          Bio-Conclave
        </span>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Biotech Dept.
        </span>
      </span>
    </a>
  );
}
