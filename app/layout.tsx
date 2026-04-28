import type { Metadata } from "next";
import { Archivo_Black, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Archivo_Black({ variable: "--font-display", subsets: ["latin"], weight: ["400"], display: "swap" });
const body = Archivo({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Commercial Roofing — Fresno Flat-Roof & Industrial Roof Contractor",
  description:
    "Commercial Roofing (Flat Roof Pros) — Fresno's specialist for flat-roof and industrial roofing. Repair, replacement, inspection, certification, restoration and roof coating. 4.5★ across 15 reviews.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}>
      <body className="min-h-[100dvh] bg-tar text-concrete font-[family-name:var(--font-body)]">{children}</body>
    </html>
  );
}
