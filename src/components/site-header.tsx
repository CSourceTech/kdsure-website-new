"use client";

import { usePathname } from "next/navigation";
import { ThemeHeader } from "@/components/immersive/theme-header";

export function SiteHeader() {
  const pathname = usePathname();

  // The new home, residence and About pages carry their own theme headers.
  const hasOwnHeader =
    pathname === "/" ||
    pathname === "/about" ||
    (pathname.startsWith("/projects/") && pathname !== "/projects");
  if (hasOwnHeader) return null;

  // Legacy tools share the same sticky, compact header so scrolling never hides
  // content behind a fixed bar and the whole site reads as one product.
  return <ThemeHeader tone="light" ctaLabel="Talk to KD Sure" ctaHref="/contact" />;
}
