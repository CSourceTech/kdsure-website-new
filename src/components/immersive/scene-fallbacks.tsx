"use client";

import Link from "next/link";
import type { KdProject } from "@/data/projects";

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const FALLBACK_SLOTS = [
  { left: 5, width: 9, height: 52, tone: 0 },
  { left: 15, width: 9, height: 70, tone: 1 },
  { left: 27, width: 11, height: 88, tone: 2 },
  { left: 36, width: 9, height: 64, tone: 3 },
  { left: 48, width: 12, height: 96, tone: 1 },
  { left: 60, width: 11, height: 82, tone: 2 },
  { left: 71, width: 9, height: 66, tone: 0 },
  { left: 82, width: 10, height: 78, tone: 1 },
  { left: 93, width: 10, height: 54, tone: 3 },
];

const FALLBACK_TONES = [
  { body: "#d8d4cb", glass: "#9b958c", frame: "#c4bfb4" },
  { body: "#93b8dc", glass: "#eef1f4", frame: "#cbd9e7" },
  { body: "#6f93b9", glass: "#cfdce8", frame: "#b6c9db" },
  { body: "#ebe6dd", glass: "#b8ad9c", frame: "#d6cec1" },
];

function towerWindows(seed: number) {
  const random = seeded(seed);
  const cols = 4;
  const rows = 14;
  return Array.from({ length: rows * cols }, () => {
    const roll = random();
    return roll < 0.46 ? "#ffe0ad" : roll < 0.66 ? "#e7be86" : "#5d7f9c";
  });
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
        const tone = FALLBACK_TONES[slot.tone];
        const active = hoveredSlug === project.slug;
        const windows = towerWindows(project.id * 31 + index * 17);
        return (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            aria-label={`${project.name} — ${project.sector}`}
            onMouseEnter={() => onHover(project.slug)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(project.slug)}
            onBlur={() => onHover(null)}
            className="group absolute bottom-0 block -translate-x-1/2 transition-[transform,filter] duration-500 ease-out hover:-translate-y-2 focus-visible:-translate-y-2 focus-visible:outline-none"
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
              className="mx-auto h-[5%] w-[38%] rounded-t-[3px]"
              style={{ background: tone.frame }}
            />
            <div
              className="relative flex h-[95%] flex-col overflow-hidden rounded-t-[4px] border-x border-t border-white/40"
              style={{
                background: `linear-gradient(90deg, ${tone.body} 0%, ${tone.body} 14%, ${tone.frame} 14%, ${tone.frame} 20%, ${tone.body} 20%, ${tone.body} 80%, ${tone.frame} 80%, ${tone.frame} 86%, ${tone.body} 86%, ${tone.body} 100%)`,
              }}
            >
              {/* Balcony bands + glazing */}
              <div className="absolute inset-x-[12%] inset-y-[4%] flex flex-col justify-between gap-px overflow-hidden bg-white/10">
                {Array.from({ length: 14 }).map((_, row) => (
                  <div
                    key={row}
                    className="grid min-h-0 flex-1 grid-cols-4 gap-[2px] border-b border-white/45 bg-white/15 p-[1px]"
                  >
                    {windows.slice(row * 4, row * 4 + 4).map((color, cell) => (
                      <span
                        key={cell}
                        className="block h-full w-full"
                        style={{ background: color, opacity: 0.92 }}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.28),transparent_32%,rgba(8,18,30,0.16))]" />
            </div>
          </Link>
        );
      })}
      {/* Small antenna accent on the tallest towers */}
      <div className="pointer-events-none absolute bottom-[93.5%] left-[48%] h-[5%] w-px bg-white/70" />
      <div className="pointer-events-none absolute bottom-[86%] left-[27%] h-[4.5%] w-px bg-white/70" />
    </div>
  );
}

