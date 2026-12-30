"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  DoorOpen,
  Images,
  Info,
  Layers,
  Maximize2,
  MessageCircle,
  Minimize2,
  Sofa,
  Trees,
  UtensilsCrossed,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import type { KdProject } from "@/data/projects";
import type { ShowcaseFloor } from "@/data/showcase";
import { projectEnquiryMessage, whatsappHref } from "@/lib/contact";
import { FloorPlanSvg } from "@/components/immersive/floor-plan-svg";
import {
  adjacentRoom,
  ROOM_ORDER,
  ROOM_TABS,
  ROOMS,
  type RoomId,
} from "@/components/immersive/interior-tour-data";
import { useAmbientSound, useFullscreen } from "@/components/immersive/use-experience";

const ROOM_ICONS = {
  trees: Trees,
  utensils: UtensilsCrossed,
  sofa: Sofa,
  bed: BedDouble,
  bath: Bath,
  door: DoorOpen,
} as const;

type Overlay = "about" | "gallery" | "plan" | null;

const SCENES: Record<
  RoomId,
  {
    wall: string;
    floor: string;
    glow: string;
    view: { left: string; top: string; width: string; height: string };
  }
> = {
  living: {
    wall: "linear-gradient(112deg,#56504a 0%,#3c3732 34%,#2b2825 66%,#1b1917 100%)",
    floor: "linear-gradient(180deg,#3b2f25 0%,#231c16 55%,#120f0c 100%)",
    glow: "radial-gradient(ellipse 42% 52% at 24% 62%, rgba(255,196,128,0.28), transparent 70%)",
    view: { left: "30%", top: "13%", width: "62%", height: "62%" },
  },
  dining: {
    wall: "linear-gradient(112deg,#4a443e 0%,#35302b 40%,#26231f 72%,#181614 100%)",
    floor: "linear-gradient(180deg,#3d3126 0%,#241d17 55%,#110e0c 100%)",
    glow: "radial-gradient(ellipse 40% 44% at 68% 40%, rgba(255,205,145,0.32), transparent 70%)",
    view: { left: "57%", top: "14%", width: "36%", height: "58%" },
  },
  balcony: {
    wall: "linear-gradient(180deg,#7e97b0 0%,#c2d2e0 40%,#e3d9cf 72%,#2a2520 100%)",
    floor: "linear-gradient(180deg,#4a3d31 0%,#2a231d 55%,#14110e 100%)",
    glow: "radial-gradient(ellipse 55% 48% at 74% 24%, rgba(255,224,180,0.42), transparent 70%)",
    view: { left: "0%", top: "0%", width: "100%", height: "82%" },
  },
  bedroom: {
    wall: "linear-gradient(112deg,#4f4943 0%,#39342f 36%,#2a2622 68%,#191715 100%)",
    floor: "linear-gradient(180deg,#3c3026 0%,#221c16 55%,#100e0b 100%)",
    glow: "radial-gradient(ellipse 36% 44% at 30% 56%, rgba(255,193,125,0.3), transparent 70%)",
    view: { left: "48%", top: "17%", width: "46%", height: "52%" },
  },
  bath: {
    wall: "linear-gradient(112deg,#6d675f 0%,#4a453f 42%,#322e2a 74%,#1d1b18 100%)",
    floor: "linear-gradient(180deg,#4a4239 0%,#2b2620 55%,#15130f 100%)",
    glow: "radial-gradient(ellipse 30% 40% at 30% 42%, rgba(255,214,168,0.3), transparent 70%)",
    view: { left: "56%", top: "18%", width: "34%", height: "46%" },
  },
  foyer: {
    wall: "linear-gradient(112deg,#3f3a34 0%,#2c2823 42%,#211e1a 74%,#151311 100%)",
    floor: "linear-gradient(180deg,#3a2f25 0%,#211b15 55%,#0e0c0a 100%)",
    glow: "radial-gradient(ellipse 28% 46% at 30% 48%, rgba(255,203,134,0.32), transparent 70%)",
    view: { left: "62%", top: "12%", width: "24%", height: "62%" },
  },
};

type Building = { x: number; w: number; h: number };

function seedBuildings(seed: number, count: number, minH: number, maxH: number): Building[] {
  let s = seed;
  const random = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const out: Building[] = [];
  let x = -6;
  for (let i = 0; i < count; i++) {
    const w = 14 + random() * 16;
    const h = minH + random() * (maxH - minH);
    out.push({ x, w, h });
    x += w + 1 + random() * 5;
  }
  return out;
}

const FAR_BUILDINGS = seedBuildings(11, 20, 42, 92);
const NEAR_BUILDINGS = seedBuildings(29, 14, 58, 128);
const CLOSE_BUILDINGS = seedBuildings(53, 8, 84, 168);

const VISTAS: Record<
  RoomId,
  { sky: [string, string, string]; sun: string; far: string; near: string; close: string; sunX: number; sunY: number }
