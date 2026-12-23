import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import "maplibre-gl/dist/maplibre-gl.css";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from "@vercel/speed-insights/next";
import WebVitals from "./components/WebVitals";

const inter = Inter({
  variable: "--font-inter",
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
});

const aero = localFont({
  src: "../assets/fonts/aero.ttf",
  variable: "--font-aero",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Altvue",
  description: "Your Alternative Focus App",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${aero.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <WebVitals />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
