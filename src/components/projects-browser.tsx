"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { projects, sectors } from "@/data/projects";

export function ProjectsBrowser() {
  const [sector, setSector] = useState("All sectors");
  const [config, setConfig] = useState("Any");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesSector = sector === "All sectors" || project.sector === sector;
      const matchesConfig = config === "Any" || project.configs.includes(config);
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.sector.toLowerCase().includes(q) ||
        project.location.toLowerCase().includes(q) ||
        project.configs.join(" ").toLowerCase().includes(q);
      return matchesSector && matchesConfig && matchesQuery;
    });
  }, [sector, config, query]);

  const configs = ["Any", "2 BHK", "3 BHK", "4 BHK", "5 BHK"];
  const hasFilters = sector !== "All sectors" || config !== "Any" || query.trim() !== "";

  return (
    <div>
      <div className="border border-line bg-white p-4 md:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative block flex-1">
            <span className="sr-only">Search projects by name or sector</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search project, sector or configuration…"
              className="h-11 w-full border border-line bg-mist/40 pl-10 pr-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/75 focus:border-azure focus:bg-white"
            />
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <span className="label-mono mr-1 text-[0.58rem] text-muted">BHK</span>
            {configs.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setConfig(item)}
                aria-pressed={config === item}
                className={`border px-3 py-2 text-xs font-semibold transition-colors ${
                  config === item
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-white text-ink/70 hover:border-azure hover:text-ink"
                }`}
              >
                {item === "Any" ? "Any" : item}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <span className="label-mono mr-1 text-[0.58rem] text-muted">Sector</span>
          {["All sectors", ...sectors].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSector(item)}
              aria-pressed={sector === item}
              className={`border px-3 py-1.5 text-xs font-semibold transition-colors ${
                sector === item
                  ? "border-azure bg-skysoft text-ink"
                  : "border-line bg-white text-ink/65 hover:border-azure"
              }`}
            >
              {item}
            </button>
          ))}
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setSector("All sectors");
                setConfig("Any");
                setQuery("");
              }}
              className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-azure-deep hover:underline"
            >
              <X className="size-3.5" aria-hidden="true" /> Clear filters
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex items-baseline justify-between gap-4">
        <p className="label-mono text-muted">
          Showing {filtered.length} of {projects.length} projects
        </p>
        <p className="hidden text-[0.72rem] text-muted sm:block">Project snapshot · 29 Dec 2026</p>
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index < 3} />
          ))}
        </div>
      ) : (
        <div className="mt-6 border border-line bg-mist/50 p-8 text-center">
          <p className="font-display text-xl font-bold text-ink">No project matches those filters.</p>
          <p className="mt-2 text-sm text-muted">
            Try a different sector or clear the filters. Or send us the brief and we&apos;ll look beyond
            the published list.
          </p>
          <button
            type="button"
            onClick={() => {
              setSector("All sectors");
              setConfig("Any");
              setQuery("");
            }}
            className="btn btn-primary mt-5"
          >
            Show all projects
          </button>
        </div>
      )}
    </div>
  );
}