> = {
  living: {
    sky: ["#3d5c86", "#93a9c0", "#f0c8a2"],
    sun: "#ffd9a6",
    far: "#93a4b6",
    near: "#586a7c",
    close: "#2f3a46",
    sunX: 312,
    sunY: 148,
  },
  dining: {
    sky: ["#33496b", "#7b8fa9", "#e8b48a"],
    sun: "#ffcc95",
    far: "#8695a8",
    near: "#4e5e70",
    close: "#29323d",
    sunX: 108,
    sunY: 154,
  },
  balcony: {
    sky: ["#4b6f9c", "#a8b9c9", "#f6caa0"],
    sun: "#ffe0b2",
    far: "#9aaaba",
    near: "#5f7080",
    close: "#333f4b",
    sunX: 336,
    sunY: 132,
  },
  bedroom: {
    sky: ["#2f3f63", "#6d7fa2", "#d9a68e"],
    sun: "#ffc5a1",
    far: "#7f8da6",
    near: "#49566e",
    close: "#262e3e",
    sunX: 124,
    sunY: 150,
  },
  bath: {
    sky: ["#6d8db0", "#b9c9d8", "#eedcc4"],
    sun: "#fff0d4",
    far: "#b3c0cc",
    near: "#7d8d9c",
    close: "#48545f",
    sunX: 300,
    sunY: 120,
  },
  foyer: {
    sky: ["#283657", "#5d6e8e", "#c69a86"],
    sun: "#ffc597",
    far: "#74819a",
    near: "#414d63",
    close: "#222a38",
    sunX: 96,
    sunY: 152,
  },
};

function SkylineView({ room }: { room: RoomId }) {
  const v = VISTAS[room];
  const W = 420;
  const H = 260;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${room}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={v.sky[0]} />
          <stop offset="56%" stopColor={v.sky[1]} />
          <stop offset="100%" stopColor={v.sky[2]} />
        </linearGradient>
        <radialGradient id={`sun-${room}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={v.sun} stopOpacity="0.95" />
          <stop offset="45%" stopColor={v.sun} stopOpacity="0.36" />
          <stop offset="100%" stopColor={v.sun} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`haze-${room}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={v.sky[2]} stopOpacity="0" />
          <stop offset="100%" stopColor={v.sky[2]} stopOpacity="0.7" />
        </linearGradient>
      </defs>

      <rect width={W} height={H} fill={`url(#sky-${room})`} />
      <circle cx={v.sunX} cy={v.sunY} r="104" fill={`url(#sun-${room})`} />
      <circle cx={v.sunX} cy={v.sunY} r="19" fill={v.sun} opacity="0.9" />
      {/* Thin cloud streaks */}
      <ellipse cx="150" cy="86" rx="120" ry="14" fill="#ffffff" opacity="0.16" />
      <ellipse cx="310" cy="108" rx="90" ry="10" fill="#fff4e4" opacity="0.18" />
      <ellipse cx="90" cy="128" rx="70" ry="8" fill="#ffffff" opacity="0.12" />

      {FAR_BUILDINGS.map((b, i) => (
        <rect key={`f${i}`} x={b.x} y={H - b.h} width={b.w} height={b.h} fill={v.far} opacity="0.68" />
      ))}
      <rect x="0" y={H - 96} width={W} height="96" fill={`url(#haze-${room})`} />

      {NEAR_BUILDINGS.map((b, i) => (
        <g key={`n${i}`}>
          <rect x={b.x} y={H - b.h} width={b.w} height={b.h} fill={v.near} opacity="0.92" />
          <rect x={b.x + b.w * 0.24} y={H - b.h - 6} width={b.w * 0.52} height="6" fill={v.near} opacity="0.92" />
        </g>
      ))}

      {CLOSE_BUILDINGS.map((b, i) => {
        const cols = Math.max(2, Math.floor((b.w - 6) / 6));
        const rows = Math.max(2, Math.floor((b.h - 14) / 9));
        const cells = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const lit = (i * 7 + r * 5 + c * 3) % 5 < 2;
            cells.push(
              <rect
                key={`${r}-${c}`}
                x={b.x + 4 + c * 6}
                y={H - b.h + 8 + r * 9}
                width="2.6"
                height="3.6"
                rx="0.4"
                fill={lit ? "#ffd9a0" : "#ffffff"}
                opacity={lit ? 0.72 : 0.08}
              />,
            );
          }
        }
        return (
          <g key={`c${i}`}>
            <rect x={b.x} y={H - b.h} width={b.w} height={b.h} fill={v.close} />
            {cells}
          </g>
        );
      })}
      <rect x="0" y={H - 18} width={W} height="18" fill={v.close} opacity="0.85" />
    </svg>
  );
}

