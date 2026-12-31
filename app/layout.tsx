import type { Metadata } from "next";
import {
  Space_Grotesk,
  JetBrains_Mono,
  Geist,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Bio-Conclave · Biotech Event",
  description:
    "Bio-Conclave — a biotech event for builders in computational biology, medtech and synthetic bio. Countdown to the event start, plus what's on.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        grotesk.variable,
        jetbrains.variable,
        geist.variable,
        instrument.variable,
        "font-sans",
      )}
    >
      <body>{children}</body>
    </html>
  );
}
