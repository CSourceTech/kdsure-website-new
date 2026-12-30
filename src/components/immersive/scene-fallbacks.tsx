"use client";

import Link from "next/link";
import type { KdProject } from "@/data/projects";
import { facadeUrl, type FacadeKey } from "./facades";

const FALLBACK_SLOTS: Array<{
  left: number;
  width: number;
  height: number;
  facade: FacadeKey;
}> = [
  { left: 5, width: 9, height: 52, facade: "ivory" },
  { left: 15, width: 9, height: 70, facade: "glass" },
  { left: 27, width: 11, height: 88, facade: "amber" },
  { left: 36, width: 9, height: 64, facade: "aqua" },
  { left: 48, width: 12, height: 96, facade: "ivory" },
  { left: 60, width: 11, height: 82, facade: "amber" },
  { left: 71, width: 9, height: 66, facade: "glass" },
  { left: 82, width: 10, height: 78, facade: "aqua" },
  { left: 93, width: 10, height: 54, facade: "ivory" },
];

/** Shared sky-blue / champagne grade so every tower reads as one development. */
const SHARED_SHADE =
  "linear-gradient(90deg, rgba(20,38,60,0.42) 0%, rgba(20,38,60,0.08) 13%, rgba(255,238,210,0.10) 48%, rgba(255,238,210,0.2) 82%, rgba(20,38,60,0.44) 100%)";

/** Real project facade texture with the shared slab, glass and champagne trim overlays. */
function TowerFacade({
  facade,
  active,
  slabStep,
}: {
  facade: FacadeKey;
  active?: boolean;
  slabStep: string;
}) {
  return (
    <>
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: `url(${facadeUrl(facade)})`,
          backgroundSize: "100% auto",
          backgroundRepeat: "repeat-y",
          backgroundPosition: "center top",
        }}
      />
      <div className="pointer-events-none absolute inset-0" style={{ background: SHARED_SHADE }} />
      {/* Champagne floor slabs */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `repeating-linear-gradient(180deg, rgba(242,227,204,0.5) 0 1.5px, rgba(242,227,204,0) 1.5px ${slabStep})`,
        }}
      />
      {/* Sky glass balcony rows */}
      <div
        className="pointer-events-none absolute inset-x-[9%] inset-y-0 opacity-25"
        style={{
          background: `repeating-linear-gradient(180deg, rgba(143,184,210,0.9) 0 1.5px, rgba(143,184,210,0) 1.5px ${slabStep})`,
        }}
      />
      {/* Champagne corner fins */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-[#f0dfc2]/90 via-[#d9c6a7]/45 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-[#f0dfc2]/90 via-[#d9c6a7]/45 to-transparent" />
      {active ? (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: "linear-gradient(180deg, rgba(255,220,165,0.5), rgba(255,220,165,0.08))",
            mixBlendMode: "soft-light",
          }}
        />
      ) : null}
    </>
  );
}