function WindowView({ room }: { room: RoomId }) {
  const cfg = SCENES[room];
  const full = room === "balcony";

  return (
    <div
      className={`absolute overflow-hidden shadow-[0_30px_90px_-30px_rgba(0,0,0,0.85)] ${
        full ? "" : "border border-white/10"
      }`}
      style={{
        left: cfg.view.left,
        top: cfg.view.top,
        width: cfg.view.width,
        height: cfg.view.height,
      }}
    >
      <SkylineView room={room} />
      <div
        className="absolute inset-0"
        style={{
          background:
            room === "balcony"
              ? "linear-gradient(180deg, rgba(26,42,64,0.34) 0%, rgba(255,214,168,0.12) 44%, rgba(14,12,10,0.38) 100%)"
              : "linear-gradient(160deg, rgba(20,30,44,0.3) 0%, rgba(255,214,170,0.1) 48%, rgba(10,9,8,0.42) 100%)",
        }}
      />
      {!full ? (
        <>
          {/* Frame reveal + mullions */}
          <div className="absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-black/65 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-[5%] bg-gradient-to-l from-black/45 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-[6%] bg-gradient-to-b from-black/55 to-transparent" />
          <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-black/45" />
          <div className="absolute inset-y-0 left-[26%] w-px bg-black/30" />
          <div className="absolute inset-y-0 left-[74%] w-px bg-black/30" />
          <div className="absolute inset-x-0 top-[46%] h-[3px] bg-black/35" />
          <div className="absolute bottom-0 left-0 right-0 h-[16%] bg-gradient-to-t from-[#1a1512]/85 to-transparent" />
        </>
      ) : (
        <>
          {/* Balcony glass railing */}
          <div className="absolute inset-x-0 bottom-[16%] h-[24%] border-t border-white/35 bg-gradient-to-b from-white/16 via-white/6 to-transparent backdrop-blur-[1px]" />
          <div className="absolute inset-x-0 bottom-[16%] h-[3px] bg-white/40" />
          {[12, 38, 64, 90].map((x) => (
            <div
              key={x}
              className="absolute bottom-[16%] top-[60%] w-px bg-white/20"
              style={{ left: `${x}%` }}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-t from-[#120f0c]/95 via-[#1a1512]/70 to-transparent" />
        </>
      )}
    </div>
  );
}

function FloorLamp({ left, top, scale = 1 }: { left: string; top: string; scale?: number }) {
  return (
    <div className="absolute" style={{ left, top, transform: `scale(${scale})` }}>
      <div className="absolute -left-16 -top-16 size-36 rounded-full bg-[radial-gradient(circle,rgba(255,202,132,0.5),rgba(255,202,132,0)_68%)]" />
      <div className="relative h-24 w-[3px] bg-gradient-to-b from-[#c9a26b] to-[#4a3a28]">
        <div className="absolute -left-[15px] -top-8 h-9 w-8 rounded-t-full bg-[#d9b37d] shadow-[0_0_30px_rgba(255,190,110,0.6)]" />
      </div>
    </div>
  );
}

function Pendant({ left, top, drop = 60 }: { left: string; top: string; drop?: number }) {
  return (
    <div className="absolute" style={{ left, top }}>
      <div className="mx-auto w-px bg-white/25" style={{ height: drop }} />
      <div className="relative -ml-4 size-9 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe7c0,#d7a25f_62%,#6c4a27)] shadow-[0_0_44px_rgba(255,190,115,0.7)]" />
      <div className="mt-3 h-3 w-24 -translate-x-[42px] rounded-[50%] bg-[radial-gradient(ellipse,rgba(255,205,145,0.32),transparent_70%)]" />
    </div>
  );
}

function RoomFurniture({ room }: { room: RoomId }) {
  if (room === "living") {
    return (
      <>
        <div className="absolute inset-0" style={{ background: SCENES.living.glow }} />
        {/* Rug */}
        <div className="absolute bottom-[13%] left-[5%] h-[8%] w-[52%] rounded-[50%] bg-[#4a3d31]/70 blur-[1px]" />
        {/* Sofa */}
        <div className="absolute bottom-[17%] left-[7%] h-[15%] w-[36%] min-w-[230px] rounded-t-[2.4rem] rounded-b-xl bg-[linear-gradient(180deg,#6a5d4f_0%,#4a4036_55%,#332c25_100%)] shadow-[0_30px_50px_-20px_rgba(0,0,0,0.8)]">
          <div className="absolute inset-x-[8%] top-[12%] h-[48%] rounded-t-[1.6rem] rounded-b-lg bg-[linear-gradient(180deg,#7a6c5c,#594d40)]" />
          <div className="absolute left-[6%] top-[46%] h-[38%] w-[20%] rounded-lg bg-[#8a7a67]/80" />
          <div className="absolute left-[30%] top-[42%] h-[42%] w-[19%] rounded-lg bg-[#9a5f3f]/85" />
          <div className="absolute right-[8%] top-[50%] h-[34%] w-[22%] rounded-lg bg-[#6f6252]/85" />
        </div>
        {/* Coffee table */}
        <div className="absolute bottom-[12%] left-[28%] h-[4.5%] w-[19%] min-w-[130px] rounded-full bg-[linear-gradient(180deg,#b08a60,#5d442c)] shadow-[0_18px_30px_-14px_rgba(0,0,0,0.9)]" />
        <div className="absolute bottom-[16.5%] left-[31%] h-[2.5%] w-[2.5%] rounded-sm bg-[#5a432d]" />
        <div className="absolute bottom-[16.5%] left-[40%] h-[2.5%] w-[2.5%] rounded-sm bg-[#5a432d]" />
        <FloorLamp left="44%" top="48%" />
        {/* Plant */}
        <div className="absolute bottom-[18%] right-[5%]">
          <div className="mx-auto h-16 w-9 rounded-b-xl rounded-t-md bg-[linear-gradient(180deg,#cfc4b4,#7c7164)]" />
          <div className="absolute -top-16 left-1/4 h-24 w-px rotate-[16deg] bg-[#5c7a63]" />
          <div className="absolute -top-20 left-1/2 size-14 rounded-[60%_40%_55%_45%] bg-[linear-gradient(140deg,#6e8f76,#3f5b48)]" />
          <div className="absolute -top-12 right-0 size-10 rounded-[40%_60%_45%_55%] bg-[linear-gradient(140deg,#587761,#334c3c)]" />
        </div>
      </>
    );
  }

  if (room === "dining") {
    return (
      <>
        <div className="absolute inset-0" style={{ background: SCENES.dining.glow }} />
        <Pendant left="72%" top="9%" drop={30} />
        <Pendant left="80%" top="9%" drop={16} />
        <Pendant left="87%" top="9%" drop={38} />
        {/* Table */}
        <div className="absolute bottom-[16%] left-[54%] h-[4.5%] w-[38%] min-w-[250px] rounded-full bg-[linear-gradient(180deg,#c39c6d_0%,#7e5f3e_60%,#4c3824_100%)] shadow-[0_26px_44px_-18px_rgba(0,0,0,0.85)]" />
        <div className="absolute bottom-[8%] left-[59%] h-[9%] w-[3%] rounded-sm bg-[#4f3a25]" />
        <div className="absolute bottom-[8%] left-[84%] h-[9%] w-[3%] rounded-sm bg-[#4f3a25]" />
        {/* Chairs */}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="absolute bottom-[21%] h-[11%] w-[6%] min-w-[42px] rounded-t-2xl bg-[linear-gradient(180deg,#6f6151,#3d342b)] shadow-lg"
            style={{ left: `${57 + i * 8.6}%` }}
          />
        ))}
        {/* Sideboard */}
        <div className="absolute bottom-[12%] left-[6%] h-[14%] w-[26%] rounded-md bg-[linear-gradient(180deg,#43382e,#241e18)] shadow-[0_22px_40px_-20px_rgba(0,0,0,0.8)]">
          <div className="absolute inset-x-[8%] top-[16%] h-px bg-white/10" />
          <div className="absolute inset-x-[8%] top-1/2 h-px bg-white/10" />
          <div className="absolute -top-[38%] left-[18%] h-[34%] w-[12%] rounded-t-full bg-[#c9b28f]/80" />
          <div className="absolute -top-[54%] left-[40%] h-[50%] w-[8%] rounded-full bg-[#7c8f7d]/80" />
        </div>
      </>
    );
  }

  if (room === "balcony") {
    return (
      <>
        <div className="absolute inset-0" style={{ background: SCENES.balcony.glow }} />
        {/* Planter */}
        <div className="absolute bottom-[8%] left-[5%] h-[12%] w-[16%] min-w-[110px] rounded-t-md rounded-b-lg bg-[linear-gradient(180deg,#6c6258,#3a332c)] shadow-2xl">
          <div className="absolute -top-[70%] left-[10%] size-20 rounded-[60%_40%_55%_45%] bg-[linear-gradient(140deg,#5c7b66,#2f4638)]" />
          <div className="absolute -top-[52%] left-[42%] size-16 rounded-[45%_55%_40%_60%] bg-[linear-gradient(140deg,#6a8a73,#3a5544)]" />
          <div className="absolute -top-[36%] right-[2%] size-12 rounded-[55%_45%_60%_40%] bg-[linear-gradient(140deg,#4f6d59,#2a4033)]" />
        </div>
        {/* Lounge chairs */}
        {[0, 1].map((i) => (
          <div
            key={i}
            className="absolute bottom-[11%] h-[14%] w-[15%] min-w-[110px] rounded-t-[2rem] rounded-b-lg bg-[linear-gradient(180deg,#d6c8b4,#8f8170)] shadow-[0_26px_44px_-18px_rgba(0,0,0,0.85)]"
            style={{ left: `${36 + i * 22}%` }}
          >
            <div className="absolute inset-x-[10%] bottom-[14%] h-[34%] rounded-md bg-[#efe4d2]/70" />
          </div>
        ))}
        {/* Low table */}
        <div className="absolute bottom-[11%] left-[56%] h-[4%] w-[11%] min-w-[80px] rounded-full bg-[linear-gradient(180deg,#c19a6b,#6d5237)] shadow-xl" />
        {/* Pendant string lights */}
        {[18, 30, 46, 60, 72, 84].map((x, i) => (
          <div
            key={x}
            className="absolute size-2.5 rounded-full bg-[#ffe1ad] shadow-[0_0_18px_6px_rgba(255,196,120,0.55)]"
            style={{ left: `${x}%`, top: `${20 + (i % 3) * 5}%` }}
          />
        ))}
      </>
    );
  }

  if (room === "bedroom") {
    return (
      <>
        <div className="absolute inset-0" style={{ background: SCENES.bedroom.glow }} />
        <Pendant left="16%" top="6%" drop={70} />
        <Pendant left="42%" top="6%" drop={96} />
        {/* Bed */}
        <div className="absolute bottom-[13%] left-[6%] w-[42%] min-w-[280px]">
          <div className="absolute -top-[54%] left-0 h-[58%] w-[112%] rounded-t-xl bg-[linear-gradient(90deg,#5c5045,#3d352d_60%,#2e2822)] shadow-2xl" />
          <div className="relative h-[15vh] min-h-[150px] max-h-[230px] rounded-t-2xl rounded-b-md bg-[linear-gradient(180deg,#e2d6c4_0%,#bdae99_55%,#8d7f6d_100%)] shadow-[0_34px_50px_-22px_rgba(0,0,0,0.85)]">
            <div className="absolute left-[6%] top-[8%] h-[30%] w-[34%] rounded-xl bg-[#f3ece1]/90" />
            <div className="absolute right-[8%] top-[8%] h-[30%] w-[30%] rounded-xl bg-[#efe6d8]/85" />
            <div className="absolute inset-x-0 bottom-0 h-[42%] rounded-b-md bg-[linear-gradient(180deg,#9c7e5c,#6d563b)]" />
            <div className="absolute inset-x-[8%] bottom-[38%] h-[3%] rounded-full bg-[#7d664a]/70" />
          </div>
        </div>
        {/* Nightstand */}
        <div className="absolute bottom-[13%] left-[50%] h-[9%] w-[7%] min-w-[58px] rounded-md bg-[linear-gradient(180deg,#4d4034,#2b241d)] shadow-xl">
          <div className="absolute -top-[46%] left-1/2 size-9 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe6bd,#c9955a)] shadow-[0_0_34px_rgba(255,190,110,0.65)]" />
        </div>
        {/* Bench */}
        <div className="absolute bottom-[8%] left-[18%] h-[4.5%] w-[20%] rounded-md bg-[linear-gradient(180deg,#9f8c73,#5d5142)] shadow-xl" />
      </>
    );
  }

  if (room === "bath") {
    return (
      <>
        <div className="absolute inset-0" style={{ background: SCENES.bath.glow }} />
        {/* Stone wall panelling */}
        <div
          className="absolute inset-y-0 left-0 w-[44%] opacity-45"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "72px 100%, 100% 54px",
          }}
        />
        {/* Vanity + mirror */}
        <div className="absolute left-[7%] top-[34%] h-[22%] w-[22%] min-w-[170px] rounded-[50%] border-[6px] border-[#b99a6b]/70 bg-[linear-gradient(140deg,#7e96a8,#3d4d5a)] shadow-[0_0_50px_rgba(255,215,170,0.2)]" />
        <div className="absolute bottom-[14%] left-[6%] h-[11%] w-[26%] min-w-[200px] rounded-sm bg-[linear-gradient(180deg,#d7c8b2,#8d7c68)] shadow-2xl">
          <div className="absolute -top-[14%] inset-x-[6%] h-[22%] rounded-full bg-[linear-gradient(180deg,#f1ece4,#c6bbab)]" />
          <div className="absolute left-[46%] -top-[30%] h-[34%] w-[3px] rounded-full bg-[#d4af72]" />
        </div>
        {/* Freestanding tub */}
        <div className="absolute bottom-[10%] right-[8%] h-[15%] w-[38%] min-w-[280px] rounded-[45%_45%_38%_38%/70%_70%_35%_35%] bg-[linear-gradient(180deg,#efe9df_0%,#c9bfae_52%,#8d8170_100%)] shadow-[0_36px_56px_-22px_rgba(0,0,0,0.9)]">
          <div className="absolute inset-x-[8%] top-[8%] h-[26%] rounded-full bg-[#9fb6c2]/55" />
          <div className="absolute -top-[30%] left-[10%] h-[38%] w-[3px] rounded-full bg-[#d4af72]">
            <div className="absolute right-0 top-0 h-[3px] w-6 rounded-full bg-[#d4af72]" />
          </div>
        </div>
        {/* Sconces + towel */}
        <div className="absolute left-[40%] top-[26%] size-5 rounded-full bg-[#ffe3b5] shadow-[0_0_34px_12px_rgba(255,190,110,0.5)]" />
        <div className="absolute right-[3%] top-[30%] h-[22%] w-[3%] rounded-sm bg-[#e6dccb]/70" />
      </>
    );
  }

  // foyer
  return (
    <>
      <div className="absolute inset-0" style={{ background: SCENES.foyer.glow }} />
      {/* Fluted timber wall */}
      <div
        className="absolute inset-y-0 left-0 w-[46%] opacity-55"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, rgba(0,0,0,0.34) 0px, rgba(0,0,0,0.34) 4px, rgba(255,255,255,0.05) 4px, rgba(255,255,255,0.05) 14px)",
        }}
      />
      <Pendant left="30%" top="6%" drop={80} />
      {/* Round mirror */}
      <div className="absolute left-[16%] top-[28%] size-28 rounded-full border-[5px] border-[#c3a273]/70 bg-[linear-gradient(140deg,#7c8f9e,#2b343c)] shadow-[0_0_44px_rgba(255,205,150,0.18)]" />
      {/* Console */}
      <div className="absolute bottom-[15%] left-[8%] h-[12%] w-[34%] min-w-[230px] rounded-md bg-[linear-gradient(180deg,#a17d54_0%,#5d452c_58%,#38291a_100%)] shadow-[0_30px_50px_-22px_rgba(0,0,0,0.9)]">
        <div className="absolute inset-x-[6%] top-[10%] h-px bg-white/15" />
        <div className="absolute -top-[44%] left-[10%] h-[46%] w-[10%] rounded-t-full bg-[#d9c7ad]/80" />
        <div className="absolute -top-[36%] right-[12%] h-[38%] w-[8%] rounded-full bg-[#8d7a5a]/80" />
      </div>
      {/* Lift door */}
      <div className="absolute bottom-[10%] right-[7%] h-[54%] w-[20%] min-w-[150px] rounded-t-sm border border-white/10 bg-[linear-gradient(100deg,#3b3732,#24211d)] shadow-2xl">
        <div className="absolute inset-y-0 left-1/2 w-px bg-black/60" />
        <div className="absolute left-[16%] top-[46%] h-10 w-[3px] rounded-full bg-[#d4af72]" />
        <div className="absolute right-[16%] top-[46%] h-10 w-[3px] rounded-full bg-[#d4af72]" />
        <div className="absolute -top-[12%] left-1/2 -translate-x-1/2 rounded-full bg-[#11100e] px-4 py-1.5 font-jost text-[0.6rem] tracking-[0.32em] text-[#e3c48f]">
          KD
        </div>
      </div>
      {/* Entry floor glow */}
      <div className="absolute bottom-[6%] left-[34%] h-[6%] w-[30%] rounded-[50%] bg-[radial-gradient(ellipse,rgba(255,205,145,0.22),transparent_70%)]" />
    </>
  );
}

function ToolButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string;
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" onClick={onClick} className="group flex flex-col items-center gap-1.5" aria-label={label}>
      <span className={`tool-circle ${active ? "is-on" : ""}`}>{children}</span>
      <span className="hidden font-jost text-[0.56rem] font-medium uppercase tracking-[0.18em] text-white/70 md:block">
        {label}
      </span>
    </button>
  );
}

export function InteriorTour({
  project,
  floor,
  initialRoom = "living",
  onClose,
}: {
  project: KdProject;
  floor: ShowcaseFloor;
  initialRoom?: RoomId;
  onClose: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState<RoomId>(initialRoom);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [hint, setHint] = useState(true);
  const { on: soundOn, toggle: toggleSound } = useAmbientSound();
  const { isFullscreen, toggle: toggleFullscreen } = useFullscreen(rootRef);

  const roomMeta = ROOMS[room];

  const goRoom = useCallback((next: RoomId) => {
    setRoom(next);
    setHint(false);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      goRoom(adjacentRoom(room, direction));
    },
    [goRoom, room],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (overlay) setOverlay(null);
        else onClose();
      } else if (event.key === "ArrowRight") {
        step(1);
      } else if (event.key === "ArrowLeft") {
        step(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, overlay, step]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => setHint(false), 6000);
    return () => {
      document.body.style.overflow = previous;
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} interior tour — ${roomMeta.title}`}
      className="fixed inset-0 z-[200] flex flex-col overflow-hidden bg-[#070706] text-white"
    >
      {/* Scene */}
      <div key={room} className="theme-rise absolute inset-0">
        <div className="absolute inset-0" style={{ background: SCENES[room].wall }} />
        <div className="absolute inset-x-0 top-0 h-[14%] bg-gradient-to-b from-black/55 via-black/20 to-transparent" />
        <WindowView room={room} />
        <div className="absolute inset-x-0 bottom-0 h-[34%]" style={{ background: SCENES[room].floor }} />
        <div className="absolute inset-x-0 bottom-[32%] h-px bg-white/10" />
        <RoomFurniture room={room} />
        {/* Lens vignette */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(5,5,4,0.5)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-black/70 via-black/25 to-transparent" />
      </div>

      {/* Hotspots */}
      {roomMeta.hotspots.map((spot, index) => {
        const Icon = ROOM_ICONS[spot.icon as keyof typeof ROOM_ICONS] ?? Sofa;
        return (
          <button
            key={spot.label}
            type="button"
            onClick={() => goRoom(spot.to)}
            className={`hotspot-pill absolute z-20 ${
              Number.parseFloat(spot.left) >= 50 ? "hotspot-right" : ""
            }`}
            style={{ left: spot.left, top: spot.top, animationDelay: `${180 + index * 110}ms` }}
            aria-label={`Go to ${spot.label}`}
          >
            <span className="hotspot-icon relative">
              {index === 0 && hint ? (
                <span className="absolute inset-0 animate-ping rounded-full border border-white/70" />
              ) : null}
              <Icon className="size-3.5" aria-hidden="true" />
            </span>
            <span className="hotspot-text">{spot.label}</span>
          </button>
        );
      })}

      {/* Top bar */}
      <div className="absolute inset-x-0 top-0 z-40 flex items-start justify-between gap-4 px-5 py-5 md:px-10 md:py-6">
        <div className="flex items-center gap-3 md:gap-4">
          <button
            type="button"
            onClick={onClose}
            className="tool-circle"
            aria-label="Exit interior tour"
          >
            <X className="size-4" />
          </button>
          <div className="hidden sm:block">
            <p className="font-jost text-[0.62rem] uppercase tracking-[0.26em] text-white/60">
              {project.name} · Representative interior
            </p>
            <p className="mt-1 font-jost text-sm font-medium tracking-[0.02em] text-white">
              {floor.name} <span className="mx-2 text-white/30">/</span>{" "}
              <span className="text-[#e9cfa0]">{floor.tier}</span>
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2 md:gap-4">
          <ToolButton label="About" active={overlay === "about"} onClick={() => setOverlay(overlay === "about" ? null : "about")}>
            <Info className="size-4" />
          </ToolButton>
          <ToolButton label="Gallery" active={overlay === "gallery"} onClick={() => setOverlay(overlay === "gallery" ? null : "gallery")}>
            <Images className="size-4" />
          </ToolButton>
          <a
            href={whatsappHref(projectEnquiryMessage(project.name, `${floor.name} · ${roomMeta.title}`))}
            target="_blank"
            rel="noreferrer"
            className="group hidden flex-col items-center gap-1.5 sm:flex"
          >
            <span className="tool-circle">
              <MessageCircle className="size-4" />
            </span>
            <span className="font-jost text-[0.56rem] font-medium uppercase tracking-[0.18em] text-white/70">
              Contact
            </span>
          </a>
          <ToolButton label="Floor plan" active={overlay === "plan"} onClick={() => setOverlay(overlay === "plan" ? null : "plan")}>
            <Layers className="size-4" />
          </ToolButton>
          <ToolButton label={soundOn ? "Sound on" : "Sound"} active={soundOn} onClick={toggleSound}>
            {soundOn ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
          </ToolButton>
          <ToolButton label={isFullscreen ? "Exit" : "Fullscreen"} onClick={toggleFullscreen}>
            {isFullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
          </ToolButton>
        </div>
      </div>

      {/* Hint */}
      <div
        className={`pointer-events-none absolute left-1/2 top-[34%] z-20 -translate-x-1/2 rounded-full border border-white/20 bg-black/35 px-5 py-2 font-jost text-[0.62rem] font-medium uppercase tracking-[0.28em] text-white/85 backdrop-blur transition-opacity duration-700 ${
          hint ? "opacity-100" : "opacity-0"
        }`}
      >
        Tap a room to explore
      </div>

      {/* Bottom editorial controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-5 pb-5 pt-24 md:px-10 md:pb-8">
        <div className="pointer-events-auto mx-auto flex max-w-[96rem] flex-col gap-4 md:gap-5">
          <div className="flex items-end justify-between gap-6">
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="font-jost text-[0.68rem] font-medium tracking-[0.22em] text-[#e9cfa0]">
                  {String(ROOM_ORDER.indexOf(room) + 1).padStart(2, "0")} /{" "}
                  {String(ROOM_ORDER.length).padStart(2, "0")}
                </span>
                <span className="h-px w-8 bg-white/25" />
                <span className="truncate font-jost text-[0.62rem] uppercase tracking-[0.22em] text-white/55">
                  {floor.name}
                </span>
              </div>
              <h2 className="mt-2 font-jost text-[clamp(1.9rem,4.6vw,3.9rem)] font-light leading-[0.98] tracking-[-0.04em] text-white">
                {roomMeta.title}
              </h2>
              <p className="mt-2 max-w-md font-jost text-sm leading-relaxed text-white/65 md:text-[0.95rem]">
                {roomMeta.subtitle}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                className="tool-circle !size-12"
                aria-label="Previous room"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="tool-circle !size-12"
                aria-label="Next room"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="no-scrollbar flex items-center gap-5 overflow-x-auto">
              {ROOM_TABS.map((tab) => {
                const activeTab = ROOMS[room].tab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => goRoom(tab.rooms[0])}
                    className={`shrink-0 border-b-2 pb-1.5 font-jost text-[0.7rem] font-medium uppercase tracking-[0.22em] transition-colors ${
                      activeTab
                        ? "border-[#e9cfa0] text-white"
                        : "border-transparent text-white/45 hover:text-white/80"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
              <span className="hidden h-4 w-px bg-white/15 md:block" />
              <div className="hidden items-center gap-2 md:flex">
                {roomMeta.tab === "living"
                  ? (["living", "dining", "balcony"] as RoomId[]).map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => goRoom(id)}
                        className={`shrink-0 rounded-full px-3 py-1.5 font-jost text-xs transition-colors ${
                          room === id ? "bg-white text-ink" : "text-white/60 hover:text-white"
                        }`}
                      >
                        {ROOMS[id].title}
                      </button>
                    ))
                  : (["bedroom", "bath", "foyer"] as RoomId[]).map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => goRoom(id)}
                        className={`shrink-0 rounded-full px-3 py-1.5 font-jost text-xs transition-colors ${
                          room === id ? "bg-white text-ink" : "text-white/60 hover:text-white"
                        }`}
                      >
                        {ROOMS[id].title}
                      </button>
                    ))}
              </div>
            </div>
            <Link
              href={`/projects/${project.slug}#enquire`}
              onClick={onClose}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-2.5 font-jost text-xs font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
            >
              Request the real residence <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* About overlay */}
      {overlay === "about" ? (
        <aside className="glass-night theme-rise absolute right-4 top-24 z-50 w-[min(23rem,calc(100vw-2rem))] rounded-2xl p-6 md:right-10 md:top-28">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-jost text-[0.6rem] uppercase tracking-[0.24em] text-white/50">
                About this residence
              </p>
              <h3 className="mt-2 font-jost text-2xl font-light leading-tight text-white">
                {project.name}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setOverlay(null)}
              className="grid size-8 shrink-0 place-items-center rounded-full border border-white/20 text-white/80 hover:bg-white hover:text-ink"
              aria-label="Close about panel"
            >
              <X className="size-3.5" />
            </button>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/12 pt-4 text-sm">
            <div>
              <dt className="font-jost text-[0.58rem] uppercase tracking-[0.18em] text-white/45">Published rate</dt>
              <dd className="mt-1 font-jost text-white">{project.publishedPrice}</dd>
            </div>
            <div>
              <dt className="font-jost text-[0.58rem] uppercase tracking-[0.18em] text-white/45">Sizes</dt>
              <dd className="mt-1 font-jost text-white">{project.publishedArea}</dd>
            </div>
            <div>
              <dt className="font-jost text-[0.58rem] uppercase tracking-[0.18em] text-white/45">Configuration</dt>
              <dd className="mt-1 font-jost text-white">{project.publishedConfig}</dd>
            </div>
            <div>
              <dt className="font-jost text-[0.58rem] uppercase tracking-[0.18em] text-white/45">Possession</dt>
              <dd className="mt-1 font-jost text-white">{project.publishedPossession}</dd>
            </div>
          </dl>
          <p className="mt-5 border-t border-white/12 pt-4 font-jost text-xs leading-relaxed text-white/55">
            The interior, furnishing and plan on this tour are a representative concept drawn for the
            demo. They are not {project.name}&apos;s sanctioned plans, unit positions or live
            availability. Ask KD Sure for the developer&apos;s actual plans.
          </p>
        </aside>
      ) : null}

      {/* Gallery overlay */}
      {overlay === "gallery" ? (
        <div className="absolute inset-0 z-50 flex flex-col bg-[#080807]/94 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4 px-5 py-5 md:px-10">
            <div>
              <p className="font-jost text-[0.62rem] uppercase tracking-[0.26em] text-white/50">
                {project.name} · Developer visuals
              </p>
              <h3 className="mt-1 font-jost text-2xl font-light text-white md:text-3xl">Gallery</h3>
            </div>
            <button
              type="button"
              onClick={() => setOverlay(null)}
              className="tool-circle"
              aria-label="Close gallery"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-10 md:px-10">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {project.images.map((image, index) => (
                <div
                  key={image}
                  className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-white/5"
                >
                  <Image
                    src={image}
                    alt={`${project.name} developer visual ${index + 1}`}
                    fill
                    sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                  />
                </div>
              ))}
            </div>
            <p className="mt-5 font-jost text-xs text-white/45">
              Images belong to the respective developer and are reproduced from KD Sure&apos;s public
              project listing.
            </p>
          </div>
        </div>
      ) : null}

      {/* Floor plan overlay */}
      {overlay === "plan" ? (
        <div className="absolute inset-0 z-50 flex flex-col bg-[#080807]/94 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4 px-5 py-5 md:px-10">
            <div>
              <p className="font-jost text-[0.62rem] uppercase tracking-[0.26em] text-white/50">
                {floor.name} · {floor.tier}
              </p>
              <h3 className="mt-1 font-jost text-2xl font-light text-white md:text-3xl">
                Representative floor plan
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setOverlay(null)}
              className="tool-circle"
              aria-label="Close floor plan"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="no-scrollbar flex-1 overflow-y-auto px-5 pb-10 md:px-10">
            <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/12 bg-[#f4f1ea] p-3 shadow-2xl md:p-5">
              <FloorPlanSvg project={project} floor={floor} className="h-auto w-full" />
            </div>
            <p className="mx-auto mt-4 max-w-3xl text-center font-jost text-xs leading-relaxed text-white/50">
              Indicative concept plan drawn for this demonstration — not {project.name}&apos;s
              sanctioned floor plan. Ask KD Sure for the actual layout, carpet area and availability.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
