import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calculator,
  Check,
  Compass,
  Home as HomeIcon,
  Layers,
  MapPin,
  MessageCircle,
  Play,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { SkylineExplorer } from "@/components/map/explorer";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHead } from "@/components/page-intro";
import { SkylineHero } from "@/components/three/skyline-hero";
import { featuredProjects, projects, sectors } from "@/data/projects";
import { whatsappHref } from "@/lib/contact";

const liveBrochures = projects.filter((p) => p.brochureUrl).length;
const flagship = projects.find((p) => p.slug === "irish-platinum") ?? projects[0];

const faqs = [
  {
    q: "Is this a live property portal?",
    a: "It is a guided discovery layer for KD Sure's current project list. Projects, prices, sizes and possession dates are a snapshot of what KD Sure publishes on kdsure.com. Unit-level availability and final pricing must be confirmed by the team.",
  },
  {
    q: "What does the 3D tower show?",
    a: "It is a representative concept demo showing how a floor selector, unit cutaway and sample apartment interior work. It does not show any specific project's sanctioned floor count, plans, views or availability. Real plans come from the developer and KD Sure.",
  },
  {
    q: "How are prices calculated in the Fit Finder and ROI studio?",
    a: "Indicative ticket ranges multiply the published size range by the published rate per sq ft. They exclude floor rise, parking, GST, registration, maintenance and other charges unless you add them. The ROI studio uses only the assumptions you enter.",
  },
  {
    q: "Can KD Sure help me find a plot today?",
    a: "The public KD Sure list currently contains apartment projects, so we have not invented a plot inventory. Send a plot brief through the Fit Finder and the team will tell you what it can verify, or advise you honestly if nothing fits.",
  },
  {
    q: "Are you the developer?",
    a: "No. Project names, images, brochures and claims belong to the respective developers. KD Sure helps you compare and shortlist, and the final purchase is always with the developer or owner on their terms.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-skysoft">
        <SkylineHero />
        <div className="shell pointer-events-none relative z-10 flex flex-1 flex-col justify-center pb-14 pt-32 md:pb-20 md:pt-36">
          <p className="hero-rise label-mono flex items-center gap-3 text-ink/70">
            <span className="h-px w-10 bg-ink/45" aria-hidden="true" />
            Noida · Greater Noida West
          </p>
          <h1 className="hero-rise display-xl mt-6 max-w-[58rem]" style={{ animationDelay: "90ms" }}>
            Find your place
            <br />
            <span className="text-azure-deep">above Noida.</span>
          </h1>
          <div
            className="hero-rise mt-8 flex max-w-5xl flex-col gap-7 lg:flex-row lg:items-end lg:justify-between"
            style={{ animationDelay: "180ms" }}
          >
            <p className="max-w-xl text-base leading-relaxed text-ink/80 md:text-lg">
              Explore high-rise homes across the Noida skyline, find the ones that fit your life and
              your budget, then step inside a concept tower before you book a site visit.
            </p>
            <div className="pointer-events-auto flex flex-col gap-3 sm:flex-row">
              <Link href="/find" className="btn btn-primary">
                Find my fit <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/explore" className="btn btn-outline">
                <MapPin className="size-4 text-azure-deep" aria-hidden="true" />
                Open the skyline map
              </Link>
            </div>
          </div>

          <dl
            className="hero-rise pointer-events-auto mt-10 grid max-w-3xl grid-cols-3 gap-3 border-t border-ink/15 pt-6 sm:gap-8 md:mt-14"
            style={{ animationDelay: "280ms" }}
          >
            <div>
              <dt className="label-mono text-[0.58rem] text-ink/55">Projects on the map</dt>
              <dd className="mt-1.5 font-display text-2xl font-bold tracking-[-0.04em] text-ink md:text-3xl">
                {projects.length}
              </dd>
            </div>
            <div>
              <dt className="label-mono text-[0.58rem] text-ink/55">Sectors in focus</dt>
              <dd className="mt-1.5 font-display text-2xl font-bold tracking-[-0.04em] text-ink md:text-3xl">
                {sectors.length}
              </dd>
            </div>
            <div>
              <dt className="label-mono text-[0.58rem] text-ink/55">Brochures linked</dt>
              <dd className="mt-1.5 font-display text-2xl font-bold tracking-[-0.04em] text-ink md:text-3xl">
                {liveBrochures}
              </dd>
            </div>
          </dl>
        </div>

        <div className="shell relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 py-4 text-[0.72rem] text-ink/60">
          <span className="inline-flex items-center gap-2">
            <Sparkles className="size-3.5 text-azure-deep" aria-hidden="true" />
            Move your cursor — the skyline follows
          </span>
          <span className="label-mono hidden text-[0.56rem] sm:block">
            Project snapshot · 29 Dec 2026
          </span>
        </div>
      </section>

      {/* Fit Finder teaser */}
      <section className="shell py-20 md:py-28">
        <Reveal>
          <SectionHead
            no="01"
            eyebrow="Fit Finder"
            title="Start with your life, not a listing."
            lead="Most property search starts with whatever is being advertised. Ours starts with you: how you want to live, what you can comfortably spend and when you need the keys."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {[
            {
              icon: HomeIcon,
              title: "A home to live in",
              text: "Budget, BHK, sector and possession window — matched against published project facts.",
              href: "/find",
              cta: "Find a home",
            },
            {
              icon: TrendingUp,
              title: "An investment to test",
              text: "Shortlist on the same brief, then take any project's published rate into the ROI studio.",
              href: "/find?path=invest",
              cta: "Start with a brief",
            },
            {
              icon: Compass,
              title: "A plot or land parcel",
              text: "Share what you need. Live plot listings are not published yet, so we won't invent any.",
              href: "/find?path=plot",
              cta: "Share a plot brief",
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 90}>
                <Link
                  href={item.href}
                  className="group flex h-full flex-col border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-azure/50 hover:shadow-[0_28px_60px_-38px_rgba(10,65,100,0.45)] md:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center bg-ink text-white transition-colors group-hover:bg-azure">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.62rem] text-muted">0{index + 1}</span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-bold tracking-[-0.035em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-bold text-azure-deep">
                    {item.cta}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8 flex flex-col items-start justify-between gap-5 border border-line bg-mist/55 p-5 sm:flex-row sm:items-center md:p-6">
          <div className="flex items-start gap-3">
            <Layers className="mt-0.5 size-5 shrink-0 text-azure-deep" aria-hidden="true" />
            <p className="max-w-2xl text-sm leading-relaxed text-ink/75">
              Five short questions. A ranked shortlist with plain-language reasons. No &ldquo;98%
              match&rdquo; scores, no invented availability — only projects that fit the brief you give us.
            </p>
          </div>
          <Link href="/find" className="btn btn-primary shrink-0">
            Open the Fit Finder <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </section>

      {/* Skyline map */}
      <section className="border-y border-line bg-[linear-gradient(180deg,#f3fbff_0%,#e7f6ff_100%)] py-20 md:py-28">
        <div className="shell">
          <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead
              no="02"
              eyebrow="The skyline, mapped"
              title="Pick a sector. See what rises there."
              lead="Select an area and the map moves with you. Tap a pin for the published price band, configurations and possession date, then open the project or step into the tower demo."
            />
            <Link href="/explore" className="link-underline shrink-0">
              Open full-screen explorer <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal className="mt-10">
            <SkylineExplorer projects={projects} mapHeightClass="h-[560px] lg:h-[640px]" />
          </Reveal>
          <p className="mt-3 text-[0.72rem] text-muted">
            Pins are approximate sector positions from KD Sure&apos;s published locations, not survey
            coordinates. Every project card links to the official map pin shared by KD Sure.
          </p>
        </div>
      </section>

      {/* Featured projects */}
      <section className="shell py-20 md:py-28">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead
            no="03"
            eyebrow="In focus"
            title="Six addresses worth a closer look."
            lead="A mix of pre-launch, under-construction and ready-to-move projects from KD Sure's current public list."
          />
          <Link href="/projects" className="link-underline shrink-0">
            See all {projects.length} projects <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug} delay={(index % 3) * 80}>
              <ProjectCard project={project} priority={index < 3} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tower experience feature */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="pointer-events-none absolute -left-24 top-0 size-[34rem] rounded-full bg-azure/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 size-[28rem] rounded-full bg-sky-400/15 blur-3xl" />
        <div className="shell relative grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-6">
            <SectionHead
              no="04"
              light
              eyebrow="The tower, in 3D"
              title="Pick a floor. Open it up. Step inside."
              lead="Our flagship project page carries an interactive concept tower. Orbit the building, select any of the 24 demo floors, watch the floor cutaway reveal the unit layout, then walk into a sample 3 BHK. Open the curtains and the skyline comes to you."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                "Clickable floors and floor cutaway",
                "Three guided interior views",
                "Working curtains and city backdrop",
                "Built for mouse, touch and keyboard",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/75">
                  <Check className="mt-0.5 size-4 shrink-0 text-sky-300" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={`/projects/${flagship.slug}#tower`} className="btn btn-light">
                <Play className="size-4 text-azure-deep" aria-hidden="true" />
                Launch the tower demo
              </Link>
              <a
                href={whatsappHref(
                  "Hi KD Sure, I explored the 3D tower experience and would like to understand how it can show my project's real floors and plans.",
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline-light"
              >
                Ask about real floor plans
              </a>
            </div>
            <p className="mt-5 text-[0.72rem] leading-relaxed text-white/45">
              24 floors, unit positions and interiors are a representative concept, not any
              project&apos;s sanctioned plan or availability. The demo is attached to {flagship.name}{" "}
              for context; real plans are shared by the team.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={120}>
            <div className="relative mx-auto max-w-xl">
              <div className="relative aspect-[4/3] overflow-hidden border border-white/15 bg-skysoft">
                <Image
                  src={flagship.images[1] ?? flagship.images[0]}
                  alt={`${flagship.name} project visual used beside the 3D tower demo`}
                  fill
                  sizes="(min-width: 1024px) 45vw, 92vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                <div className="absolute left-5 top-5 inline-flex items-center gap-2 bg-white/92 px-3 py-2 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-ink backdrop-blur">
                  <Building2 className="size-3.5 text-azure-deep" aria-hidden="true" />
                  {flagship.name} · {flagship.sector}
                </div>
              </div>
              <div className="glass-dark float-slow absolute -bottom-8 -left-3 w-64 p-4 sm:-left-8 sm:w-72">
                <p className="label-mono text-[0.56rem] text-sky-200">Demo tower · select a floor</p>
                <div className="mt-3 space-y-1.5">
                  {[24, 23, 22, 21, 20].map((floor, i) => (
                    <div
                      key={floor}
                      className={`flex items-center justify-between border px-2.5 py-1.5 font-mono text-[0.62rem] ${
                        i === 2
                          ? "border-sky-300 bg-sky-400/20 text-white"
                          : "border-white/10 bg-white/5 text-white/55"
                      }`}
                    >
                      <span>Floor {floor}</span>
                      <span>{i === 2 ? "Open cutaway" : "3 / 4 BHK"}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[0.68rem] text-white/60">
                  Selected floor slides out, the floors above ghost away, and the sample home opens.
                </p>
              </div>
              <div className="absolute -right-2 -top-5 hidden border border-white/15 bg-white/95 px-3 py-2 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-ink shadow-lg sm:block">
                <span className="mr-2 inline-block size-1.5 animate-pulse rounded-full bg-azure" />
                Interactive concept
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ROI studio teaser */}
      <section className="shell py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <SectionHead
              no="05"
              eyebrow="ROI studio"
              title="Test the numbers before you fall for the balcony."
              lead="A clear, editable model for homes and land. Start with a project's published rate or from scratch, change any assumption, and see the result — including how sensitive it is to your exit value."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/roi-calculator" className="btn btn-primary">
                <Calculator className="size-4" aria-hidden="true" />
                Open the ROI studio
              </Link>
              <Link href={`/roi-calculator?project=${flagship.slug}`} className="btn btn-outline">
                Try with {flagship.name}
              </Link>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <div className="relative overflow-hidden border border-line bg-white p-5 md:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="label-mono text-azure-deep">Illustrative apartment scenario</p>
                  <p className="mt-1 text-sm text-muted">
                    ₹1.83 Cr home · 20% down · 5-year hold. Sample inputs, editable in the studio.
                  </p>
                </div>
                <span className="hidden bg-skysoft px-2.5 py-1.5 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-azure-deep sm:block">
                  5-year hold
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Simple ROI", value: "+13.7%", tone: "text-ink" },
                  { label: "XIRR p.a.", value: "+4.3%", tone: "text-azure-deep" },
                  { label: "Rental yield", value: "+2.9%", tone: "text-ink" },
                ].map((tile) => (
                  <div key={tile.label} className="border border-line bg-mist/40 p-4">
                    <p className="label-mono text-[0.56rem] text-muted">{tile.label}</p>
                    <p className={`mt-2 font-display text-3xl font-bold tracking-[-0.04em] ${tile.tone}`}>
                      {tile.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-5 grid gap-4 border-t border-line pt-5 sm:grid-cols-3">
                {[
                  ["You enter", "Area, rate, loan, rent, years"],
                  ["You see", "EMI, cash flow, ROI, XIRR"],
                  ["Never assumed", "Guaranteed appreciation"],
                ].map(([title, text]) => (
                  <div key={title}>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.1em] text-azure-deep">{title}</p>
                    <p className="mt-1.5 text-sm text-ink/75">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-mist/60">
        <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHead
              no="06"
              eyebrow="How KD Sure works"
              title="Digital clarity. Human follow-through."
              lead="The website helps you narrow the skyline. A person helps you confirm what is real, what is available and what it costs."
            />
            <a
              href={whatsappHref("Hi KD Sure, I'd like help shortlisting a home in Noida or Greater Noida West.")}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary mt-8"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Talk to KD Sure
            </a>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            {[
              {
                n: "01",
                title: "Tell us what matters",
                text: "Use the Fit Finder or talk to us. Budget, configuration, sector and timing are enough to begin.",
              },
              {
                n: "02",
                title: "Compare a short list, not 31 tabs",
                text: "We separate published facts from what still needs confirming: current inventory, floor rise, parking, charges and payment plan.",
              },
              {
                n: "03",
                title: "Visit with context",
                text: "Before a site visit, you know which tower and floor you want to see, why it fits and what questions to ask.",
              },
            ].map((step, index) => (
              <Reveal key={step.n} delay={index * 80}>
                <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 border-t border-ink/15 py-6 last:border-b last:border-ink/15 md:py-7">
                  <span className="font-mono text-xs text-azure-deep">{step.n}</span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink md:text-2xl">{step.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <p className="mt-5 text-[0.72rem] leading-relaxed text-muted">
              We are an advisory platform, not the developer. Project facts and images are published
              by their respective developers. Always verify RERA registration and sanctioned plans.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="shell py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHead no="07" eyebrow="Good to know" title="Before you explore." />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqs.map((faq) => (
              <details key={faq.q} className="border-t border-ink/15 last:border-b">
                <summary className="flex items-start justify-between gap-6 py-5 font-display text-lg font-bold text-ink md:text-xl">
                  {faq.q}
                  <span className="faq-plus mt-1 grid size-6 shrink-0 place-items-center border border-line text-azure-deep transition-transform duration-300">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-sm leading-relaxed text-muted">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-azure text-white">
        <div className="pointer-events-none absolute -right-20 -top-36 size-[32rem] rounded-full bg-white/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/4 size-[28rem] rounded-full bg-ink/15 blur-3xl" />
        <div className="shell relative flex flex-col gap-8 py-16 md:flex-row md:items-end md:justify-between md:py-20">
          <div className="max-w-3xl">
            <p className="label-mono text-white/75">Your next move</p>
            <h2 className="display-lg mt-4 !text-white">
              The skyline is big. Your shortlist doesn&apos;t have to be.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80">
              Tell us what you need, or start with the map. We&apos;ll help you narrow it down to
              places worth your weekend.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href="/find" className="btn btn-light">
              Find my fit <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/contact" className="btn btn-outline-light">
              Contact KD Sure
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}