/** Static CSS skyline used when WebGL is unavailable. Towers stay clickable. */
export function DistrictFallback({
  projects,
  hoveredSlug,
  onHover,
}: {
  projects: KdProject[];
  hoveredSlug: string | null;
  onHover: (slug: string | null) => void;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden" aria-label="KD Sure skyline — nine residences">
      {/* Distant horizon band */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[46%] opacity-60"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(197,213,226,0.55) 42%, rgba(197,213,226,0.9) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%]"
        style={{
          background:
            "repeating-linear-gradient(90deg, rgba(148,170,190,0.5) 0 26px, rgba(148,170,190,0.32) 26px 48px, transparent 48px 86px)",
          maskImage: "linear-gradient(180deg, transparent, black 70%)",
          WebkitMaskImage: "linear-gradient(180deg, transparent, black 70%)",
        }}
      />

      {FALLBACK_SLOTS.map((slot, index) => {
        const project = projects[index % projects.length];
        if (!project) return null;
        const active = hoveredSlug === project.slug;
        return (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            aria-label={`${project.name} — ${project.sector}`}
            onMouseEnter={() => onHover(project.slug)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(project.slug)}
            onBlur={() => onHover(null)}
            className="group absolute bottom-0 flex -translate-x-1/2 flex-col items-center transition-[transform,filter] duration-500 ease-out hover:-translate-y-2 focus-visible:-translate-y-2 focus-visible:outline-none"
            style={{
              left: `${slot.left}%`,
              width: `${slot.width}%`,
              height: `${slot.height}%`,
              transform: active ? "translate(-50%, -0.6rem)" : undefined,
              filter: active
                ? "drop-shadow(0 20px 26px rgba(10,25,42,0.35)) brightness(1.08)"
                : "drop-shadow(0 14px 22px rgba(10,25,42,0.22))",
            }}
          >
            {/* Crown */}
            <div
              className="h-[4%] w-[44%] rounded-t-[2px]"
              style={{ background: "linear-gradient(90deg,#c9b696,#f2e4cc 48%,#b7a481)" }}
            />
            <div className="relative h-[92%] w-full overflow-hidden rounded-t-[3px] border-x border-t border-white/50">
              <TowerFacade facade={slot.facade} active={active} slabStep="7.69%" />
            </div>
            {/* Lobby / base */}
            <div
              className="h-[4%] w-[108%] rounded-b-[2px]"
              style={{ background: "linear-gradient(180deg,#dfcfb5,#a99a82)" }}
            />
          </Link>
        );
      })}
      {/* Small antenna accent on the tallest towers */}
      <div className="pointer-events-none absolute bottom-[93.5%] left-[48%] h-[5%] w-px bg-white/70" />
      <div className="pointer-events-none absolute bottom-[86%] left-[27%] h-[4.5%] w-px bg-white/70" />
    </div>
  );
}

/** CSS tower with the real facade texture, used when WebGL is unavailable. */
export function CloudTowerFallback() {
  return (
    <div className="flex h-full w-full items-end justify-center px-4 pb-2">
      <div className="relative flex h-[80%] w-[min(36vw,150px)] min-w-[104px] flex-col items-center">
        {/* Antenna + crown */}
        <span className="h-[5%] w-[2px] bg-[#efe3cd]/80" />
        <div
          className="h-[4%] w-[42%] rounded-t-[3px] border border-white/40"
          style={{ background: "linear-gradient(90deg,#c9b696,#f3e5cd 48%,#b7a481)" }}
        />
        <div className="h-[2%] w-[64%] rounded-t-[2px] bg-[#e6d6bc]" />
        {/* Tower body */}
        <div className="relative w-full flex-1 overflow-hidden rounded-t-[3px] border-x border-t border-white/55 shadow-[0_28px_70px_-20px_rgba(6,14,26,0.6)]">
          <div
            className="absolute inset-0 bg-cover"
            style={{
              backgroundImage: `url(${facadeUrl("amber")})`,
              backgroundSize: "auto 50%",
              backgroundRepeat: "repeat-y",
              backgroundPosition: "center top",
            }}
          />
          <div className="pointer-events-none absolute inset-0" style={{ background: SHARED_SHADE }} />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "repeating-linear-gradient(180deg, rgba(242,227,204,0.55) 0 1.5px, rgba(242,227,204,0) 1.5px 3.846%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-x-[9%] inset-y-0 opacity-25"
            style={{
              background:
                "repeating-linear-gradient(180deg, rgba(143,184,210,0.9) 0 1.5px, rgba(143,184,210,0) 1.5px 3.846%)",
            }}
          />
          {/* Champagne corner fins + light cap */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[8%] bg-gradient-to-r from-[#f0dfc2]/90 via-[#d9c6a7]/45 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[8%] bg-gradient-to-l from-[#f0dfc2]/90 via-[#d9c6a7]/45 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[#f2e3cb] to-transparent opacity-80" />
        </div>
        {/* Podium */}
        <div className="flex h-[9%] w-[118%] flex-col">
          <div
            className="h-[38%] w-full rounded-t-[2px]"
            style={{ background: "linear-gradient(180deg,#e9dac1,#c7b394)" }}
          />
          <div
            className="relative h-[62%] w-full"
            style={{ background: "linear-gradient(180deg,#b8a688,#8f7f67)" }}
          >
            <span className="absolute left-1/2 top-[22%] h-[38%] w-[42%] -translate-x-1/2 rounded-t-[2px] bg-[#ffe0ab]/80 blur-[0.3px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

/** CSS cutaway of the ten showroom floors, with clickable floor selection. */
export function ShowroomFallback({
  activeFloor,
  onSelect,
}: {
  activeFloor: number;
  onSelect: (floor: number) => void;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-6 pb-28 pt-40 opacity-60 md:opacity-100 lg:pl-[42%] lg:pr-8">
      {/* Roof */}
      <div className="mb-1 hidden h-2 w-[54%] rounded-t-full bg-[#d9cfbe]/80 lg:block" />
      <div className="mb-2 hidden w-[44%] flex-col items-center gap-1 lg:flex">
        <span className="h-7 w-[2px] bg-[#efe6d8]/70" />
        <span className="h-px w-[24%] bg-[#d9cfbe]/70" />
      </div>
      <div className="flex w-full max-w-xs flex-col-reverse gap-[3px] lg:max-w-sm">
        {Array.from({ length: 10 }).map((_, index) => {
          const active = index === activeFloor;
          return (
            <button
              key={index}
              type="button"
              onClick={() => onSelect(index)}
              aria-label={`Floor ${index + 1}`}
              aria-pressed={active}
              className={`group relative flex h-4 shrink-0 items-center justify-between gap-1 overflow-hidden rounded-[3px] border px-2 text-left transition-all duration-300 sm:h-5 lg:h-7 lg:px-3 ${
                active
                  ? "border-[#e9cfa0]/50 bg-[#e9cfa0]/20 text-transparent md:border-[#ffd9a0]/80 md:bg-[#ffe2b4] md:text-[#1a1610] md:shadow-[0_10px_40px_-10px_rgba(255,205,130,0.75)]"
                  : "border-white/15 bg-white/[0.07] text-white/70 hover:border-white/40 hover:bg-white/15"
              }`}
              style={{
                width: `${80 + Math.min(index, 5) * 3.4}%`,
                alignSelf: "center",
              }}
            >
              <span className="hidden font-jost text-[0.52rem] leading-none tracking-[0.2em] md:inline lg:text-[0.6rem]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex items-center gap-[2px] lg:gap-[3px]">
                {Array.from({ length: 8 }).map((__, col) => {
                  const lit = (index * 5 + col * 3) % 7 < 3;
                  return (
                    <span
                      key={col}
                      className="block h-2 w-1.5 rounded-[1px] lg:h-3 lg:w-2.5"
                      style={{
                        background: active
                          ? "rgba(233,207,160,0.65)"
                          : lit
                            ? "rgba(255,220,166,0.55)"
                            : "rgba(160,200,232,0.3)",
                      }}
                    />
                  );
                })}
              </span>
              <span className="hidden font-jost text-[0.6rem] uppercase tracking-[0.2em] lg:inline">
                Residences
              </span>
            </button>
          );
        })}
      </div>
      {/* Lobby */}
      <div className="mt-2 hidden h-7 w-[88%] items-center justify-center rounded-t-[2px] border-t border-white/20 bg-[#2a251d]/70 md:flex">
        <span className="font-jost text-[0.54rem] uppercase tracking-[0.26em] text-white/55">
          Lobby
        </span>
      </div>
    </div>
  );
}
