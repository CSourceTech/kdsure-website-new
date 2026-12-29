"use client";

import { useSearchParams } from "next/navigation";
import { RoiStudio } from "@/components/roi/roi-studio";

export function RoiClient() {
  const params = useSearchParams();
  const project = params.get("project") ?? undefined;
  return <RoiStudio initialSlug={project} />;
}