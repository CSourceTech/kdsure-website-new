import type { KdProject } from "@/data/projects";
import type { ShowcaseFloor } from "@/data/showcase";

const WALL = "#25241f";
const WOOD = "#e4d3bd";
const WOOD_DEEP = "#d8c3a7";
const STONE = "#ece8e0";
const TILE = "#e9e6df";

function Label({ x, y, text, sub }: { x: number; y: number; text: string; sub?: string }) {
  return (
    <g>
      <text
        x={x}
        y={y}
        textAnchor="middle"
        fontFamily="var(--font-jost), sans-serif"
        fontSize="17"
        fontWeight="400"
        fill="#38352f"
      >
        {text}
      </text>
      {sub ? (
        <text
          x={x}
          y={y + 21}
          textAnchor="middle"
          fontFamily="var(--font-jost), sans-serif"
          fontSize="12"
          letterSpacing="0.06em"
          fill="#7b766d"
        >
          {sub}
        </text>
      ) : null}
    </g>
  );
}

/** Representative plan drawn for the concept residence; clearly labelled indicative, never a sanctioned plan. */
export function FloorPlanSvg({
  project,
  floor,
  className = "",
}: {
  project: KdProject;
  floor: ShowcaseFloor;
  className?: string;
}) {
  const bedrooms = project.configs.includes("4 BHK") ? 4 : project.configs.includes("2 BHK") && !project.configs.includes("3 BHK") ? 2 : 3;
  const thirdRoomLabel = bedrooms >= 4 ? "Bedroom 4 / Study" : bedrooms === 3 ? "Bedroom 3" : "Dining";
  const areaNote = floor.tier === "Penthouse" ? "Penthouse concept · full-floor plan" : `${floor.tier} · representative plan`;

  return (
    <svg
      viewBox="0 0 920 590"
      className={className}
      role="img"
      aria-label={`Representative ${bedrooms} bedroom floor plan for ${project.name}, ${floor.name}`}
    >
      <defs>
        <pattern id="woodplanks" width="26" height="8" patternUnits="userSpaceOnUse">
          <rect width="26" height="8" fill="none" />
          <path d="M0 8 H26" stroke="#8e765f" strokeOpacity="0.16" strokeWidth="1" />
        </pattern>
        <pattern id="tiles" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="none" />
          <path d="M0 22 H22 M22 0 V22" stroke="#b8b2a8" strokeOpacity="0.35" strokeWidth="1" />
        </pattern>
      </defs>

      {/* Floor plate / balcony */}
      <rect x="46" y="424" width="828" height="120" fill="#efebe4" />
      <rect x="46" y="424" width="828" height="120" fill="url(#tiles)" opacity="0.55" />
      <path d="M60 460 H860" stroke={WALL} strokeWidth="5" />
      <path d="M88 512 H832" stroke="#77736b" strokeWidth="3" strokeDasharray="2 18" strokeLinecap="round" />
      <Label x={650} y={492} text="Terrace / Balcony" sub="Shown indicatively" />

      {/* Rooms */}
      <rect x="46" y="40" width="430" height="264" fill={WOOD} />
      <rect x="46" y="40" width="430" height="264" fill="url(#woodplanks)" />
      <rect x="476" y="40" width="398" height="190" fill="#e8d8c3" />
      <rect x="476" y="40" width="398" height="190" fill="url(#woodplanks)" />
      <rect x="476" y="230" width="220" height="194" fill="#e6d5bf" />
      <rect x="476" y="230" width="220" height="194" fill="url(#woodplanks)" />
      <rect x="696" y="230" width="178" height="194" fill={TILE} />
      <rect x="696" y="230" width="178" height="194" fill="url(#tiles)" />
      <rect x="46" y="304" width="208" height="120" fill={WOOD_DEEP} />
      <rect x="46" y="304" width="208" height="120" fill="url(#woodplanks)" />
      <rect x="254" y="304" width="222" height="120" fill={STONE} />
      <rect x="254" y="304" width="222" height="120" fill="url(#tiles)" opacity="0.8" />

      {/* Walls */}
      <path
        d="M46 40 H874 V424 H46 Z M476 40 V424 M696 230 V424 M476 230 H874 M254 304 H696 M46 304 H254"
        fill="none"
        stroke={WALL}
        strokeWidth="7"
        strokeLinejoin="round"
      />
      {/* Door openings (breaks drawn over walls) */}
      {[
        "M432 304 H466",
        "M492 268 H530",
        "M696 330 H724",
        "M640 344 H676",
        "M330 380 H378",
        "M660 424 H720",
        "M110 424 H190",
      ].map((d) => (
        <path key={d} d={d} stroke="#f5f1e9" strokeWidth="9" />
      ))}
      {/* Door swing arcs */}
      <path d="M432 304 A42 42 0 0 1 466 346" fill="none" stroke="#8e877c" strokeWidth="1.5" />
      <path d="M640 344 A36 36 0 0 1 676 380" fill="none" stroke="#8e877c" strokeWidth="1.5" />
      <path d="M696 330 A28 28 0 0 1 724 358" fill="none" stroke="#8e877c" strokeWidth="1.5" />

      {/* Living room furniture */}
      <g stroke="#6f675c" strokeWidth="2" fill="#f8f4ec">
        <rect x="84" y="172" width="150" height="42" rx="6" />
        <rect x="76" y="176" width="18" height="64" rx="5" />
        <rect x="84" y="214" width="150" height="26" rx="4" />
        <rect x="270" y="188" width="92" height="52" rx="5" fill="#efe7db" />
        <rect x="384" y="120" width="54" height="96" rx="10" fill="#f4efe6" />
        <circle cx="322" cy="112" r="34" fill="#f3eee5" />
      </g>
      <rect x="276" y="104" width="150" height="176" fill="#c7b39d" opacity="0.25" />
      <Label x={304} y={268} text="Living & dining" sub={floor.tier === "Penthouse" ? "Grand salon" : "Open-plan lounge"} />

      {/* Dining table */}
      <g stroke="#6f675c" strokeWidth="2" fill="#f7f2e9">
        <circle cx="322" cy="112" r="34" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const cx = 322 + Math.cos(rad) * 46;
          const cy = 112 + Math.sin(rad) * 46;
          return <circle key={angle} cx={cx} cy={cy} r="9" fill="#efe7da" />;
        })}
      </g>

      {/* Master bedroom */}
      <g stroke="#6f675c" strokeWidth="2" fill="#f7f3ec">
        <rect x="574" y="82" width="150" height="104" rx="6" />
        <rect x="590" y="88" width="48" height="28" rx="5" fill="#fffaf2" />
        <rect x="660" y="88" width="48" height="28" rx="5" fill="#fffaf2" />
        <rect x="586" y="130" width="126" height="46" rx="4" fill="#f1ebe1" />
        <rect x="558" y="74" width="16" height="42" rx="3" fill="#d8c3a7" />
        <rect x="722" y="74" width="16" height="42" rx="3" fill="#d8c3a7" />
      </g>
      <Label x={650} y={204} text={bedrooms >= 4 ? "Master bedroom" : "Bedroom"} sub="Garden-facing · indicative" />

      {/* Bedroom 2 */}
      <g stroke="#6f675c" strokeWidth="1.6" fill="#f7f3ec">
        <rect x="586" y="270" width="94" height="72" rx="5" />
        <rect x="596" y="276" width="32" height="18" rx="4" fill="#fffaf2" />
        <rect x="642" y="276" width="32" height="18" rx="4" fill="#fffaf2" />
        <rect x="488" y="300" width="34" height="58" rx="3" fill="#d8c3a7" />
      </g>
      <Label x={584} y={386} text="Bedroom 2" sub="Indicative" />

      {/* Third room / study */}
      <g stroke="#6f675c" strokeWidth="1.6" fill="#f7f3ec">
        <rect x="78" y="330" width="76" height="60" rx="4" />
        <rect x="84" y="336" width="16" height="22" rx="3" fill="#fffaf2" />
        <rect x="140" y="348" width="34" height="24" rx="3" fill="#f0e9de" />
      </g>
      <Label x={150} y={396} text={thirdRoomLabel} sub="Flexible room" />

      {/* Kitchen */}
      <g stroke="#6f675c" strokeWidth="1.6" fill="#f7f3ec">
        <rect x="262" y="362" width="200" height="30" rx="2" />
        <rect x="384" y="312" width="76" height="42" rx="2" />
        <circle cx="326" cy="377" r="12" fill="none" />
        <circle cx="360" cy="377" r="9" fill="none" />
        <rect x="270" y="366" width="30" height="22" fill="#d7d1c7" />
      </g>
      <Label x={330} y={346} text="Kitchen" sub={bedrooms >= 3 ? "Chef's kitchen · indicative" : "Dining & kitchen"} />

      {/* Bath */}
      <g stroke="#6f675c" strokeWidth="1.6" fill="#fbf9f5">
        <rect x="708" y="246" width="84" height="46" rx="20" />
        <rect x="806" y="250" width="44" height="36" rx="5" />
        <circle cx="826" cy="268" r="9" fill="#fff" />
        <rect x="716" y="316" width="44" height="78" rx="3" fill="#f0ece5" />
        <rect x="776" y="316" width="40" height="78" rx="3" fill="#f0ece5" />
      </g>
      <Label x={784} y={348} text="Bath" sub="Stone-finished" />

      {/* Entry / foyer */}
      <path d="M598 462 V502 H696 V424" fill="none" stroke="#d7cec0" strokeWidth="1" />
      <g fill="#f5f1e9" stroke="#6f675c" strokeWidth="1.6">
        <rect x="628" y="446" width="72" height="32" rx="3" />
        <rect x="692" y="388" width="26" height="46" rx="2" />
        <circle cx="676" cy="462" r="8" />
      </g>
      <Label x={744} y={386} text="Entry" sub="Private lift lobby" />

      {/* Grid / scale / compass */}
      <g stroke="#5d584f" opacity="0.75">
        <path d="M64 566 H160" strokeWidth="5" />
        <path d="M64 566 H76 M88 566 H100 M112 566 H124" stroke="#f5f1e9" strokeWidth="2" />
      </g>
      <text x="64" y="583" fontFamily="var(--font-jost), sans-serif" fontSize="11" fill="#77736c">
        0
      </text>
      <text x="160" y="583" textAnchor="end" fontFamily="var(--font-jost), sans-serif" fontSize="11" fill="#77736c">
        15 ft
      </text>
      <g transform="translate(846 560)" stroke="#4c483f" strokeWidth="1.5" fill="none">
        <circle r="18" />
        <path d="M0 -22 V-10 M0 10 V22 M-22 0 H-10 M10 0 H22" />
        <path d="M0 -10 L5 3 L0 10 L-5 3 Z" fill="#4c483f" stroke="none" />
      </g>
      <text x="846" y="588" textAnchor="middle" fontFamily="var(--font-jost), sans-serif" fontSize="10" letterSpacing="0.14em" fill="#77736c">
        N
      </text>
      <text x="64" y="26" fontFamily="var(--font-jost), sans-serif" fontSize="12" letterSpacing="0.16em" fill="#77736c">
        {areaNote.toUpperCase()} · INDICATIVE ONLY
      </text>
    </svg>
  );
}