import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  Calculator,
  CalendarClock,
  Download,
  IndianRupee,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  Ruler,
  Sparkles,
} from "lucide-react";
import { ThemeHeader } from "@/components/immersive/theme-header";
import { Reveal } from "@/components/reveal";
import { CloudTower } from "@/components/immersive/cloud-tower";
import { TowerShowroom } from "@/components/immersive/tower-showroom";
import { getProject, projects } from "@/data/projects";
import { getShowcaseFloors, projectCopy } from "@/data/showcase";
import { mailHref, projectEnquiryMessage, telHref, whatsappHref } from "@/lib/contact";

type Props = { params: Promise<{ slug: string }> };

// Detail pages are prerendered from generateStaticParams; blocking navigation lets the new page wait for its slug.
export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };
  const title = `${project.name} — ${project.sector}, Greater Noida West`;
  const description = `${project.name}: ${project.publishedConfig}, ${project.publishedArea}, ${project.publishedPrice}, possession ${project.publishedPossession}. Explore the project snapshot, brochure and interactive residence tour on KD Sure.`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: project.images[0], width: 1200, height: 900, alt: `${project.name} visual` }],
    },
  };
}

function cleanText(text: string) {
  return text.replace(/ACu2019s/g, "AC’s");
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const sameSector = projects.filter((p) => p.sector === project.sector && p.slug !== project.slug);
  const related = [
    ...sameSector,
    ...projects.filter((p) => p.featuredOrder < 99 && p.sector !== project.sector && p.slug !== project.slug),
  ].slice(0, 3);

  const enquiryMessage = projectEnquiryMessage(project.name, `${project.sector} · ${project.publishedConfig}`);
  const copy = projectCopy(project);
  const floors = getShowcaseFloors(project);
  const gallery = project.images;

  return (
    <div className="font-jost theme-page bg-[#efebe3] text-ink">
      <ThemeHeader
        tone="dark"
        ctaLabel="Book a viewing"
        ctaHref={whatsappHref(enquiryMessage)}
      />

      {/* Cloud-top hero */}
      <section className="cloudscape relative overflow-hidden text-white">
        {/* Soft generated cloud banks */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="cloud-bank cloud-drift -left-40 bottom-[6%] h-[20rem] w-[34rem] opacity-70 md:h-[26rem] md:w-[44rem]" />
          <div className="cloud-bank soft peach cloud-drift-slow -right-28 top-[22%] h-[24rem] w-[36rem] md:h-[30rem] md:w-[44rem]" />
          <div className="cloud-bank cloud-drift bottom-[22%] right-[8%] h-[16rem] w-[28rem] md:h-[22rem] md:w-[36rem]" />
          <div className="cloud-bank soft peach bottom-[-20%] left-[18%] h-[22rem] w-[44rem] opacity-60 md:h-[26rem] md:w-[54rem]" />
          {/* Dusk light and legibility veils */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,14,22,0.82)_0%,rgba(12,20,31,0.5)_26%,rgba(16,26,38,0.16)_52%,rgba(11,18,27,0.5)_100%)]" />
          <div className="absolute inset-0 hidden lg:block lg:bg-[linear-gradient(90deg,rgba(8,13,20,0.62)_0%,rgba(9,15,23,0.34)_40%,rgba(9,15,23,0)_64%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_72%_52%,rgba(255,216,168,0.22),transparent_70%)]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#f4f2ee] via-[#f4f2ee]/35 to-transparent" />
        </div>

        <div className="shell relative z-10 grid items-center gap-5 pb-20 pt-6 md:gap-6 md:pb-28 md:pt-10 lg:grid-cols-12 lg:gap-2 lg:pb-28 lg:pt-10">
          <div className="theme-rise lg:col-span-7">
            <nav
              className="flex flex-wrap items-center gap-2 font-jost text-[0.68rem] uppercase tracking-[0.2em] text-white/70"
              aria-label="Breadcrumb"
            >
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" /> All residences
              </Link>
              <span className="text-white/35">/</span>
              <span className="text-white/90">{project.sector}</span>
            </nav>

            <div className="mt-5 flex flex-wrap items-center gap-2 md:mt-8 md:gap-2.5">
              {project.featuredOrder < 99 ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 font-jost text-[0.58rem] uppercase tracking-[0.16em] text-white backdrop-blur md:text-[0.62rem] md:tracking-[0.18em]">
                  <Sparkles className="size-3 text-[#ffe4b8]" aria-hidden="true" />
                  KD Sure spotlight
                </span>
              ) : null}
              <span className="rounded-full border border-white/25 bg-black/15 px-3 py-1.5 font-jost text-[0.58rem] uppercase tracking-[0.16em] text-white/85 backdrop-blur md:px-3.5 md:text-[0.62rem] md:tracking-[0.18em]">
                {project.publishedPossession}
              </span>
              <span className="rounded-full border border-white/25 bg-black/15 px-3 py-1.5 font-jost text-[0.58rem] uppercase tracking-[0.16em] text-white/85 backdrop-blur md:px-3.5 md:text-[0.62rem] md:tracking-[0.18em]">
                {project.sector}
              </span>
            </div>

            <h1 className="mt-5 max-w-3xl font-jost text-[clamp(2.4rem,11vw,6.4rem)] font-[300] leading-[0.92] tracking-[-0.05em] text-white drop-shadow-[0_18px_40px_rgba(10,20,34,0.35)] md:mt-6 md:leading-[0.9] md:tracking-[-0.055em]">
              {project.name}
            </h1>
            <p className="serif-accent mt-2 text-[clamp(1.2rem,5.2vw,2.3rem)] leading-tight text-[#fff6e8] md:mt-3 md:text-[clamp(1.35rem,2.8vw,2.3rem)]">
              {project.publishedConfig} residences in {project.sector}.
            </p>

            <p className="mt-4 flex max-w-xl items-start gap-2.5 font-jost text-[0.88rem] leading-relaxed text-white/82 md:mt-6 md:text-[0.95rem]">
              <MapPin className="mt-1 size-4 shrink-0 text-[#ffe4b8]" aria-hidden="true" />
              {project.fullLocation}
            </p>
            <p className="mt-3 max-w-xl font-jost text-[0.95rem] leading-relaxed text-white/75 md:mt-4 md:text-[1.02rem]">
              {copy.lead}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5 md:mt-7 md:gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3 py-1.5 font-jost text-[0.7rem] text-white backdrop-blur md:gap-2 md:px-4 md:py-2 md:text-xs">
                <BedDouble className="size-3.5 text-[#ffe4b8]" aria-hidden="true" />
                {project.publishedConfig}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3 py-1.5 font-jost text-[0.7rem] text-white backdrop-blur md:gap-2 md:px-4 md:py-2 md:text-xs">
                <Ruler className="size-3.5 text-[#ffe4b8]" aria-hidden="true" />
                {project.publishedArea}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3 py-1.5 font-jost text-[0.7rem] text-white backdrop-blur md:gap-2 md:px-4 md:py-2 md:text-xs">
                <IndianRupee className="size-3.5 text-[#ffe4b8]" aria-hidden="true" />
                {project.publishedPrice}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/12 px-3 py-1.5 font-jost text-[0.7rem] text-white backdrop-blur md:gap-2 md:px-4 md:py-2 md:text-xs">
                <CalendarClock className="size-3.5 text-[#ffe4b8]" aria-hidden="true" />
                {project.publishedPossession}
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center md:mt-9 md:gap-3">
              <Link
                href="#experience"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 font-jost text-sm font-medium text-ink shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)] transition-colors hover:bg-[#fff5e4]"
              >
                Enter the residence
                <span className="grid size-10 place-items-center rounded-full bg-ink text-white transition-transform group-hover:scale-105">
                  <Play className="ml-0.5 size-4 fill-current" aria-hidden="true" />
                </span>
              </Link>
              <a
                href={whatsappHref(enquiryMessage)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/45 bg-white/10 px-6 py-3 font-jost text-sm font-medium text-white backdrop-blur transition-colors hover:border-white hover:bg-white/20 md:py-3.5"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Book a viewing
              </a>
            </div>
          </div>

          <div
            className="theme-rise relative h-[19rem] sm:h-[26rem] lg:col-span-5 lg:h-[42rem]"
            style={{ animationDelay: "160ms" }}
          >
            <CloudTower seed={project.id} />
            <div className="pointer-events-none absolute inset-x-6 bottom-4 mx-auto flex max-w-xs items-center justify-between gap-3 rounded-full border border-white/25 bg-[#1a2838]/35 px-3.5 py-1.5 font-jost text-[0.55rem] uppercase tracking-[0.18em] text-white/85 backdrop-blur-md md:inset-x-8 md:bottom-8 md:px-4 md:py-2 md:text-[0.6rem] md:tracking-[0.2em]">
              <span>Concept tower</span>
              <span className="h-px flex-1 bg-white/25" />
              <span>{floors.length} levels shown</span>
            </div>
          </div>
        </div>

        <a
          href="#facts"
          className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 font-jost text-[0.6rem] uppercase tracking-[0.26em] text-ink/55 md:flex"
          aria-label="Scroll to residence snapshot"
        >
          Scroll to explore
          <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" />
        </a>
      </section>

      {/* Snapshot facts */}
      <section id="facts" className="relative scroll-mt-16 bg-[#f4f2ee] md:scroll-mt-20">
        <div className="shell">
          <div className="grid grid-cols-2 gap-x-6 gap-y-7 border-b border-black/10 py-8 md:grid-cols-4 md:gap-x-8 md:gap-y-8 md:py-12">
            {[
              ["Published rate", project.publishedPrice],
              ["Sizes", project.publishedArea],
              ["Configurations", project.publishedConfig],
              ["Possession (published)", project.publishedPossession],
            ].map(([label, value], index) => (
              <Reveal key={label} delay={index * 70}>
                <p className="theme-kicker text-[0.62rem] text-stone">{label}</p>
                <p className="mt-3 font-jost text-2xl font-light leading-tight tracking-[-0.03em] text-ink md:text-[2rem]">
                  {value}
                </p>
              </Reveal>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 py-5 font-jost text-[0.74rem] text-stone">
            <span>Snapshot from KD Sure&apos;s public listing · checked 29 Dec 2026</span>
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-[#c8a66a]" />
              Apartment · {project.sector}
            </span>
          </div>
        </div>
      </section>

      {/* Interactive showroom */}
      <section className="bg-[#f4f2ee] pb-14 md:pb-24">
        <div className="shell">
          <Reveal className="mb-8 grid gap-5 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="theme-kicker text-stone">Step inside · Interactive</p>
              <h2 className="mt-4 font-jost text-4xl font-light leading-[1.02] tracking-[-0.04em] text-ink md:text-5xl">
                The residence, <span className="serif-accent">floor by floor.</span>
              </h2>
            </div>
            <p className="font-jost text-sm leading-relaxed text-stone md:col-span-4">
              Orbit the cutaway, choose a floor and enter a representative home with a guided room
              tour, floor plan and gallery. Every floor, plate and interior here is a concept
              demonstration — not this project&apos;s sanctioned plans or live inventory.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <TowerShowroom project={project} floors={floors} />
          </Reveal>
        </div>
      </section>

      {/* Editorial: the residence + gallery + sticky enquiry */}
      <section className="border-t border-black/5 bg-[#fbfaf8] py-14 md:py-24">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-8">
            <p className="theme-kicker text-stone">The residence</p>
            <h2 className="mt-4 max-w-2xl font-jost text-4xl font-light leading-[1.02] tracking-[-0.04em] text-ink md:text-[3.4rem]">
              A considered <span className="serif-accent">address</span> in {project.sector}.
            </h2>
            <p className="mt-5 max-w-2xl font-jost text-[1.05rem] leading-relaxed text-ink/70">
              {copy.body} Published sizes of {project.publishedArea} at {project.publishedPrice},
              with possession listed as {project.publishedPossession} on KD Sure&apos;s public
              listing.
            </p>

            {/* Highlights */}
            <div className="mt-10">
              <div className="flex items-center justify-between gap-4">
                <p className="theme-kicker text-stone">What the listing highlights</p>
                <span className="font-jost text-[0.72rem] text-stone">
                  {project.details.length} notes
                </span>
              </div>
              <div className="mt-4 border-t border-black/10">
                {project.details.map((detail, index) => (
                  <div
                    key={detail}
                    className="grid grid-cols-[2.75rem_1fr] gap-4 border-b border-black/10 py-5"
                  >
                    <span className="font-jost text-xs tracking-[0.2em] text-stone">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="font-jost text-[1.02rem] leading-relaxed text-ink/80">
                      {cleanText(detail)}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 max-w-2xl font-jost text-xs leading-relaxed text-stone">
                Project highlights are reproduced from KD Sure&apos;s public listing. Amenities,
                approvals and specifications should be verified against the developer&apos;s
                sanctioned documents before you commit.
              </p>
            </div>

            {/* Gallery */}
            {gallery.length > 0 ? (
              <div className="mt-16">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="theme-kicker text-stone">Gallery</p>
                    <h2 className="mt-3 font-jost text-3xl font-light leading-tight tracking-[-0.035em] text-ink md:text-4xl">
                      A closer <span className="serif-accent">look.</span>
                    </h2>
                  </div>
                  <span className="hidden font-jost text-[0.72rem] text-stone sm:block">
                    Developer visuals
                  </span>
                </div>
                <div className="mt-6 overflow-hidden rounded-[1.25rem] bg-[#dfe7ee]">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src={gallery[0]}
                      alt={`${project.name} project visual 1`}
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="object-cover transition-transform duration-[1200ms] hover:scale-[1.03]"
                    />
                  </div>
                </div>
                {gallery.length > 1 ? (
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    {gallery.slice(1, 5).map((image, index) => (
                      <div
                        key={image}
                        className="relative aspect-[4/3] overflow-hidden rounded-[1rem] bg-[#dfe7ee]"
                      >
                        <Image
                          src={image}
                          alt={`${project.name} project visual ${index + 2}`}
                          fill
                          sizes="(min-width: 1024px) 30vw, 50vw"
                          className="object-cover transition-transform duration-[1100ms] hover:scale-[1.04]"
                        />
                      </div>
                    ))}
                  </div>
                ) : null}
                <p className="mt-3 font-jost text-xs text-stone">
                  Images belong to the respective developer and are reproduced from KD Sure&apos;s
                  public project listing.
                </p>
              </div>
            ) : null}
          </Reveal>

          {/* Sticky enquiry */}
          <aside id="enquire" className="scroll-mt-28 lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-24">
              <div className="rounded-[1.5rem] bg-ink p-6 text-white shadow-[0_36px_80px_-46px_rgba(13,13,12,0.8)] md:p-7">
                <p className="theme-kicker text-[#e9cfa0]">Make it real</p>
                <h3 className="mt-4 font-jost text-[1.9rem] font-light leading-[1.06] tracking-[-0.03em] text-white">
                  Get current availability and{" "}
                  <span className="serif-accent text-[#f2ddb8]">all-in pricing.</span>
                </h3>
                <p className="mt-3 font-jost text-sm leading-relaxed text-white/60">
                  Published rates are project-level snapshots. Ask the team what is actually
                  available today, on which floor, and what the final cost includes.
                </p>
                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={whatsappHref(enquiryMessage)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 font-jost text-sm font-medium text-ink transition-colors hover:bg-[#fff4e2]"
                  >
                    <MessageCircle className="size-4" aria-hidden="true" />
                    WhatsApp about {project.name}
                  </a>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={telHref()}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-3 font-jost text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                    >
                      <Phone className="size-3.5" aria-hidden="true" /> Call
                    </a>
                    <a
                      href={mailHref(`Enquiry: ${project.name}, ${project.sector}`)}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-3 font-jost text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                    >
                      Email
                    </a>
                  </div>
                  {project.brochureUrl ? (
                    <a
                      href={project.brochureUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 font-jost text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                    >
                      <Download className="size-3.5" aria-hidden="true" />
                      Open developer brochure (PDF)
                    </a>
                  ) : null}
                  <Link
                    href={`/roi-calculator?project=${project.slug}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 font-jost text-xs font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                  >
                    <Calculator className="size-3.5" aria-hidden="true" />
                    Run the numbers in ROI studio
                  </Link>
                </div>
                <p className="mt-5 font-jost text-[0.7rem] leading-relaxed text-white/40">
                  Brochure is hosted by KD Sure&apos;s existing site. Images and project claims
                  belong to the respective developer.
                </p>
              </div>

              <div className="rounded-[1.5rem] border border-black/8 bg-white p-6">
                <p className="theme-kicker text-[0.62rem] text-stone">Snapshot details</p>
                <dl className="mt-4 space-y-3 font-jost text-[0.82rem]">
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone">Sector on our list</dt>
                    <dd className="text-right font-medium text-ink">{project.sector}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone">Type published</dt>
                    <dd className="text-right font-medium text-ink">Apartment</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone">Source</dt>
                    <dd className="text-right font-medium text-ink">kdsure.com</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-stone">Possession</dt>
                    <dd className="text-right font-medium text-ink">
                      {project.publishedPossession}
                    </dd>
                  </div>
                </dl>
                <p className="mt-4 border-t border-black/8 pt-4 font-jost text-[0.74rem] leading-relaxed text-stone">
                  Checked 29 Dec 2026. No unit-level availability, RERA number or final price was
                  published with this listing, so none is shown here.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Location */}
      <section className="bg-[#fbfaf8] pb-14 md:pb-24">
        <div className="shell">
          <Reveal className="relative overflow-hidden rounded-[1.75rem] bg-[linear-gradient(135deg,#cbddea_0%,#e6edf1_46%,#f7efe2_100%)] p-7 md:p-12">
            <div className="cloud-bank soft -right-16 -top-24 h-72 w-[28rem] opacity-80" />
            <div className="cloud-bank peach -bottom-28 left-1/3 h-64 w-[26rem] opacity-70" />
            <div className="relative grid gap-8 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <p className="theme-kicker text-stone">Location</p>
                <h2 className="mt-4 font-jost text-4xl font-light leading-[1.02] tracking-[-0.04em] text-ink md:text-5xl">
                  Where it <span className="serif-accent">sits.</span>
                </h2>
                <p className="mt-5 flex items-start gap-2.5 font-jost text-[1.02rem] leading-relaxed text-ink/85">
                  <MapPin className="mt-1 size-4 shrink-0 text-[#8a6b3d]" aria-hidden="true" />
                  {project.fullLocation}
                </p>
                <p className="mt-3 max-w-2xl font-jost text-sm leading-relaxed text-stone">
                  Sector shown on KD Sure&apos;s listing: {project.sector}. The map on this site
                  uses an approximate sector position; use the link for the exact pin KD Sure
                  publishes.
                </p>
              </div>
              <div className="flex flex-col gap-2.5 md:col-span-4 md:items-end">
                <a
                  href={project.mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-3.5 font-jost text-sm font-medium text-white transition-colors hover:bg-[#27261f] md:w-auto"
                >
                  Open location on Google Maps
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <Link
                  href="/explore"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-jost text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-white/60 md:w-auto"
                >
                  See it on the skyline map
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Related */}
      <section className="bg-[#efebe3] py-14 md:py-24">
        <div className="shell">
          <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="theme-kicker text-stone">Keep exploring</p>
              <h2 className="mt-4 font-jost text-4xl font-light leading-[1.02] tracking-[-0.04em] text-ink md:text-5xl">
                More from the <span className="serif-accent">skyline.</span>
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 self-start font-jost text-sm font-medium text-ink underline decoration-ink/25 underline-offset-[6px] transition-colors hover:decoration-ink sm:self-auto"
            >
              See all residences <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <div className="mt-9 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={Math.min(index, 5) * 80}>
                <Link href={`/projects/${item.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-[#dfe7ee]">
                  <Image
                    src={item.images[0]}
                    alt={`${item.name} exterior`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.045]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-jost text-[0.7rem] font-medium tracking-wide text-ink backdrop-blur">
                    {item.publishedPossession}
                  </span>
                  <span className="absolute right-4 top-4 grid size-9 translate-y-1 place-items-center rounded-full bg-white text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="theme-kicker text-stone">{item.sector}</p>
                    <h3 className="mt-1.5 font-jost text-[1.3rem] font-normal leading-tight tracking-[-0.02em] text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-stone">{item.publishedConfig}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-jost text-[1.02rem] font-medium text-ink">
                      {item.publishedPrice}
                    </p>
                    <p className="mt-1 text-xs text-stone">{item.publishedArea}</p>
                  </div>
                </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
