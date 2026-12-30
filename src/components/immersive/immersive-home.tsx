"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarClock,
  Calculator,
  Compass,
  IndianRupee,
  Map,
  MapPin,
  Play,
  Ruler,
  MessageSquare,
  Phone,
} from "lucide-react";
import {
  getDistrictProjects,
  getNewAddresses,
  getSpotlightProjects,
} from "@/data/showcase";
import { projects, sectors, type KdProject } from "@/data/projects";
import { projectEnquiryMessage, whatsappHref } from "@/lib/contact";
import { ThemeHeader } from "@/components/immersive/theme-header";

const DistrictScene = dynamic(() => import("@/components/immersive/district-scene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center">
      <div className="text-center">
        <div className="mx-auto size-8 animate-spin rounded-full border-2 border-ink/15 border-t-ink" />
        <p className="theme-kicker mt-4 text-ink/50">Raising the skyline…</p>
      </div>
    </div>
  ),
});

function FactPill({ icon: Icon, label }: { icon: typeof BedDouble; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-white px-3.5 py-2 text-[0.8rem] text-ink/80">
      <Icon className="size-3.5 text-stone" aria-hidden="true" />
      {label}
    </span>
  );
}

function SpotlightCard({ project }: { project: KdProject }) {
  return (
    <section className="theme-porcelain py-16 md:py-24">
      <div className="shell grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Link
            href={`/projects/${project.slug}`}
            className="group relative block aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[#d9e2ec] md:rounded-[1.75rem]"
          >
            <Image
              src={project.images[0]}
              alt={`${project.name} in ${project.sector}`}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
            />
            <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-3.5 py-1.5 font-jost text-xs font-medium tracking-wide text-ink backdrop-blur">
              Spotlight residence
            </span>
          </Link>
        </div>
        <div className="lg:col-span-5 lg:pl-4">
          <p className="theme-kicker text-stone">The featured address</p>
          <h2 className="mt-4 font-jost text-4xl font-light leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl">
            {project.name}
          </h2>
          <p className="mt-3 flex items-center gap-2 text-sm text-stone">
            <MapPin className="size-4" aria-hidden="true" /> {project.sector} · {project.publishedPossession}
          </p>
          <p className="mt-5 font-jost text-[1.05rem] leading-relaxed text-ink/75">
            {project.details[0]}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <FactPill icon={BedDouble} label={project.publishedConfig} />
            <FactPill icon={Ruler} label={project.publishedArea} />
            <FactPill icon={IndianRupee} label={project.publishedPrice} />
            <FactPill icon={CalendarClock} label={project.publishedPossession} />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3.5 font-jost text-sm font-medium text-white transition-colors hover:bg-[#27261f]"
            >
              View residence
              <span className="grid size-7 place-items-center rounded-full bg-white text-ink">
                <ArrowRight className="size-3.5" />
              </span>
            </Link>
            <a
              href={whatsappHref(projectEnquiryMessage(project.name, `${project.sector} · ${project.publishedConfig}`))}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-ink/25 px-6 py-3.5 font-jost text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Request a viewing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CollectionGrid() {
  const [sector, setSector] = useState("All sectors");
  const [showAll, setShowAll] = useState(false);
  const filtered = useMemo(
    () => (sector === "All sectors" ? projects : projects.filter((p) => p.sector === sector)),
    [sector],
  );
  const visible = showAll ? filtered : filtered.slice(0, 9);

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-black/10 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="theme-kicker text-stone">The collection</p>
          <h2 className="mt-3 font-jost text-4xl font-light tracking-[-0.035em] text-ink md:text-5xl">
            {filtered.length} residences across {sectors.length} sectors
          </h2>
        </div>
        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:max-w-full md:px-0">
          {["All sectors", ...sectors].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setSector(item);
                setShowAll(false);
              }}
              aria-pressed={sector === item}
              className={`shrink-0 rounded-full border px-4 py-2.5 font-jost text-sm transition-colors md:py-2 ${
                sector === item
                  ? "border-ink bg-ink text-white"
                  : "border-ink/15 bg-white text-ink/70 hover:border-ink/50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-[#dfe7ee]">
              <Image
                src={project.images[0]}
                alt={`${project.name} exterior`}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.045]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-jost text-[0.7rem] font-medium tracking-wide text-ink backdrop-blur">
                {project.publishedPossession}
              </span>
              <span className="absolute right-4 top-4 grid size-9 translate-y-1 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight className="size-4" />
              </span>
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <p className="theme-kicker text-stone">{project.sector}</p>
                <h3 className="mt-1.5 font-jost text-[1.35rem] font-normal leading-tight tracking-[-0.02em] text-ink">
                  {project.name}
                </h3>
                <p className="mt-1 text-sm text-stone">{project.publishedConfig}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-jost text-[1.05rem] font-medium text-ink">{project.publishedPrice}</p>
                <p className="mt-1 text-xs text-stone">{project.publishedArea}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length > 9 ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="inline-flex items-center gap-3 rounded-full border border-ink/25 px-6 py-3 font-jost text-sm font-medium text-ink transition-colors hover:border-ink"
          >
            {showAll ? "Show fewer residences" : `View all ${filtered.length} residences`}
            <ArrowRight className={`size-4 transition-transform ${showAll ? "-rotate-90" : ""}`} />
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default function ImmersiveHome() {
  const districtProjects = useMemo(() => getDistrictProjects(), []);
  const spotlight = useMemo(() => getSpotlightProjects(), []);
  const leadProject = spotlight[0] ?? projects[0];
  const newAddresses = useMemo(() => getNewAddresses(), []);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const hoveredProject = districtProjects.find((p) => p.slug === hoveredSlug) ?? null;

  return (
    <div className="font-jost theme-page min-h-screen">
      <ThemeHeader tone="light" ctaLabel="Talk to KD Sure" ctaHref="/contact" />

      {/* Caldwell-style editorial hero with a multi-building 3D skyline rising into it */}
      <section className="sky-band relative overflow-hidden pb-0">
        <div className="shell relative z-10 pt-4 md:pt-7">
          <p className="theme-kicker text-center text-[0.62rem] text-white/90 md:text-[0.72rem]">
            KD Sure — Residences &amp; property advisory across Noida
          </p>

          <div className="relative mt-4 bg-[#fbfbfa] px-5 pb-6 pt-8 md:mt-6 md:px-10 md:pb-6 md:pt-16">
            <div className="pointer-events-none mx-auto max-w-6xl text-center">
              <h1 className="font-jost text-[clamp(2.35rem,10.8vw,6.8rem)] font-[350] leading-[0.96] tracking-[-0.05em] text-ink">
                Exceptional <span className="serif-accent font-normal tracking-[-0.02em]">spaces,</span>
                <br />
                thoughtfully presented.
              </h1>
            </div>

            <div className="relative z-30 mt-5 grid gap-6 md:mt-12 md:grid-cols-12 md:items-end">
              <div className="md:col-span-5">
                <p className="max-w-sm font-jost text-[0.98rem] leading-relaxed text-ink/70 md:text-[1.05rem]">
                  High-rise residences, penthouses and new addresses across Noida and Greater Noida
                  West — selected for address, light and the long view.
                </p>
                <div className="mt-5 flex items-center gap-2.5 md:mt-6">
                  <Link
                    href="#collection"
                    className="inline-flex flex-1 items-center justify-between gap-3 rounded-full bg-ink py-2.5 pl-5 pr-2.5 font-jost text-sm font-medium text-white transition-colors hover:bg-[#27261f] sm:flex-none sm:pl-6 md:text-[0.95rem]"
                  >
                    Explore residences
                    <span className="grid size-10 place-items-center rounded-full bg-white text-ink">
                      <ArrowRight className="size-4" />
                    </span>
                  </Link>
                  <Link
                    href={`/projects/${leadProject.slug}#experience`}
                    aria-label={`Enter ${leadProject.name}`}
                    className="grid size-[3.5rem] shrink-0 place-items-center rounded-full border border-ink/15 bg-[#efece6] text-ink transition-colors hover:bg-ink hover:text-white md:hidden"
                  >
                    <span className="grid size-11 place-items-center rounded-full border border-ink/15">
                      <Play className="ml-0.5 size-4 fill-current" />
                    </span>
                  </Link>
                </div>
              </div>

              <div className="hidden justify-center md:col-span-2 md:flex" aria-hidden="true">
                {/* open space for the central tower to rise */}
              </div>

              <div className="hidden items-center gap-3 md:col-span-5 md:flex md:justify-end">
                <span className="whitespace-nowrap font-jost text-[0.66rem] font-medium uppercase tracking-[0.14em] text-ink sm:text-[0.78rem] sm:tracking-[0.18em]">
                  Enter a residence
                </span>
                <Link
                  href={`/projects/${leadProject.slug}#experience`}
                  className="grid size-16 place-items-center rounded-full bg-[#e9e7e2] text-ink transition-colors hover:bg-ink hover:text-white"
                  aria-label={`Enter ${leadProject.name}`}
                >
                  <span className="grid size-11 place-items-center rounded-full border border-ink/20">
                    <Play className="ml-0.5 size-4 fill-current" />
                  </span>
                </Link>
                <span className="whitespace-nowrap font-jost text-[0.66rem] font-medium uppercase tracking-[0.14em] text-ink sm:text-[0.78rem] sm:tracking-[0.18em]">
                  The experience
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Skyline canvas rising below and into the editorial panel */}
        <div className="relative -mt-2 h-[30rem] sm:h-[34rem] md:h-[38rem] lg:h-[44rem]">
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#dbeaf7_0%,#c6dff2_36%,#b7d0e4_68%,#9fb8ca_100%)]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#fbfbfa] via-[#fbfbfa]/55 to-transparent md:h-44" />
          <div className="relative z-20 h-full w-full">
            <DistrictScene
              projects={districtProjects}
              hoveredSlug={hoveredSlug}
              onHover={setHoveredSlug}
            />
          </div>

          {/* Hover card (desktop only — touch devices use the dock below) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-36 z-40 hidden justify-center px-5 md:bottom-44 md:flex">
            <div
              className={`glass max-w-md rounded-[1.25rem] px-5 py-3.5 text-ink shadow-[0_24px_60px_-30px_rgba(13,13,13,0.45)] transition-all duration-300 ${
                hoveredProject ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
              }`}
              aria-hidden={!hoveredProject}
            >
              {hoveredProject ? (
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-jost text-[0.68rem] uppercase tracking-[0.2em] text-ink/55">
                      {hoveredProject.sector}
                    </p>
                    <p className="mt-1 font-jost text-lg font-medium leading-tight text-ink">
                      {hoveredProject.name}
                    </p>
                    <p className="mt-0.5 text-xs text-ink/60">
                      {hoveredProject.publishedConfig} · {hoveredProject.publishedPrice}
                    </p>
                  </div>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              ) : null}
            </div>
          </div>

          {/* Accessible tower dock — also drives building hover on desktop */}
          <div className="absolute inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#0d0d0c]/85 via-[#0d0d0c]/50 to-transparent pb-4 pt-16 md:pb-5 md:pt-24">
            <div className="shell">
              <div className="mb-2.5 flex items-center justify-between gap-4 md:mb-3">
                <p className="theme-kicker text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)]">
                  <span className="sm:hidden">Nine towers · Tap to explore</span>
                  <span className="hidden sm:inline">Nine towers · Hover or choose one</span>
                </p>
                <p className="hidden font-jost text-xs uppercase tracking-[0.18em] text-white/80 drop-shadow-[0_1px_8px_rgba(0,0,0,0.55)] sm:block">
                  Click a building to enter its residence
                </p>
              </div>
              <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-1">
                {districtProjects.map((project) => {
                  const active = hoveredSlug === project.slug;
                  return (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      onMouseEnter={() => setHoveredSlug(project.slug)}
                      onMouseLeave={() => setHoveredSlug(null)}
                      onFocus={() => setHoveredSlug(project.slug)}
                      onBlur={() => setHoveredSlug(null)}
                      className={`group flex shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2.5 font-jost text-xs font-medium backdrop-blur-md transition-all md:py-2 ${
                        active
                          ? "border-white bg-white text-ink"
                          : "border-white/25 bg-black/25 text-white hover:border-white/70"
                      }`}
                    >
                      <span className="max-w-[10rem] truncate">{project.name}</span>
                      <ArrowUpRight className="size-3.5 opacity-60" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured residence card */}
      <SpotlightCard project={leadProject} />

      {/* New addresses */}
      <section className="theme-porcelain pb-20 md:pb-28">
        <div className="shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="theme-kicker text-stone">New addresses, in progress</p>
              <h2 className="mt-4 font-jost text-4xl font-light leading-[1.05] tracking-[-0.035em] text-ink md:text-5xl">
                The next chapter of the skyline.
              </h2>
              <p className="mt-4 max-w-xl font-jost text-[1.02rem] leading-relaxed text-ink/65">
                From first launch to handover — a selection of addresses on KD Sure&apos;s radar,
                presented with their published timelines and price bands.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 self-start font-jost text-sm font-medium text-ink underline decoration-ink/25 underline-offset-[6px] transition-colors hover:decoration-ink md:self-auto"
            >
              All residences <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {newAddresses.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                className="group overflow-hidden rounded-[1.25rem] border border-black/5 bg-white transition-shadow duration-300 hover:shadow-[0_28px_70px_-40px_rgba(13,13,13,0.35)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#dfe7ee]">
                  <Image
                    src={project.images[0]}
                    alt={`${project.name} visual`}
                    fill
                    sizes="(min-width: 768px) 32vw, 100vw"
                    className="object-cover transition-transform duration-[1100ms] group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1.5 font-jost text-[0.68rem] font-medium uppercase tracking-[0.16em] text-white backdrop-blur">
                    {project.publishedPossession}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-4 p-5">
                  <div>
                    <h3 className="font-jost text-[1.3rem] font-normal leading-tight tracking-[-0.02em] text-ink">
                      {project.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-stone">{project.sector}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-jost text-[1.05rem] font-medium text-ink">{project.publishedPrice}</p>
                    <p className="mt-1 text-xs text-stone">{project.publishedConfig}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-white py-20 md:py-28">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="theme-kicker text-stone">The KD Sure approach</p>
            <h2 className="mt-4 font-jost text-4xl font-light leading-[1.05] tracking-[-0.035em] text-ink md:text-5xl">
              We present homes the way architects imagine them.
            </h2>
          </div>
          <div className="mt-12 grid border-t border-black/10 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "Chosen, never dumped",
                text: "Every residence on the platform is drawn from KD Sure's published list — no scraped clutter, no inflated counts, no invented availability.",
              },
              {
                n: "02",
                title: "Developer-grade presentation",
                text: "Brochures, galleries, floor guidance and cloud-top walkthroughs give each address the setting it deserves.",
              },
              {
                n: "03",
                title: "People before paperwork",
                text: "A real conversation, a site visit and better questions before you commit. We tell you what is verified and what is still to confirm.",
              },
            ].map((item) => (
              <div key={item.n} className="border-b border-black/10 py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0">
                <p className="theme-kicker text-stone">{item.n}</p>
                <h3 className="mt-5 font-jost text-2xl font-light leading-tight tracking-[-0.025em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 font-jost text-[1rem] leading-relaxed text-ink/65">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full collection */}
      <section id="collection" className="scroll-mt-20 bg-white py-16 md:scroll-mt-24 md:py-28">
        <div className="shell">
          <CollectionGrid />
        </div>
      </section>

      {/* Tools */}
      <section className="theme-porcelain py-20 md:py-28">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="theme-kicker text-stone">Beyond the brochure</p>
            <h2 className="mt-4 font-jost text-4xl font-light leading-[1.05] tracking-[-0.035em] text-ink md:text-5xl">
              Tools that make the next step clearer.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: "Fit Finder",
                text: "Five choices. A shortlist with reasons, matched to your budget, configuration and sector.",
                href: "/find",
                cta: "Find my fit",
              },
              {
                icon: Calculator,
                title: "ROI studio",
                text: "Test EMI, rent, holding costs and exit assumptions for a residence or a plot.",
                href: "/roi-calculator",
                cta: "Open the studio",
              },
              {
                icon: Map,
                title: "Skyline map",
                text: "Pick a sector and see which KD Sure residences rise there.",
                href: "/explore",
                cta: "Open the map",
              },
            ].map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.title}
                  href={tool.href}
                  className="group flex flex-col rounded-[1.25rem] border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-38px_rgba(13,13,13,0.35)] md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-full bg-ink text-white">
                      <Icon className="size-4.5" />
                    </span>
                    <ArrowUpRight className="size-4 text-ink/40 transition-colors group-hover:text-ink" />
                  </div>
                  <h3 className="mt-7 font-jost text-2xl font-light tracking-[-0.025em] text-ink">{tool.title}</h3>
                  <p className="mt-2 font-jost text-[0.95rem] leading-relaxed text-ink/60">{tool.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-jost text-sm font-medium text-ink">
                    {tool.cta} <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Floating action buttons - mobile-first, stable positioning */}
      <div className="fixed bottom-4 right-4 flex flex-col gap-2 md:flex-row md:gap-3 z-50">
        {/* WhatsApp floating button */}
        <a
          href="https://wa.me/919540066755?text=Hi%20KD%20Sure%2C%20I'd%20like%20to%20explore%20residences."
          target="_blank"
          rel="noreferrer"
          className="group rounded-full bg-white/90 backdrop-blur p-3 md:p-4 border border-white/10 shadow-sm hover:shadow-[0_12px_24px_-4px_rgba(0,0,0,0.3)] transition-all duration-200 flex items-center justify-center w-12 h-12 flex-shrink-0"
          aria-label="WhatsApp KD Sure"
        >
          <Phone className="size-5" />
        </a>

        {/* AI Property Advisor floating button */}
        <a
          href="/contact"
          className="group rounded-full bg-white/90 backdrop-blur p-3 md:p-4 border border-white/10 shadow-sm hover:shadow-[0_12px_24px_-4px_rgba(0,0,0,0.3)] transition-all duration-200 flex items-center justify-center w-12 h-12 flex-shrink-0"
          aria-label="Property AI Advisor"
        >
          <MessageSquare className="size-5" />
        </a>
      </div>

      {/* Closing */}
      <section className="bg-ink px-5 py-16 text-center text-white md:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="theme-kicker text-white/55">Your next address</p>
          <h2 className="mt-5 font-jost text-4xl font-light leading-[1.04] tracking-[-0.04em] text-white md:text-6xl">
            Find the tower that <span className="serif-accent font-normal">feels like yours.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-jost text-[1.05rem] leading-relaxed text-white/65">
            Tell us what matters — light, commute, budget, timing — and we&apos;ll help you narrow the
            skyline to a shortlist.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/find" className="inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 font-jost text-sm font-medium text-ink">
              Find my fit
              <span className="grid size-9 place-items-center rounded-full bg-ink text-white">
                <ArrowRight className="size-4" />
              </span>
            </Link>
            <Link href="/contact" className="inline-flex items-center rounded-full border border-white/35 px-6 py-3.5 font-jost text-sm font-medium text-white transition-colors hover:border-white">
              Talk to KD Sure
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}