import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 px-5 py-6 sm:px-8 lg:px-12">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <Logo />
        <p className="text-xs text-muted-foreground">
          © 2027 Bio-Conclave · Biotech Department
        </p>
      </div>
    </footer>
  );
}
