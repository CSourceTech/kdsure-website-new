import type { Metadata } from "next";
import { JetBrains_Mono, Manrope, Sora } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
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

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kdsure.com"),
  title: {
    default: "KD Sure — Find your place above Noida",
    template: "%s | KD Sure",
  },
  description:
    "Explore high-rise homes across Noida and Greater Noida West on an interactive skyline map, find your fit, test the numbers and talk to KD Sure.",
  keywords: [
    "KD Sure",
    "property in Noida",
    "Greater Noida West apartments",
    "Noida Extension projects",
    "3 BHK Noida",
    "4 BHK Greater Noida",
  ],
  openGraph: {
    title: "KD Sure — Find your place above Noida",
    description:
      "An interactive way to explore high-rise homes across Noida and Greater Noida West.",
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
    <html lang="en" className={`${sora.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}