import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bio-Conclave · Biotech Hackathon",
  description:
    "Bio-Conclave — a biotech hackathon for builders in computational biology, medtech and synthetic bio. Track registration and submission deadlines.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("dark", grotesk.variable, jetbrains.variable, geist.variable, "font-sans")}
    >
      <body>{children}</body>
    </html>
  );
}
