import type { KdProject } from "@/data/projects";
import { formatInrShort, indicativeTicket } from "@/data/projects";

export type FinderPath = "home" | "invest" | "plot";
export type BudgetChoice = "Under ₹1 Cr" | "₹1–2 Cr" | "₹2–3 Cr" | "₹3 Cr+" | "Flexible";
export type ConfigChoice = "Any" | "2 BHK" | "3 BHK" | "4 BHK" | "5 BHK";
export type TimelineChoice = "Ready / by 2026" | "By 2027" | "By 2029" | "Flexible";
export type PlotPurpose = "Self-use plot" | "Investment land" | "Farm land" | "Commercial plot" | "Not sure yet";

export type FinderAnswers = {
  path: FinderPath;
  budget: BudgetChoice;
  config: ConfigChoice;
  sector: string;
  timeline: TimelineChoice;
  plotPurpose: PlotPurpose;
  plotSize: "Under 200 sq yd" | "200–500 sq yd" | "500–1,000 sq yd" | "1,000+ sq yd" | "Not sure";
  plotLocation: "Noida / Greater Noida" | "Yamuna Expressway" | "Ghaziabad" | "Flexible";
};

export const DEFAULT_ANSWERS: FinderAnswers = {
  path: "home",
  budget: "₹1–2 Cr",
  config: "3 BHK",
  sector: "All sectors",
  timeline: "Flexible",
  plotPurpose: "Self-use plot",
  plotSize: "200–500 sq yd",
  plotLocation: "Flexible",
};

export const BUDGET_CHOICES: BudgetChoice[] = [
  "Under ₹1 Cr",
  "₹1–2 Cr",
  "₹2–3 Cr",
  "₹3 Cr+",
  "Flexible",
];

export const CONFIG_CHOICES: ConfigChoice[] = ["Any", "2 BHK", "3 BHK", "4 BHK", "5 BHK"];

export const TIMELINE_CHOICES: TimelineChoice[] = [
  "Ready / by 2026",
  "By 2027",
  "By 2029",
  "Flexible",
];

export const PLOT_PURPOSES: PlotPurpose[] = [
  "Self-use plot",
  "Investment land",
  "Farm land",
  "Commercial plot",
  "Not sure yet",
];

export const PLOT_SIZES: FinderAnswers["plotSize"][] = [
  "Under 200 sq yd",
  "200–500 sq yd",
  "500–1,000 sq yd",
  "1,000+ sq yd",
  "Not sure",
];

export const PLOT_LOCATIONS: FinderAnswers["plotLocation"][] = [
  "Noida / Greater Noida",
  "Yamuna Expressway",
  "Ghaziabad",
  "Flexible",
];

const CR = 1_00_00_000;

function budgetBand(choice: BudgetChoice): [number, number] {
  switch (choice) {
    case "Under ₹1 Cr":
      return [0, CR];
    case "₹1–2 Cr":
      return [CR, 2 * CR];
    case "₹2–3 Cr":
      return [2 * CR, 3 * CR];
    case "₹3 Cr+":
      return [3 * CR, Number.POSITIVE_INFINITY];
    default:
      return [0, Number.POSITIVE_INFINITY];
  }
}

export function possessionYear(project: KdProject): number | null {
  const match = project.publishedPossession.match(/(19|20)\d{2}/);
  return match ? Number(match[0]) : null;
}

function withinTimeline(project: KdProject, timeline: TimelineChoice): boolean {
  if (timeline === "Flexible") return true;
  if (project.isReadyListed) return true;
  const year = possessionYear(project);
  if (year === null) return false;
  if (timeline === "Ready / by 2026") return year <= 2026;
  if (timeline === "By 2027") return year <= 2027;
  return year <= 2029;
}

function withinBudget(project: KdProject, budget: BudgetChoice): boolean {
  const ticket = indicativeTicket(project);
  if (!ticket) return budget === "Flexible";
  if (budget === "Flexible") return true;
  const [low, high] = budgetBand(budget);
  return ticket.min <= high && ticket.max >= low;
}

