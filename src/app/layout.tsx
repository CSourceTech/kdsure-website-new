import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Jost, Manrope, Sora } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FloatingContact } from "@/components/floating-contact";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kdsure.com"),
  title: {
    default: "KD Sure — Exceptional spaces, thoughtfully presented",
    template: "%s | KD Sure",
  },
  description:
    "High-rise residences, penthouses and new addresses across Noida and Greater Noida West — explored through an interactive skyline, floor-by-floor residences, guided interiors, a fit finder and an ROI studio.",
  keywords: [
    "KD Sure",
    "luxury residences Noida",
    "Greater Noida West apartments",
    "Noida Extension projects",
    "3 BHK Noida",
    "4 BHK Greater Noida",
  ],
  openGraph: {
    title: "KD Sure — Exceptional spaces, thoughtfully presented",
    description:
      "A considered collection of high-rise residences across Noida and Greater Noida West, with interactive skyline and residence tours.",
    type: "website",
    locale: "en_IN",
    siteName: "KD Sure",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sora.variable} ${manrope.variable} ${jetbrains.variable} ${jost.variable} ${instrument.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingContact />
      </body>
    </html>
  );
}