"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  ArrowUpRight,
  Layers,
  MessageCircle,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import type { KdProject } from "@/data/projects";
import type { ShowcaseFloor } from "@/data/showcase";
import { projectEnquiryMessage, whatsappHref } from "@/lib/contact";
import { FloorPlanSvg } from "@/components/immersive/floor-plan-svg";
import { InteriorTour } from "@/components/immersive/interior-tour";
import type { RoomId } from "@/components/immersive/interior-tour-data";

const ShowroomScene = dynamic(() => import("@/components/immersive/showroom-scene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center">
      <div className="text-center">
        <div className="mx-auto size-8 animate-spin rounded-full border-2 border-white/15 border-t-white" />
        <p className="mt-4 font-jost text-[0.62rem] uppercase tracking-[0.24em] text-white/50">
          Setting the floors…
        </p>
      </div>
    </div>
  ),
});

export function TowerShowroom({
  project,
  floors,
}: {
  project: KdProject;
  floors: ShowcaseFloor[];
}) {
  const defaultIndex = useMemo(() => Math.min(3, Math.max(0, floors.length - 1)), [floors.length]);
  const [floorIndex, setFloorIndex] = useState(defaultIndex);
  const [tourOpen, setTourOpen] = useState(false);
  const [initialRoom, setInitialRoom] = useState<RoomId>("living");
  const [planOpen, setPlanOpen] = useState(false);

  const floor = floors[floorIndex] ?? floors[0];
  const enquiry = projectEnquiryMessage(project.name, `${floor.name} · ${floor.tier}`);

  const openTour = (room: RoomId = "living") => {
    setInitialRoom(room);
    setTourOpen(true);
  };

  return (
    <>
      <section
        id="experience"
        className="relative scroll-mt-24 overflow-hidden rounded-[1.5rem] bg-[#070706] text-white shadow-[0_50px_120px_-60px_rgba(13,13,12,0.75)] md:rounded-[2rem]"
      >
        {/* Ambient light */}
        <div className="pointer-events-none absolute -left-40 top-10 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(255,196,128,0.16),transparent_68%)]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(120,170,220,0.14),transparent_68%)]" />

        <div className="relative grid lg:grid-cols-[minmax(0,1fr)_17.5rem]">
          {/* Scene */}
          <div className="relative h-[34rem] sm:h-[38rem] md:h-[42rem] lg:h-[44rem]">
            <div className="absolute inset-0">
              <ShowroomScene
                activeFloor={floorIndex}
                onSelect={(index) => {
                  if (floors[index]) setFloorIndex(index);
                }}
              />
            </div>
            {/* Readability veil behind the top copy */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-64 bg-gradient-to-b from-[#070706] via-[#070706]/70 to-transparent" />

            {/* Top overlay */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col gap-3 p-4 md:flex-row md:items-start md:justify-between md:gap-4 md:p-8">
              <div>
                <p className="theme-kicker text-[0.62rem] text-[#e9cfa0] md:text-[0.72rem]">The residence experience</p>
                <h3 className="mt-2 max-w-sm font-jost text-[clamp(1.5rem,5vw,2.6rem)] font-light leading-[1.02] tracking-[-0.035em] text-white md:mt-3">
                  Ten floors of{" "}
                  <span className="serif-accent font-normal text-[#f2ddb8]">quiet luxury.</span>
                </h3>
                <p className="mt-2 hidden max-w-xs font-jost text-xs leading-relaxed text-white/55 sm:block">
                  Orbit the cutaway, pick a floor and enter a residence. Selected:{" "}
                  <span className="text-white/85">{floor.name}</span>.
                </p>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 font-jost text-[0.55rem] uppercase tracking-[0.16em] text-white/70 backdrop-blur md:px-3.5 md:py-2 md:text-[0.6rem] md:tracking-[0.18em]">
                <Sparkles className="size-3 text-[#e9cfa0] md:size-3.5" aria-hidden="true" />
                Concept demo · not sanctioned plans
              </span>
            </div>

            {/* Bottom overlay */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 bg-gradient-to-t from-[#070706] via-[#070706]/70 to-transparent p-4 pt-16 sm:flex-row sm:items-end sm:justify-between sm:gap-4 sm:pt-20 md:p-8 md:pt-24">
              <div className="pointer-events-auto">
                <p className="font-jost text-[0.58rem] uppercase tracking-[0.22em] text-white/45 md:text-[0.62rem] md:tracking-[0.24em]">
                  Selected floor
                </p>
                <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1 md:mt-1.5">
                  <span className="font-jost text-2xl font-light tracking-[-0.03em] text-white md:text-4xl">
                    {floor.name}
                  </span>
                  <span className="font-jost text-[0.65rem] uppercase tracking-[0.16em] text-[#e9cfa0] md:text-xs md:tracking-[0.2em]">
                    {floor.tier} · {floor.primaryConfig}
                  </span>
                </p>
              </div>
              <div className="pointer-events-auto grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => setPlanOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-black/30 px-3 py-2.5 font-jost text-xs font-medium text-white backdrop-blur transition-colors hover:border-white hover:bg-white hover:text-ink sm:px-5 sm:py-3 sm:text-sm"
                >
                  <Layers className="size-4" aria-hidden="true" />
                  Floor plan
                </button>
                <button
                  type="button"
                  onClick={() => openTour("living")}
                  className="group inline-flex items-center justify-between gap-2 rounded-full bg-white py-1.5 pl-4 pr-1.5 font-jost text-xs font-medium text-ink transition-colors hover:bg-[#f3ead9] sm:gap-3 sm:py-2 sm:pl-6 sm:pr-2 sm:text-sm"
                >
                  Enter residence
                  <span className="grid size-8 place-items-center rounded-full bg-ink text-white transition-transform group-hover:scale-105 sm:size-10">
                    <Play className="ml-0.5 size-3.5 fill-current sm:size-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Floor rail */}
          <aside className="relative border-t border-white/10 bg-[#0b0a09]/80 p-5 backdrop-blur md:p-6 lg:border-l lg:border-t-0">
            <div className="flex items-center justify-between gap-3">
              <p className="font-jost text-[0.62rem] uppercase tracking-[0.24em] text-white/50">
                Floors · tap to explore
              </p>
              <span className="font-jost text-[0.62rem] text-white/35">
                {String(floorIndex + 1).padStart(2, "0")}/{String(floors.length).padStart(2, "0")}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1 lg:gap-2">
              {[...floors].reverse().map((item) => (
                <button
                  key={item.index}
                  type="button"
                  aria-pressed={floorIndex === item.index}
                  onClick={() => setFloorIndex(item.index)}
                  className="exp-floor-pill flex items-center justify-between gap-3 rounded-full px-4 py-2.5 text-left transition-colors"
                >
                  <span className="font-jost text-[0.8rem] font-medium tracking-[0.1em]">
                    {item.ordinal} FLOOR
                  </span>
                  <span className="hidden truncate font-jost text-[0.6rem] uppercase tracking-[0.14em] opacity-60 sm:inline">
                    {item.tier}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 lg:block">
              <p className="font-jost text-xs leading-relaxed text-white/55">
                Want the real floor plans, live availability and all-in pricing for {project.name}?
              </p>
              <a
                href={whatsappHref(enquiry)}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#e9cfa0]/50 px-4 py-2.5 font-jost text-xs font-medium text-[#f0dcb6] transition-colors hover:bg-[#e9cfa0] hover:text-ink"
              >
                <MessageCircle className="size-3.5" aria-hidden="true" />
                Request actual plans
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>

        {/* Quick room entry strip */}
        <div className="relative flex flex-col gap-3 border-t border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="font-jost text-[0.58rem] uppercase tracking-[0.18em] text-white/40 sm:text-[0.6rem] sm:tracking-[0.2em]">
              Enter at
            </span>
            {(
              [
                ["living", "Living room"],
                ["dining", "Dining & kitchen"],
                ["balcony", "Balcony"],
                ["bedroom", "Master bedroom"],
                ["foyer", "Foyer & lift"],
              ] as Array<[RoomId, string]>
            ).map(([room, label]) => (
              <button
                key={room}
                type="button"
                onClick={() => openTour(room)}
                className="rounded-full border border-white/15 px-3 py-2 font-jost text-[0.7rem] text-white/70 transition-colors hover:border-white hover:text-white sm:px-3.5 sm:py-1.5 sm:text-xs"
              >
                {label}
              </button>
            ))}
          </div>
          <p className="font-jost text-[0.65rem] leading-relaxed text-white/40">
            Representative interior · walk the rooms with hotspots, sound and fullscreen.
          </p>
        </div>
      </section>

      {/* Floor plan modal */}
      {planOpen && floor ? (
        <div
          className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} representative floor plan, ${floor.name}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setPlanOpen(false);
          }}
        >
          <div className="theme-rise max-h-full w-full max-w-5xl overflow-y-auto rounded-2xl bg-[#f4f1ea] p-3 text-ink shadow-2xl md:p-6">
            <div className="flex items-start justify-between gap-4 px-2 pb-3 md:px-0">
              <div>
                <p className="theme-kicker text-stone">
                  {floor.name} · {floor.tier}
                </p>
                <h3 className="mt-1.5 font-jost text-2xl font-light tracking-[-0.03em]">
                  Representative residence plan
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPlanOpen(false)}
                className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-white"
                aria-label="Close floor plan"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-black/10 bg-white">
              <FloorPlanSvg project={project} floor={floor} className="h-auto w-full" />
            </div>
            <p className="mt-3 px-2 font-jost text-xs leading-relaxed text-stone md:px-0">
              Indicative concept plan for demonstration only — not {project.name}&apos;s sanctioned
              plan, unit layout or live availability. Ask KD Sure for the developer&apos;s actual
              plans.
            </p>
          </div>
        </div>
      ) : null}

      {/* Fullscreen interior tour */}
      {tourOpen && floor ? (
        <InteriorTour
          project={project}
          floor={floor}
          initialRoom={initialRoom}
          onClose={() => setTourOpen(false)}
        />
      ) : null}
    </>
  );
}
