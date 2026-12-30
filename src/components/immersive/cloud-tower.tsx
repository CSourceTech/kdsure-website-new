"use client";

import dynamic from "next/dynamic";

const CloudTowerScene = dynamic(() => import("@/components/immersive/cloud-tower-scene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center">
      <div className="relative h-[82%] w-24">
        <div className="absolute inset-x-0 bottom-0 top-6 animate-pulse rounded-t-sm bg-gradient-to-b from-white/30 via-white/15 to-white/5 blur-[0.5px]" />
        <div className="absolute inset-x-3 bottom-0 top-16 rounded-t-sm bg-white/10" />
        <div className="absolute inset-x-0 -bottom-3 h-3 rounded-full bg-white/25 blur-sm" />
      </div>
    </div>
  ),
});

export function CloudTower({ seed = 1 }: { seed?: number }) {
  return <CloudTowerScene seed={seed} />;
}
