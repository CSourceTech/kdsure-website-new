"use client";

import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, RotateCcw } from "lucide-react";
import { ProjectCardMini } from "@/components/project-card";
import { sectors, type KdProject } from "@/data/projects";

const SkylineMap = dynamic(() => import("@/components/map/skyline-map"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full min-h-[28rem] place-items-center bg-[linear-gradient(160deg,#dff4ff,#f6fbff)]">
      <div className="text-center">
        <div className="mx-auto size-9 animate-spin rounded-full border-2 border-azure/25 border-t-azure" />
        <p className="label-mono mt-4 text-azure-deep">Raising the map…</p>
      </div>
    </div>
  ),
});

type ExplorerProps = {
  projects: KdProject[];
  mapHeightClass?: string;
};

export function SkylineExplorer({ projects, mapHeightClass = "h-[640px]" }: ExplorerProps) {
  const [sector, setSector] = useState("All sectors");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [fitNonce, setFitNonce] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () => (sector === "All sectors" ? projects : projects.filter((p) => p.sector === sector)),
    [projects, sector],
  );
  const selected = filtered.find((p) => p.slug === selectedSlug) ?? null;
  const fitKey = `${sector === "All sectors" ? "all" : `sector:${sector}`}#${fitNonce}`;

  function selectSector(next: string) {
    setSector(next);
    setSelectedSlug(null);
    setFitNonce((n) => n + 1);
  }

  function selectProject(slug: string) {
    setSelectedSlug(slug);
    if (window.innerWidth < 1024 && listRef.current) {
      // Keep the highlighted row visible after the map flies in.
      window.setTimeout(() => {
        listRef.current
          ?.querySelector(`[data-project="${slug}"]`)
          ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 500);
    }
  }

  const sectorCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of projects) map.set(p.sector, (map.get(p.sector) ?? 0) + 1);
    return map;
  }, [projects]);

  return (
    <div className="overflow-hidden border border-line bg-white shadow-[0_32px_90px_-46px_rgba(10,65,100,0.45)]">
      <div className="grid lg:grid-cols-[24rem_minmax(0,1fr)]">
        {/* Map first on small screens */}
        <div className={`relative order-1 lg:order-2 ${mapHeightClass}`}>
          <SkylineMap
            projects={filtered}
            selectedSlug={selectedSlug}
            fitKey={fitKey}
            sectorView={sector === "All sectors"}
            onSelectSector={selectSector}
            onSelect={selectProject}
            className="h-full w-full"
          />
          {selected ? (
            <div className="glass absolute inset-x-3 bottom-3 z-10 flex items-center gap-3 p-3 lg:hidden">
              <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-skysoft">
                <Image src={selected.images[0]} alt="" fill sizes="80px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="label-mono text-[0.56rem] text-azure-deep">{selected.sector}</p>
                <p className="truncate font-display text-sm font-bold text-ink">{selected.name}</p>
                <p className="mt-0.5 truncate text-xs text-muted">
                  {selected.publishedConfig} · {selected.publishedPrice}
                </p>
              </div>
              <Link
                href={`/projects/${selected.slug}`}
                className="grid size-10 shrink-0 place-items-center bg-ink text-white"
                aria-label={`View ${selected.name}`}
              >
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          ) : null}
          <div className="pointer-events-none absolute left-4 top-4 z-10 hidden bg-white/85 px-3 py-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ink backdrop-blur lg:block">
            Pins are approximate sector positions
          </div>
        </div>

        {/* Sidebar */}
        <div className="order-2 flex flex-col border-t border-line lg:order-1 lg:border-r lg:border-t-0">
          <div className="border-b border-line bg-mist/70 p-5 md:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="label-mono text-azure-deep">Area selector</p>
              <button
                type="button"
                onClick={() => selectSector("All sectors")}
                className="inline-flex items-center gap-1.5 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-muted transition-colors hover:text-ink"
              >
                <RotateCcw className="size-3" aria-hidden="true" />
                Reset map
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["All sectors", ...sectors].map((name) => {
                const active = sector === name;
                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => selectSector(name)}
                    aria-pressed={active}
                    className={`border px-3 py-2 text-xs font-semibold transition-all ${
                      active
                        ? "border-ink bg-ink text-white"
                        : "border-line bg-white text-ink/75 hover:border-azure hover:text-ink"
                    }`}
                  >
                    {name}
                    <span className={`ml-1.5 font-mono text-[0.6rem] ${active ? "text-sky-200" : "text-muted"}`}>
                      {sectorCounts.get(name) ?? projects.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5 md:px-6">
            <p className="label-mono text-muted">
              {filtered.length} {filtered.length === 1 ? "project" : "projects"} in view
            </p>
            {selected ? (
              <button
                type="button"
                className="text-xs font-semibold text-azure-deep hover:underline"
                onClick={() => setSelectedSlug(null)}
              >
                Clear selection
              </button>
            ) : null}
          </div>

          <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto p-5 md:p-6 lg:max-h-[31rem]">
            {selected ? (
              <div className="mb-5 border border-azure/30 bg-skysoft/40 p-3.5">
                <div className="relative aspect-[16/10] overflow-hidden bg-skysoft">
                  <Image
                    src={selected.images[0]}
                    alt={`${selected.name} visual`}
                    fill
                    sizes="(min-width: 1024px) 320px, 90vw"
                    className="object-cover"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 bg-white/90 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-ink backdrop-blur">
                    <MapPin className="size-3 text-azure-deep" aria-hidden="true" />
                    {selected.sector}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-tight text-ink">{selected.name}</h3>
                <p className="mt-1 text-xs text-muted">{selected.location}</p>
                <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3 text-xs">
                  <div>
                    <dt className="label-mono text-[0.55rem] text-muted">Configurations</dt>
                    <dd className="mt-1 font-semibold text-ink">{selected.publishedConfig}</dd>
                  </div>
                  <div>
                    <dt className="label-mono text-[0.55rem] text-muted">Published rate</dt>
                    <dd className="mt-1 font-semibold text-ink">{selected.publishedPrice}</dd>
                  </div>
                  <div>
                    <dt className="label-mono text-[0.55rem] text-muted">Sizes</dt>
                    <dd className="mt-1 font-semibold text-ink">{selected.publishedArea}</dd>
                  </div>
                  <div>
                    <dt className="label-mono text-[0.55rem] text-muted">Possession</dt>
                    <dd className="mt-1 font-semibold text-ink">{selected.publishedPossession}</dd>
                  </div>
                </dl>
                <div className="mt-4 flex gap-2">
                  <Link href={`/projects/${selected.slug}`} className="btn btn-primary flex-1 !min-h-[2.5rem] !px-3 !text-xs">
                    Open project
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  <Link href={`/projects/${selected.slug}#tower`} className="btn btn-outline !min-h-[2.5rem] !px-3 !text-xs">
                    Tower demo
                  </Link>
                </div>
              </div>
            ) : null}

            <div className="space-y-0.5">
              {filtered.map((project) => (
                <div key={project.slug} data-project={project.slug}>
                  <ProjectCardMini project={project} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}