function withinConfig(project: KdProject, config: ConfigChoice): boolean {
  return config === "Any" || project.configs.includes(config);
}

function withinSector(project: KdProject, sector: string): boolean {
  return sector === "All sectors" || project.sector === sector;
}

export type Match = {
  project: KdProject;
  score: number;
  reasons: string[];
  relaxed: string[];
};

export type MatchResult = {
  matches: Match[];
  relaxed: boolean;
  totalCount: number;
};

export function matchProjects(projects: KdProject[], answers: FinderAnswers): MatchResult {
  if (answers.path === "plot") return { matches: [], relaxed: false, totalCount: 0 };

  const exact = projects.filter(
    (p) =>
      withinConfig(p, answers.config) &&
      withinSector(p, answers.sector) &&
      withinTimeline(p, answers.timeline) &&
      withinBudget(p, answers.budget),
  );

  let pool = exact;
  let relaxSector = false;
  let relaxTimeline = false;

  if (pool.length === 0) {
    pool = projects.filter(
      (p) =>
        withinConfig(p, answers.config) &&
        withinTimeline(p, answers.timeline) &&
        withinBudget(p, answers.budget),
    );
    relaxSector = pool.length > 0;
  }
  if (pool.length === 0) {
    pool = projects.filter((p) => withinConfig(p, answers.config) && withinBudget(p, answers.budget));
    relaxSector = answers.sector !== "All sectors";
    relaxTimeline = answers.timeline !== "Flexible";
  }
  if (pool.length === 0) {
    pool = projects.filter((p) => withinBudget(p, answers.budget));
    relaxSector = answers.sector !== "All sectors";
    relaxTimeline = answers.timeline !== "Flexible";
  }

  const [low, high] = budgetBand(answers.budget);
  const matches: Match[] = pool
    .map((project) => {
      const ticket = indicativeTicket(project);
      let score = 0;
      const relaxed: string[] = [];
      const reasons: string[] = [];

      if (withinSector(project, answers.sector)) {
        score += 30;
        reasons.push(`In ${project.sector}`);
      } else {
        relaxed.push("sector");
      }

      if (withinConfig(project, answers.config)) {
        score += 20;
      } else {
        relaxed.push("configuration");
      }
      reasons.push(`${project.publishedConfig} published`);

      if (ticket) {
        const fullyInside = answers.budget !== "Flexible" && ticket.min >= low && ticket.max <= high;
        score += fullyInside ? 25 : 15;
        reasons.push(`Indicative ticket ${formatInrShort(ticket.min)}–${formatInrShort(ticket.max)}`);
        if (answers.budget !== "Flexible" && !fullyInside) relaxed.push("budget");
      }

      if (answers.timeline !== "Flexible" && withinTimeline(project, answers.timeline)) {
        score += 15;
      } else if (answers.timeline !== "Flexible") {
        relaxed.push("timeline");
      }
      reasons.push(
        project.isReadyListed ? "Listed as ready to move" : `Possession listed: ${project.publishedPossession}`,
      );
      if (project.featuredOrder < 99) score += 3;

      return { project, score, reasons: reasons.slice(0, 4), relaxed: Array.from(new Set(relaxed)) };
    })
    .sort((a, b) => b.score - a.score || a.project.featuredOrder - b.project.featuredOrder)
    .slice(0, 6);

  return {
    matches,
    relaxed: relaxSector || relaxTimeline || matches.some((m) => m.relaxed.length > 0),
    totalCount: exact.length,
  };
}

export function briefSummary(answers: FinderAnswers): string {
  if (answers.path === "plot") {
    return `Plot brief: ${answers.plotPurpose}, ${answers.plotSize}, ${answers.plotLocation}, budget ${answers.budget}, timeline ${answers.timeline}`;
  }
  return `${answers.path === "home" ? "Home to live in" : "Home as an investment"}: ${answers.config}, budget ${answers.budget}, ${answers.sector}, timeline ${answers.timeline}`;
}