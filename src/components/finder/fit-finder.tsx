"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Home,
  Map,
  MessageCircle,
  RotateCcw,
  TrendingUp,
} from "lucide-react";
import { projects as projectsAll, sectors } from "@/data/projects";
import {
  BUDGET_CHOICES,
  CONFIG_CHOICES,
  DEFAULT_ANSWERS,
  PLOT_LOCATIONS,
  PLOT_PURPOSES,
  PLOT_SIZES,
  TIMELINE_CHOICES,
  briefSummary,
  matchProjects,
  type BudgetChoice,
  type ConfigChoice,
  type FinderAnswers,
  type FinderPath,
  type Match,
  type TimelineChoice,
} from "@/lib/finder";
import { whatsappHref } from "@/lib/contact";

const PATH_OPTIONS: Array<{
  id: FinderPath;
  title: string;
  note: string;
  icon: typeof Home;
}> = [
  {
    id: "home",
    title: "A home to live in",
    note: "Match on budget, BHK, sector and possession window.",
    icon: Home,
  },
  {
    id: "invest",
    title: "A home as an investment",
    note: "The same match, with the ROI studio one click away.",
    icon: TrendingUp,
  },
  {
    id: "plot",
    title: "A plot or land parcel",
    note: "Share a plot brief. Live plot listings are not published yet.",
    icon: Map,
  },
];

const STEP_LABELS = ["You", "Budget", "Requirement", "Location", "Timeline", "Matches"];

