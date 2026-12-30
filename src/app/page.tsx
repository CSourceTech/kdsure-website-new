import type { Metadata } from "next";
import ImmersiveHome from "@/components/immersive/immersive-home";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "KD Sure — Exceptional spaces, thoughtfully presented",
  description:
    "Explore a considered collection of high-rise residences, penthouses and new addresses across Noida and Greater Noida West. Click a tower to enter its residence, see every floor above the city, step inside and plan a viewing.",
  openGraph: {
    title: "KD Sure — Exceptional spaces, thoughtfully presented",
    description:
      "A multi-tower skyline of high-rise residences across Noida and Greater Noida West. Hover a tower, enter its residence.",
    type: "website",
  },
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "KD Sure Residences",
    description:
      "A considered collection of high-rise residences across Noida and Greater Noida West, published by KD Sure.",
    hasPart: projects.slice(0, 12).map((project) => ({
      "@type": "ApartmentComplex",
      name: project.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: project.sector,
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      url: `https://kdsure.com/projects/${project.slug}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ImmersiveHome />
    </>
  );
}