/** Static SVG tower used when WebGL is unavailable on the property hero. */
export function CloudTowerFallback({ seed = 1 }: { seed?: number }) {
  const floors = 26;
  const random = seeded(seed);
  const windows: Array<{ x: number; y: number; fill: string; side?: boolean }> = [];
  for (let f = 0; f < floors; f++) {
    const y = 452 - f * 15.4;
    for (let c = 0; c < 3; c++) {
      if (random() < 0.16) continue;
      const warm = random() < 0.58;
      windows.push({
        x: 150 + c * 21 + 3,
        y: y + 4,
        fill: warm ? (random() > 0.5 ? "#ffe3b2" : "#e9bf7d") : "#53718a",
      });
    }
    for (const side of [-1, 1]) {
      if (random() < 0.24) continue;
      windows.push({
        x: side === -1 ? 122 : 238,
        y: y + 4,
        fill: random() < 0.5 ? "#ffe3b2" : "#67849a",
        side: true,
      });
    }
  }

  return (
    <div className="flex h-full w-full items-end justify-center">
      <svg
        viewBox="0 0 360 520"
        preserveAspectRatio="xMidYMax meet"
        className="h-full w-full max-w-md"
        role="img"
        aria-label="Concept tower illustration"
      >
        <defs>
          <linearGradient id="tower-glass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4d7595" />
            <stop offset="48%" stopColor="#7ea6c2" />
            <stop offset="100%" stopColor="#456888" />
          </linearGradient>
          <linearGradient id="tower-stone" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d7cdbd" />
            <stop offset="100%" stopColor="#b5a996" />
          </linearGradient>
          <linearGradient id="tower-base" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c6bcab" />
            <stop offset="100%" stopColor="#8d8374" />
          </linearGradient>
          <radialGradient id="tower-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffd9a3" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffd9a3" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="180" cy="470" rx="150" ry="44" fill="url(#tower-glow)" />
        <ellipse cx="180" cy="486" rx="128" ry="12" fill="#1b2836" opacity="0.25" />

        {/* Podium */}
        <rect x="96" y="466" width="168" height="11" rx="2" fill="url(#tower-base)" />
        <rect x="110" y="454" width="140" height="14" rx="2" fill="#c9bfaf" />
        <rect x="132" y="459" width="36" height="9" fill="#ffd9a0" opacity="0.55" />
        <rect x="194" y="459" width="26" height="9" fill="#ffe3b2" opacity="0.45" />

        {/* Side stone bays */}
        <rect x="119" y="38" width="10" height="418" fill="url(#tower-stone)" />
        <rect x="231" y="38" width="10" height="418" fill="url(#tower-stone)" />

        {/* Core glazing */}
        <rect x="129" y="34" width="102" height="422" fill="url(#tower-glass)" />
        <rect x="147" y="34" width="6" height="422" fill="#e3d8c7" opacity="0.8" />
        <rect x="207" y="34" width="6" height="422" fill="#e3d8c7" opacity="0.8" />

        {/* Slabs and balconies */}
        {Array.from({ length: floors + 1 }).map((_, f) => {
          const y = 450 - f * 15.4;
          return (
            <g key={f}>
              <rect x="112" y={y} width="136" height="2.6" fill="#d9cfbe" />
              <rect x="122" y={y - 2} width="116" height="1.6" fill="#8fb8d2" opacity="0.55" />
            </g>
          );
        })}

        {/* Lit and cool windows */}
        {windows.map((win, index) =>
          win.side ? (
            <rect key={index} x={win.x} y={win.y} width="2.4" height="6" fill={win.fill} opacity="0.9" />
          ) : (
            <rect key={index} x={win.x} y={win.y} width="15" height="6.4" fill={win.fill} opacity="0.92" />
          ),
        )}

        {/* Roof crown */}
        <rect x="126" y="27" width="108" height="8" rx="2" fill="#d8cfc0" />
        <rect x="150" y="16" width="60" height="11" rx="2" fill="#c7bcaa" />
        <rect x="186" y="2" width="2.4" height="16" fill="#efe6d8" />
      </svg>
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
