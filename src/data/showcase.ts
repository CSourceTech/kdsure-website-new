import { formatInrShort, indicativeTicket, projects, type KdProject } from "@/data/projects";

/** Projects that appear as towers in the home skyline and in the editorial collection. */
export function getDistrictProjects(): KdProject[] {
  const wanted = [
    "irish-platinum",
    "ace-hanei",
    "crc-joyous",
    "crc-maesta",
    "eldeco-la-vida-bela",
    "brook-and-rivulet",
    "spring-elmas",
    "vvip",
    "civitech-strings",
  ];
  const found = wanted
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is KdProject => Boolean(project));
  return found.length >= 6 ? found : projects.slice(0, 8);
}

export function getSpotlightProjects(): KdProject[] {
  return [...projects]
    .filter((project) => project.featuredOrder < 99)
    .sort((a, b) => a.featuredOrder - b.featuredOrder)
    .slice(0, 6);
}

export function getNewAddresses(): KdProject[] {
  return projects
    .filter((project) => !project.isReadyListed && project.publishedPossession !== "N/A")
    .sort((a, b) => {
      const ay = a.publishedPossession.match(/(19|20)\d{2}/)?.[0] ?? "9999";
      const by = b.publishedPossession.match(/(19|20)\d{2}/)?.[0] ?? "9999";
      return Number(by) - Number(ay);
    })
    .slice(0, 3);
}

export type ShowcaseFloor = {
  index: number;
  number: number;
  ordinal: string;
  name: string;
  tier: string;
  config: string;
  primaryConfig: string;
};

function ordinal(n: number) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}TH`;
  if (n % 10 === 1) return `${n}ST`;
  if (n % 10 === 2) return `${n}ND`;
  if (n % 10 === 3) return `${n}RD`;
  return `${n}TH`;
}

/** A 10-level representative cutaway: 1–8 Residences, 9 Sky residences, 10 Penthouse. */
export function getShowcaseFloors(project: KdProject): ShowcaseFloor[] {
  return Array.from({ length: 10 }, (_, index) => {
    const number = index + 1;
    const tier = number === 10 ? "Penthouse" : number === 9 ? "Sky residences" : "Residences";
    return {
      index,
      number,
      ordinal: ordinal(number),
      name: `${number}${number === 1 ? "st" : number === 2 ? "nd" : number === 3 ? "rd" : "th"} Floor`,
      tier,
      config: project.publishedConfig,
      primaryConfig: project.configs[0] ?? "Residence",
    };
  });
}

export function projectTicketText(project: KdProject) {
  const ticket = indicativeTicket(project);
  return ticket ? `${formatInrShort(ticket.min)} – ${formatInrShort(ticket.max)}` : "On request";
}

export function projectLowerName(project: KdProject) {
  return project.name.toLowerCase().replace(/\s+/g, " ");
}

export function projectCopy(project: KdProject) {
  const details = project.details.filter(Boolean);
  return {
    lead: `High-rise ${project.publishedConfig} residences in ${project.sector}, shaped around address, light and the long view.`,
    short: `Published sizes of ${project.publishedArea} at ${project.publishedPrice}, with possession listed as ${project.publishedPossession}.`,
    body: details[0] ?? `${project.name} is part of KD Sure's published residence collection in ${project.sector}.`,
    highlights: details.slice(0, 4),
  };
}