export type RoomId = "living" | "dining" | "balcony" | "bedroom" | "bath" | "foyer";
export type RoomTab = "living" | "private";

export type RoomHotspot = {
  label: string;
  icon: string;
  to: RoomId;
  left: string;
  top: string;
};

export type RoomMeta = {
  id: RoomId;
  title: string;
  subtitle: string;
  tab: RoomTab;
  hotspots: RoomHotspot[];
};

export const ROOM_ORDER: RoomId[] = ["living", "dining", "balcony", "bedroom", "bath", "foyer"];

export const ROOM_TABS: Array<{ id: RoomTab; label: string; rooms: RoomId[] }> = [
  { id: "living", label: "Living", rooms: ["living", "dining", "balcony"] },
  { id: "private", label: "Private", rooms: ["bedroom", "bath", "foyer"] },
];

export const ROOMS: Record<RoomId, RoomMeta> = {
  living: {
    id: "living",
    title: "Living Room",
    subtitle: "Open-plan lounge with sunset terrace views and a wall of glass.",
    tab: "living",
    hotspots: [
      { label: "Balcony", icon: "trees", to: "balcony", left: "21%", top: "48%" },
      { label: "Dining & Kitchen", icon: "utensils", to: "dining", left: "72%", top: "43%" },
    ],
  },
  dining: {
    id: "dining",
    title: "Dining & Kitchen",
    subtitle: "A long table for eight, a stone island and evening light from the terrace.",
    tab: "living",
    hotspots: [
      { label: "Living Room", icon: "sofa", to: "living", left: "21%", top: "50%" },
      { label: "Terrace", icon: "trees", to: "balcony", left: "75%", top: "40%" },
    ],
  },
  balcony: {
    id: "balcony",
    title: "Balcony & Terrace",
    subtitle: "A deep private terrace with an outdoor lounge, plunge pool and open skyline.",
    tab: "living",
    hotspots: [
      { label: "Living Room", icon: "sofa", to: "living", left: "20%", top: "50%" },
      { label: "Master Bedroom", icon: "bed", to: "bedroom", left: "75%", top: "46%" },
    ],
  },
  bedroom: {
    id: "bedroom",
    title: "Master Bedroom",
    subtitle: "A quiet corner with a soft-lit headboard, reading chair and skyline.",
    tab: "private",
    hotspots: [
      { label: "Terrace", icon: "trees", to: "balcony", left: "22%", top: "46%" },
      { label: "Bath", icon: "bath", to: "bath", left: "75%", top: "50%" },
    ],
  },
  bath: {
    id: "bath",
    title: "Bath",
    subtitle: "Travertine-clad bathroom with a freestanding tub beside the window.",
    tab: "private",
    hotspots: [
      { label: "Master Bedroom", icon: "bed", to: "bedroom", left: "22%", top: "50%" },
      { label: "Foyer & Lift", icon: "door", to: "foyer", left: "76%", top: "50%" },
    ],
  },
  foyer: {
    id: "foyer",
    title: "Foyer & Lift",
    subtitle: "Private arrival with fluted timber, a stone console and direct lift access.",
    tab: "private",
    hotspots: [
      { label: "Living Room", icon: "sofa", to: "living", left: "21%", top: "48%" },
      { label: "Dining & Kitchen", icon: "utensils", to: "dining", left: "75%", top: "48%" },
    ],
  },
};

export function adjacentRoom(room: RoomId, direction: 1 | -1): RoomId {
  const index = ROOM_ORDER.indexOf(room);
  return ROOM_ORDER[(index + direction + ROOM_ORDER.length) % ROOM_ORDER.length];
}