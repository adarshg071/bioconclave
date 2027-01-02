import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-card/80">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start justify-between gap-5 px-5 py-7 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <Logo />
        <div className="flex flex-col gap-2 sm:items-end">
          <p className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
            <span aria-hidden="true" className="text-signal">
              &gt;_
            </span>
            bio-conclave --status standby
          </p>
          <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase sm:text-[11px]">
            © 2027 Bio-Conclave · Biotech Department
          </p>
        </div>
      </div>
    </footer>
  );
}
