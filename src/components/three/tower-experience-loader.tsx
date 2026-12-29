"use client";

import dynamic from "next/dynamic";

const TowerExperience = dynamic(() => import("@/components/three/tower-experience"), {
  ssr: false,
  loading: () => (
    <div className="grid h-[610px] place-items-center border border-line bg-[linear-gradient(180deg,#a8dbf8_0%,#d9f2ff_52%,#effaff_100%)] sm:h-[660px] lg:h-[700px]">
      <div className="glass px-5 py-4 text-center">
        <div className="mx-auto size-8 animate-spin rounded-full border-2 border-azure/25 border-t-azure" />
        <p className="label-mono mt-3 text-azure-deep">Building the tower…</p>
      </div>
    </div>
  ),
});

export function TowerExperienceLoader(props: {
  projectName: string;
  sector: string;
  configs: string[];
}) {
  return <TowerExperience {...props} />;
}