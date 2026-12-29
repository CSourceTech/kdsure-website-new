"use client";

import { useSearchParams } from "next/navigation";
import { FitFinder } from "@/components/finder/fit-finder";
import type { FinderPath } from "@/lib/finder";

export function FindClient() {
  const params = useSearchParams();
  const raw = params.get("path");
  const initialPath: FinderPath = raw === "plot" ? "plot" : raw === "invest" ? "invest" : "home";
  return <FitFinder initialPath={initialPath} />;
}