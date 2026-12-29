"use client";

import dynamic from "next/dynamic";

const SkylineScene = dynamic(() => import("@/components/three/skyline-scene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-[linear-gradient(180deg,#a9defa_0%,#dff4ff_50%,#f6fbff_100%)]" />
  ),
});

export function SkylineHero() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <SkylineScene />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_65%_at_78%_8%,rgba(255,211,142,0.35),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#f6fbff] via-[#f6fbff]/45 to-transparent" />
    </div>
  );
}