function OptionGrid<T extends string>({
  options,
  value,
  onChange,
  columns = "sm:grid-cols-2",
  format,
}: {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  columns?: string;
  format?: (value: T) => { label: string; note?: string };
}) {
  return (
    <div className={`grid gap-3 ${columns}`}>
      {options.map((option) => {
        const active = value === option;
        const formatted = format ? format(option) : { label: option };
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={active}
            className={`group flex items-start gap-3 border p-4 text-left transition-all ${
              active
                ? "border-azure bg-skysoft/70 shadow-[0_16px_36px_-24px_rgba(10,155,234,0.7)]"
                : "border-line bg-white hover:-translate-y-0.5 hover:border-azure/60"
            }`}
          >
            <span
              className={`mt-0.5 grid size-5 shrink-0 place-items-center border ${
                active ? "border-azure bg-azure text-white" : "border-ink/25 bg-white text-transparent"
              }`}
            >
              <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-[0.98rem] font-bold text-ink">{formatted.label}</span>
              {formatted.note ? (
                <span className="mt-1 block text-[0.8rem] leading-relaxed text-muted">{formatted.note}</span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

const BUDGET_NOTES: Record<BudgetChoice, string> = {
  "Under ₹1 Cr": "Indicative ticket range touches up to ₹1 Cr",
  "₹1–2 Cr": "Indicative ticket range overlaps ₹1–2 Cr",
  "₹2–3 Cr": "Indicative ticket range overlaps ₹2–3 Cr",
  "₹3 Cr+": "Indicative ticket range reaches above ₹3 Cr",
  Flexible: "Show every budget band",
};

const CONFIG_NOTES: Record<ConfigChoice, string> = {
  Any: "No BHK preference",
  "2 BHK": "Compact homes",
  "3 BHK": "The most common configuration on the list",
  "4 BHK": "Larger family homes",
  "5 BHK": "The largest homes published",
};

const TIMELINE_NOTES: Record<TimelineChoice, string> = {
  "Ready / by 2026": "Listed ready to move, or possession date by 2026",
  "By 2027": "Possession date up to 2027",
  "By 2029": "Possession date up to 2029",
  Flexible: "Show every possession window",
};

function MatchResultCard({ match }: { match: Match }) {
  const { project, reasons, relaxed } = match;
  return (
    <article className="flex h-full flex-col border border-line bg-white">
      <div className="relative aspect-[16/10] overflow-hidden bg-skysoft">
        <Image
          src={project.images[0]}
          alt={`${project.name} visual`}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-4 top-4 bg-white/90 px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ink backdrop-blur">
          {project.sector}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold leading-tight text-ink">{project.name}</h3>
            <p className="mt-1 text-xs text-muted">{project.publishedConfig} · {project.publishedArea}</p>
          </div>
          <span className="shrink-0 bg-skysoft px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-azure-deep">
            {project.publishedPrice}
          </span>
        </div>
        <ul className="mt-4 space-y-2 border-t border-line pt-4">
          {reasons.map((reason) => (
            <li key={reason} className="flex items-start gap-2 text-[0.82rem] leading-snug text-ink/80">
              <Check className="mt-0.5 size-3.5 shrink-0 text-azure-deep" aria-hidden="true" />
              {reason}
            </li>
          ))}
        </ul>
        {relaxed.length > 0 ? (
          <p className="mt-3 text-[0.72rem] leading-relaxed text-amber-700">
            Close match: {relaxed.join(", ")} differs from your preference.
          </p>
        ) : null}
        <div className="mt-auto flex gap-2 pt-5">
          <Link href={`/projects/${project.slug}`} className="btn btn-primary flex-1 !min-h-[2.6rem] !px-3 !text-xs">
            View project <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref(
              `Hi KD Sure, I used the Fit Finder and shortlisted ${project.name} in ${project.sector}. Please share available units, prices and floor plans.`,
            )}
            target="_blank"
            rel="noreferrer"
            className="grid size-11 shrink-0 place-items-center border border-line text-ink transition-colors hover:border-azure hover:text-azure-deep"
            aria-label={`Ask about ${project.name} on WhatsApp`}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function FitFinder({ initialPath = "home" }: { initialPath?: FinderPath }) {
  const [answers, setAnswers] = useState<FinderAnswers>({ ...DEFAULT_ANSWERS, path: initialPath });
  const [step, setStep] = useState(0);

  const result = useMemo(() => matchProjects(projectsAll, answers), [answers]);
  const isPlot = answers.path === "plot";

  function update<K extends keyof FinderAnswers>(key: K, value: FinderAnswers[K]) {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  const canNext = step !== 0 || Boolean(answers.path);

  function next() {
    if (step === 4) {
      setStep(5);
      window.setTimeout(() => {
        document.getElementById("match-results")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return;
    }
    setStep((s) => Math.min(5, s + 1));
  }

  function restart() {
    setAnswers({ ...DEFAULT_ANSWERS, path: initialPath });
    setStep(0);
    document.getElementById("fit-finder")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div id="fit-finder" className="overflow-hidden border border-line bg-white shadow-[0_32px_90px_-48px_rgba(10,65,100,0.4)]">
      {/* Stepper */}
      <div className="border-b border-line bg-mist/70 px-5 py-4 md:px-8">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {STEP_LABELS.map((label, index) => {
            const active = step === index;
            const done = step > index;
            return (
              <button
                key={label}
                type="button"
                onClick={() => {
                  if (index < step) setStep(index);
                }}
                disabled={index > step}
                className={`flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] transition-colors ${
                  active ? "text-ink" : done ? "text-azure-deep hover:text-ink" : "text-muted/55"
                }`}
              >
                <span
                  className={`grid size-5 place-items-center rounded-full text-[0.58rem] ${
                    active
                      ? "bg-ink text-white"
                      : done
                        ? "bg-azure text-white"
                        : "border border-line text-muted"
                  }`}
                >
                  {done ? <Check className="size-3" aria-hidden="true" /> : index + 1}
                </span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-3 h-1 overflow-hidden bg-ink/8">
          <div
            className="h-full bg-azure transition-all duration-500"
            style={{ width: `${((step + 1) / STEP_LABELS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="p-5 md:p-8 lg:p-10">
        {step === 0 && (
          <div>
            <p className="label-mono text-azure-deep">Step 01 · Start with the outcome</p>
            <h2 className="display-md mt-3">What are you looking for?</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              Five quick choices. The finder matches your brief against the project snapshot published
              on kdsure.com. It is a guided shortlist, not a live availability check.
            </p>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {PATH_OPTIONS.map((option) => {
                const Icon = option.icon;
                const active = answers.path === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      update("path", option.id);
                      setStep(1);
                    }}
                    aria-pressed={active}
                    className={`group flex min-h-[11rem] flex-col items-start border p-5 text-left transition-all ${
                      active
                        ? "border-azure bg-skysoft/65"
                        : "border-line bg-mist/35 hover:-translate-y-1 hover:border-azure hover:bg-skysoft/35"
                    }`}
                  >
                    <span className="grid size-11 place-items-center bg-ink text-white transition-colors group-hover:bg-azure">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="mt-5 font-display text-xl font-bold text-ink">{option.title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-muted">{option.note}</span>
                    <span className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-bold text-azure-deep">
                      Choose this <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <p className="label-mono text-azure-deep">Step 02 · Budget</p>
            <h2 className="display-md mt-3">What&apos;s your comfortable budget?</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              Project pages publish rates per sq ft and size ranges, not final all-in prices. We
              compare your budget with the indicative ticket range (published area × published rate).
            </p>
            <div className="mt-7">
              <OptionGrid
                options={BUDGET_CHOICES}
                value={answers.budget}
                onChange={(value) => update("budget", value)}
                columns="sm:grid-cols-2 lg:grid-cols-3"
                format={(value) => ({ label: value, note: value === "Flexible" ? "Show every budget band" : BUDGET_NOTES[value] })}
              />
            </div>
          </div>
        )}

        {step === 2 && !isPlot && (
          <div>
            <p className="label-mono text-azure-deep">Step 03 · Configuration</p>
            <h2 className="display-md mt-3">How many bedrooms do you need?</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              Matching uses the configurations published for each project. It does not mean every
              configuration is currently available.
            </p>
            <div className="mt-7">
              <OptionGrid
                options={CONFIG_CHOICES}
                value={answers.config}
                onChange={(value) => update("config", value)}
                columns="sm:grid-cols-2 lg:grid-cols-3"
                format={(value) => ({ label: value, note: CONFIG_NOTES[value] })}
              />
            </div>
          </div>
        )}

        {step === 2 && isPlot && (
          <div>
            <p className="label-mono text-azure-deep">Step 03 · Plot brief</p>
            <h2 className="display-md mt-3">What kind of plot are you after?</h2>
            <div className="mt-7">
              <OptionGrid
                options={PLOT_PURPOSES}
                value={answers.plotPurpose}
                onChange={(value) => update("plotPurpose", value)}
                columns="sm:grid-cols-2 lg:grid-cols-3"
              />
            </div>
            <p className="label-mono mt-8 text-azure-deep">Approximate size</p>
            <div className="mt-3">
              <OptionGrid
                options={PLOT_SIZES}
                value={answers.plotSize}
                onChange={(value) => update("plotSize", value)}
                columns="sm:grid-cols-2 lg:grid-cols-3"
              />
            </div>
          </div>
        )}

        {step === 3 && !isPlot && (
          <div>
            <p className="label-mono text-azure-deep">Step 04 · Location</p>
            <h2 className="display-md mt-3">Which part of the skyline appeals?</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              Choose one of the sectors on KD Sure&apos;s current list, or keep it open across Noida
              and Greater Noida West.
            </p>
            <div className="mt-7">
              <OptionGrid
                options={["All sectors", ...sectors] as string[]}
                value={answers.sector}
                onChange={(value) => update("sector", value)}
                columns="sm:grid-cols-2 lg:grid-cols-3"
                format={(value) => ({
                  label: value,
                  note:
                    value === "All sectors"
                      ? "Every project in the snapshot"
                      : `${projectsAll.filter((p) => p.sector === value).length} projects published in this sector`,
                })}
              />
            </div>
          </div>
        )}

        {step === 3 && isPlot && (
          <div>
            <p className="label-mono text-azure-deep">Step 04 · Plot location</p>
            <h2 className="display-md mt-3">Where would you like the land to be?</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              KD Sure&apos;s current public list has residential apartments. If you are exploring
              land, tell us the region and the team will respond with what it can verify.
            </p>
            <div className="mt-7">
              <OptionGrid
                options={PLOT_LOCATIONS}
                value={answers.plotLocation}
                onChange={(value) => update("plotLocation", value)}
                columns="sm:grid-cols-2"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <p className="label-mono text-azure-deep">Step 05 · Timeline</p>
            <h2 className="display-md mt-3">When would you like to move in?</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              For homes, we match your window against the possession detail published against each
              project. For plots, it tells the team how soon you want to act.
            </p>
            <div className="mt-7">
              <OptionGrid
                options={TIMELINE_CHOICES}
                value={answers.timeline}
                onChange={(value) => update("timeline", value)}
                columns="sm:grid-cols-2"
                format={(value) => ({ label: value, note: TIMELINE_NOTES[value] })}
              />
            </div>
          </div>
        )}

        {step === 5 && (
          <div id="match-results" className="scroll-mt-28">
            {isPlot ? (
              <div>
                <p className="label-mono text-azure-deep">Your plot brief</p>
                <h2 className="display-md mt-3">Plot listings aren&apos;t live yet.</h2>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
                  We won&apos;t show invented plots or availability. KD Sure&apos;s public list
                  currently contains apartment projects. Send your brief and the team will respond
                  with verified land options — or tell you honestly if there is nothing suitable.
                </p>
                <div className="mt-6 grid gap-3 border border-line bg-mist/50 p-4 text-sm text-ink sm:grid-cols-2">
                  <p><span className="label-mono mr-2 text-muted">Purpose</span>{answers.plotPurpose}</p>
                  <p><span className="label-mono mr-2 text-muted">Size</span>{answers.plotSize}</p>
                  <p><span className="label-mono mr-2 text-muted">Budget</span>{answers.budget}</p>
                  <p><span className="label-mono mr-2 text-muted">Location</span>{answers.plotLocation}</p>
                  <p><span className="label-mono mr-2 text-muted">Timeline</span>{answers.timeline}</p>
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappHref(`Hi KD Sure, I'd like to share a plot requirement. ${briefSummary(answers)}. Please tell me what you can verify.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    Send my plot brief on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      update("path", "home");
                      setStep(1);
                    }}
                    className="btn btn-outline"
                  >
                    Browse homes instead
                  </button>
                </div>
                <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
                  <button type="button" onClick={restart} className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-azure-deep">
                    <RotateCcw className="size-4" aria-hidden="true" /> Start over
                  </button>
                  <button type="button" onClick={() => setStep(4)} className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-azure-deep">
                    <ArrowLeft className="size-4" aria-hidden="true" /> Edit brief
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="label-mono text-azure-deep">Your shortlist</p>
                    <h2 className="display-md mt-3">
                      {result.matches.length > 0
                        ? `${result.matches.length} ${result.matches.length === 1 ? "project fits" : "projects fit"} your brief.`
                        : "No project fits that combination yet."}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                      Based on published rates, size ranges, configurations, sectors and possession
                      dates. Not a live inventory check. Confirm current availability, floor rise,
                      charges and payment plan with KD Sure.
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" onClick={restart} className="btn btn-outline !min-h-[2.6rem] !px-3.5 !text-xs">
                      <RotateCcw className="size-3.5" aria-hidden="true" /> Start over
                    </button>
                    <button type="button" onClick={() => setStep(4)} className="btn btn-outline !min-h-[2.6rem] !px-3.5 !text-xs">
                      <ArrowLeft className="size-3.5" aria-hidden="true" /> Edit brief
                    </button>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span className="bg-skysoft px-3 py-1.5 text-xs font-semibold text-ink">{briefSummary(answers)}</span>
                  {result.relaxed ? (
                    <span className="bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800">
                      Some preferences were relaxed to show close options
                    </span>
                  ) : null}
                </div>

                {result.matches.length > 0 ? (
                  <>
                    <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                      {result.matches.map((match) => (
                        <MatchResultCard key={match.project.slug} match={match} />
                      ))}
                    </div>
                    <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-sm text-muted">
                        Send the shortlist to KD Sure and ask for current availability and all-in pricing.
                      </p>
                      <a
                        href={whatsappHref(
                          `Hi KD Sure, I used the Fit Finder. My brief: ${briefSummary(answers)}. My shortlist: ${result.matches
                            .slice(0, 3)
                            .map((m) => m.project.name)
                            .join(", ")}. Please share availability, prices and floor plans.`,
                        )}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary shrink-0"
                      >
                        <MessageCircle className="size-4" aria-hidden="true" />
                        Send my shortlist
                      </a>
                    </div>
                  </>
                ) : (
                  <div className="mt-8 border border-line bg-mist/50 p-6">
                    <p className="text-base font-semibold text-ink">
                      Nothing on the current list matches all of those choices.
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      Try widening the budget, changing the configuration or choosing &ldquo;All
                      sectors&rdquo;. You can also send the brief and the team will search beyond the
                      published snapshot.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button type="button" onClick={restart} className="btn btn-primary">Adjust my brief</button>
                      <a
                        href={whatsappHref(`Hi KD Sure, I couldn't find a match on the Fit Finder. My brief: ${briefSummary(answers)}. Please suggest options.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline"
                      >
                        <MessageCircle className="size-4" aria-hidden="true" /> Ask the team
                      </a>
                    </div>
                  </div>
                )}

                <p className="mt-8 text-[0.72rem] leading-relaxed text-muted">
                  Showing {result.matches.length} of {projectsAll.length} projects in the snapshot.
                  Prices are taken from published rate cards and are not final quotations.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {step > 0 && step < 5 && (
        <div className="flex items-center justify-between gap-4 border-t border-line bg-mist/55 px-5 py-4 md:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-azure-deep"
          >
            <ArrowLeft className="size-4" aria-hidden="true" /> Back
          </button>
          <p className="hidden font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted sm:block">
            {step} of 5 answered
          </p>
          <button type="button" onClick={next} disabled={!canNext} className="btn btn-primary !min-h-[2.75rem]">
            {step === 4 ? "Show my matches" : "Next"}
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}