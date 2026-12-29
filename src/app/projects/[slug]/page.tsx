import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  Check,
  Download,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { TowerExperienceLoader } from "@/components/three/tower-experience-loader";
import { getProject, projects } from "@/data/projects";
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
  const description = `${project.name}: ${project.publishedConfig}, ${project.publishedArea}, ${project.publishedPrice}, possession ${project.publishedPossession}. Explore the project snapshot, brochure and 3D tower demo on KD Sure.`;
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
  const gallery = project.images.slice(1, 5);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink pt-28 text-white md:pt-32">
        <Image
          src={project.images[0]}
          alt={`${project.name} visual`}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,36,57,0.5)_0%,rgba(10,36,57,0.72)_55%,rgba(10,36,57,0.97)_100%)]" />
        <div className="shell relative pb-10 pt-12 md:pb-14 md:pt-24">
          <nav className="flex flex-wrap items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.1em] text-white/55" aria-label="Breadcrumb">
            <Link href="/projects" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
              <ArrowLeft className="size-3.5" aria-hidden="true" /> All homes
            </Link>
            <span>/</span>
            <span className="text-white/80">{project.sector}</span>
          </nav>
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="bg-white px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.11em] text-ink">
              {project.publishedPossession}
            </span>
            <span className="border border-white/25 bg-white/8 px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.11em] text-white/85 backdrop-blur">
              {project.sector}
            </span>
            {project.featuredOrder < 99 ? (
              <span className="border border-sky-300/40 bg-sky-400/15 px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.11em] text-sky-100 backdrop-blur">
                KD Sure spotlight
              </span>
            ) : null}
          </div>
          <h1 className="display-lg mt-5 max-w-5xl !text-white">{project.name}</h1>
          <p className="mt-4 flex max-w-2xl items-start gap-2 text-sm leading-relaxed text-white/70">
            <MapPin className="mt-0.5 size-4 shrink-0 text-sky-300" aria-hidden="true" />
            {project.fullLocation}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="#tower" className="btn btn-light">
              <Sparkles className="size-4 text-azure-deep" aria-hidden="true" />
              Open the 3D tower demo
            </Link>
            <a href={whatsappHref(enquiryMessage)} target="_blank" rel="noreferrer" className="btn btn-outline-light">
              <MessageCircle className="size-4" aria-hidden="true" />
              Ask for real plans &amp; availability
            </a>
          </div>
        </div>
      </section>

      {/* Snapshot facts */}
      <section className="border-b border-line bg-white">
        <div className="shell grid grid-cols-2 gap-x-6 gap-y-6 py-7 md:grid-cols-4 md:py-8">
          <div>
            <p className="label-mono text-[0.56rem] text-muted">Published rate</p>
            <p className="mt-2 font-display text-xl font-bold tracking-[-0.035em] text-ink md:text-2xl">{project.publishedPrice}</p>
          </div>
          <div>
            <p className="label-mono text-[0.56rem] text-muted">Sizes</p>
            <p className="mt-2 font-display text-xl font-bold tracking-[-0.035em] text-ink md:text-2xl">{project.publishedArea}</p>
          </div>
          <div>
            <p className="label-mono text-[0.56rem] text-muted">Configurations</p>
            <p className="mt-2 font-display text-xl font-bold tracking-[-0.035em] text-ink md:text-2xl">{project.publishedConfig}</p>
          </div>
          <div>
            <p className="label-mono text-[0.56rem] text-muted">Possession (published)</p>
            <p className="mt-2 font-display text-xl font-bold tracking-[-0.035em] text-ink md:text-2xl">{project.publishedPossession}</p>
          </div>
        </div>
      </section>

      <section className="shell grid gap-12 py-14 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-8">
          {/* About */}
          <div>
            <p className="label-mono text-azure-deep">The project</p>
            <h2 className="display-md mt-3 max-w-2xl">What KD Sure publishes about {project.name}.</h2>
            <div className="mt-7 space-y-3">
              {project.details.map((detail, index) => (
                <Reveal key={detail} delay={index * 50}>
                  <div className="flex items-start gap-4 border border-line bg-white p-4 md:p-5">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center bg-skysoft text-azure-deep">
                      <Check className="size-3.5" strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    <p className="text-[0.95rem] leading-relaxed text-ink/85">{cleanText(detail)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-4 text-[0.72rem] leading-relaxed text-muted">
              Project highlights are reproduced from KD Sure&apos;s public listing. Amenities, approvals
              and specifications should be verified against the developer&apos;s sanctioned documents
              before you commit.
            </p>
          </div>

          {/* Gallery */}
          {gallery.length > 0 ? (
            <div className="mt-16">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="label-mono text-azure-deep">Gallery</p>
                  <h2 className="display-md mt-3">A closer look.</h2>
                </div>
                <span className="hidden font-mono text-[0.6rem] uppercase tracking-[0.1em] text-muted sm:block">
                  Developer visuals
                </span>
              </div>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {gallery.map((image, index) => (
                  <div
                    key={image}
                    className={`relative overflow-hidden border border-line bg-skysoft ${
                      index === 0 ? "aspect-[16/10] sm:col-span-2" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${project.name} gallery visual ${index + 2}`}
                      fill
                      sizes={index === 0 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 640px) 30vw, 100vw"}
                      className="object-cover transition-transform duration-700 hover:scale-[1.025]"
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Tower */}
          <div id="tower" className="mt-16 scroll-mt-24">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="label-mono text-azure-deep">Interactive concept</p>
                <h2 className="display-md mt-3">Enter the tower.</h2>
              </div>
              <span className="inline-flex w-fit items-center gap-2 border border-line bg-white px-3 py-2 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-muted">
                <Sparkles className="size-3.5 text-azure-deep" aria-hidden="true" />
                24 demo floors · sample 3 BHK
              </span>
            </div>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              Orbit the building, choose a floor and step inside a representative home. The tower
              uses {project.name}&apos;s published configurations for context, but its floor count,
              floor plates, unit positions and interiors are a concept demonstration — not this
              project&apos;s sanctioned plans or live availability.
            </p>
            <div className="mt-7">
              <TowerExperienceLoader projectName={project.name} sector={project.sector} configs={project.configs} />
            </div>
            <div className="mt-4 flex flex-col gap-3 border border-line bg-mist/55 p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-sm leading-relaxed text-ink/75">
                Want the real thing? Ask KD Sure for the actual floor plans, available floors, all-in
                pricing and payment plan for {project.name}.
              </p>
              <a
                href={whatsappHref(enquiryMessage)}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary shrink-0 !min-h-[2.6rem] !text-xs"
              >
                Request actual plans <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="mt-16">
            <p className="label-mono text-azure-deep">Location</p>
            <h2 className="display-md mt-3">Where it sits.</h2>
            <div className="mt-7 grid gap-4 border border-line bg-white p-5 sm:grid-cols-[1fr_auto] sm:items-center md:p-6">
              <div>
                <p className="flex items-start gap-2 text-sm font-semibold leading-relaxed text-ink">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-azure-deep" aria-hidden="true" />
                  {project.fullLocation}
                </p>
                <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">
                  Sector shown on KD Sure&apos;s listing: {project.sector}. The map on this site uses
                  an approximate sector position; use the link for the exact pin KD Sure publishes.
                </p>
              </div>
              <a href={project.mapUrl} target="_blank" rel="noreferrer" className="btn btn-primary shrink-0">
                Open location on Google Maps <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Sticky sidebar */}
        <aside className="lg:col-span-5 xl:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-28">
            <div className="border border-line bg-white p-5 md:p-6">
              <p className="label-mono text-azure-deep">Make it real</p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.035em] text-ink">
                Get current availability and all-in pricing.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Published rates are project-level snapshots. Ask the team what is actually available
                today, on which floor, and what the final cost includes.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <a href={whatsappHref(enquiryMessage)} target="_blank" rel="noreferrer" className="btn btn-primary w-full">
                  <MessageCircle className="size-4" aria-hidden="true" />
                  WhatsApp about {project.name}
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a href={telHref()} className="btn btn-outline !min-h-[2.6rem] !px-3 !text-xs">
                    <Phone className="size-3.5" aria-hidden="true" /> Call
                  </a>
                  <a href={mailHref(`Enquiry: ${project.name}, ${project.sector}`)} className="btn btn-outline !min-h-[2.6rem] !px-3 !text-xs">
                    Email
                  </a>
                </div>
                {project.brochureUrl ? (
                  <a href={project.brochureUrl} target="_blank" rel="noreferrer" className="btn btn-outline w-full">
                    <Download className="size-4" aria-hidden="true" />
                    Open developer brochure (PDF)
                  </a>
                ) : null}
                <Link href={`/roi-calculator?project=${project.slug}`} className="btn btn-outline w-full">
                  <Calculator className="size-4" aria-hidden="true" />
                  Run the numbers in ROI studio
                </Link>
              </div>
              <p className="mt-4 text-[0.7rem] leading-relaxed text-muted">
                Brochure is hosted by KD Sure&apos;s existing site. Images and project claims belong to
                the respective developer.
              </p>
            </div>

            <div className="border border-line bg-mist/70 p-5 text-xs leading-relaxed text-muted">
              <p className="label-mono text-[0.56rem] text-azure-deep">Snapshot details</p>
              <dl className="mt-4 space-y-2.5">
                <div className="flex justify-between gap-4">
                  <dt>Sector on our list</dt>
                  <dd className="text-right font-medium text-ink">{project.sector}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Type published</dt>
                  <dd className="text-right font-medium text-ink">Apartment</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Source</dt>
                  <dd className="text-right font-medium text-ink">kdsure.com</dd>
                </div>
              </dl>
              <p className="mt-4 border-t border-line pt-3">
                Checked 29 Dec 2026. No unit-level availability, RERA number or final price was
                published with this listing, so none is shown here.
              </p>
            </div>
          </div>
        </aside>
      </section>

      {/* Related */}
      <section className="border-t border-line bg-mist/45">
        <div className="shell py-16 md:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="label-mono text-azure-deep">Keep exploring</p>
              <h2 className="display-md mt-3">More from the skyline.</h2>
            </div>
            <Link href="/projects" className="link-underline shrink-0">
              See all projects <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-9 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {related.map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}