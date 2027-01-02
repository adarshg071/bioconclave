import { ArrowDown } from "lucide-react";
import Logo from "@/components/Logo";

const navLink =
  "rounded-lg px-3 py-2 font-mono text-[11px] font-bold tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:bg-signal hover:text-paper";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center gap-1.5 px-3 sm:h-[4.5rem] sm:gap-6 sm:px-8 lg:px-12">
        <Logo />

        <nav aria-label="Primary" className="ml-2 hidden items-center gap-1 md:flex">
          <a href="#countdown" className={navLink}>
            Countdown
          </a>
          <a href="#register" className={navLink}>
            Register
          </a>
          <a href="#events" className={navLink}>
            Events
          </a>
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-5">
          <span className="hidden items-center gap-2 font-mono text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase lg:inline-flex">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-signal" />
            </span>
            reg.status: standby
          </span>
          <a
            href="#register"
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border-2 border-ink bg-ink px-3.5 font-mono text-xs font-bold tracking-[0.08em] text-paper uppercase shadow-[3px_3px_0_0_var(--signal)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_var(--signal)] active:translate-y-0 active:shadow-[1px_1px_0_0_var(--signal)] sm:px-4"
          >
            Register
            <ArrowDown aria-hidden="true" className="size-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
