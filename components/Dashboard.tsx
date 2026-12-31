"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, LayoutGrid, Timer } from "lucide-react";
import type { Hackathon } from "@/data/hackathons";
import Countdown from "@/components/Countdown";
import Footer from "@/components/Footer";
import HackathonList from "@/components/HackathonList";
import Hero from "@/components/Hero";
import Logo from "@/components/Logo";
import Nav from "@/components/Nav";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const STORAGE_KEY = "bio-conclave-registered";

export default function Dashboard({
  featured,
  hackathons,
}: {
  featured: Hackathon;
  hackathons: Hackathon[];
}) {
  const [registered, setRegistered] = useState(false);

  useEffect(() => {
    try {
      setRegistered(window.localStorage.getItem(STORAGE_KEY) === "1");
    } catch {
      /* storage unavailable — keep default */
    }
  }, []);

  const toggle = () => {
    setRegistered((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  return (
    <div
      id="top"
      className="mx-auto grid min-h-svh w-full max-w-[1440px] lg:grid-cols-[272px_minmax(0,1fr)]"
    >
      <Nav hackathon={featured} registerUrl={featured.registrationUrl} />

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 border-b border-border/60 bg-background/75 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-4 px-5 sm:px-8 lg:px-12">
            <div className="lg:hidden">
              <Logo />
            </div>
            <div className="ml-auto flex items-center gap-3 sm:gap-4">
              <label
                htmlFor="registered-switch"
                className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground"
              >
                <span className="hidden sm:inline">Already registered?</span>
                <Switch
                  id="registered-switch"
                  checked={registered}
                  onCheckedChange={toggle}
                  aria-label="Already registered?"
                />
              </label>
              <Button asChild className="h-9 gap-1.5 px-4">
                <a href={featured.registrationUrl}>
                  Register
                  <ArrowUpRight />
                </a>
              </Button>
            </div>
          </div>

          <nav
            aria-label="Sections"
            className="flex items-center gap-1 border-t border-border/60 px-4 py-2 lg:hidden"
          >
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="h-8 gap-2 px-3 text-muted-foreground"
            >
              <a href="#countdown">
                <Timer />
                Countdown
              </a>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="h-8 gap-2 px-3 text-muted-foreground"
            >
              <a href="#hackathons">
                <LayoutGrid />
                Hackathons
              </a>
            </Button>
          </nav>
        </header>

        <main className="flex-1 px-5 pb-16 pt-6 sm:px-8 lg:px-12 lg:pt-10">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 lg:gap-16">
            <Hero hackathon={featured}>
              <Countdown hackathon={featured} registered={registered} />
            </Hero>
            <HackathonList items={hackathons} />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
