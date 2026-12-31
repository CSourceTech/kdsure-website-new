import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MessageCircle, Phone } from "lucide-react";
import { ThemeHeader } from "@/components/immersive/theme-header";
import { DotNav } from "@/components/immersive/dot-nav";
import { Reveal } from "@/components/reveal";
import { getDistrictProjects } from "@/data/showcase";
import { projects, sectors } from "@/data/projects";
import { contact, mailHref, telHref, whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About KD Sure",
  description:
    "KD Sure helps home buyers and investors make sense of high-rise projects in Noida and Greater Noida West with a skyline map, Fit Finder, ROI studio and person-to-person support.",
};

const brochures = projects.filter((p) => p.brochureUrl).length;

const services = [
  {
    n: "01",
    title: "Buying advisory",
    text: "Start with a shortlist, not a sales pitch. Fit Finder narrows the collection by budget, configuration, sector and timeline, then a conversation tests that shortlist against what is actually available on site.",
    href: "/find",
    cta: "Open Fit Finder",
  },
  {
    n: "02",
    title: "Investment review",
    text: "The ROI studio lays out EMI, rent, holding costs and exit assumptions so you can see the arithmetic behind a purchase — and question it. It is a calculation from your inputs, never a promise of returns.",
    href: "/roi-calculator",
    cta: "Open ROI studio",
  },
  {
    n: "03",
    title: "Skyline research",
    text: "Pick sectors on the skyline map, compare what rises there and understand how each address sits against the Noida–Greater Noida West corridor before you commit to a day of site visits.",
    href: "/explore",
    cta: "Open skyline map",
  },
  {
    n: "04",
    title: "Ongoing advisory",
    text: "From the first question to the handover checklist, KD Sure stays a phone call away — by WhatsApp, phone or email — and tells you plainly what is verified and what still needs confirming.",
    href: "/contact",
    cta: "Talk to KD Sure",
  },
];

const principles = [
  {
    n: "01",
    title: "Location before listing",
    text: "Start with the sectors that work for your commute, schools and budget, then look at what rises there.",
  },
  {
    n: "02",
    title: "Show the assumption",
    text: "Published prices are ranges. Matches and returns are calculations from stated inputs, not promises.",
  },
  {
    n: "03",
    title: "Hand over to a human",
    text: "The tools narrow the list. A conversation confirms availability, all-in cost and what to see on site.",
  },
];

const limits: Array<[string, string]> = [
  [
    "Invent a plot inventory",
    "KD Sure's public list is apartments. The plot path collects a real brief and tells you honestly that plot listings aren't live yet.",
  ],
  [
    "Show fake floor availability",
    "The 3D tower is labelled as a concept. We don't mark units green or red without a verified inventory feed from KD Sure.",
  ],
  [
    "Call ranges a final price",
    "Area × rate gives an indicative ticket, not a quotation. Floor rise, parking, GST, registration and other charges need confirmation.",
  ],
  [
    "Promise returns",
    "The ROI studio uses your inputs. It does not forecast appreciation, guarantee rent or give investment advice.",
  ],
  [
    "Claim to be the developer",
    "We are a property advisory platform. Project images, names and claims belong to their respective developers.",
  ],
];

export default function AboutPage() {
  const featureImage = getDistrictProjects()[1]?.images[0] ?? projects[0].images[0];

  return (
    <div className="pinstripe font-jost min-h-screen bg-white text-ink">
      <ThemeHeader tone="light" ctaLabel="Talk to KD Sure" ctaHref="/contact" />
      <DotNav />

      {/* Hero */}
      <section id="about" className="relative scroll-mt-20 border-b border-black/10 md:scroll-mt-24">
        <div className="shell grid gap-10 pb-12 pt-8 md:gap-12 md:pb-24 md:pt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-9">
            <p className="theme-kicker text-stone">About KD Sure</p>
            <h1 className="mt-4 max-w-5xl font-jost text-[clamp(2.35rem,11vw,7.6rem)] font-[300] leading-[0.94] tracking-[-0.05em] text-ink md:mt-6 md:leading-[0.9] md:tracking-[-0.055em]">
              A clearer way to read the{" "}
              <span className="serif-accent font-normal">skyline.</span>
            </h1>
            <p className="mt-6 max-w-2xl font-jost text-[1.02rem] leading-relaxed text-ink/70 md:mt-8 md:text-[1.2rem]">
              KD Sure helps buyers and investors compare high-rise homes across Noida and Greater
              Noida West. This site turns the {projects.length} apartment projects KD Sure already
              publishes into a map, a guided shortlist and a set of tools you can question.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-9 md:gap-4">
              <Link href="/find" className="bracket-btn w-full px-7 py-4 text-sm sm:w-auto">
                Find my fit <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappHref(
                  "Hi KD Sure, I'd like to understand how you can help with my property search.",
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-jost text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-white sm:w-auto"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> Talk to KD Sure
              </a>
            </div>
          </Reveal>

          <div className="hidden lg:col-span-3 lg:flex lg:flex-col lg:justify-end">
            <p className="theme-kicker text-stone">On this page</p>
            <ol className="mt-4 space-y-3 border-l border-black/12 pl-5 font-jost text-sm text-ink/65">
              {[
                ["#about", "About"],
                ["#services", "Services"],
                ["#approach", "Approach"],
                ["#limits", "Limits"],
                ["#contact", "Contact"],
              ].map(([href, label], index) => (
                <li key={href} className="relative">
                  <span className="absolute -left-[1.34rem] top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-ink" />
                  <a href={href} className="inline-flex items-baseline gap-3 transition-colors hover:text-ink">
                    <span className="font-jost text-[0.65rem] tracking-[0.2em] text-stone">
                      0{index + 1}
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Stat band */}
        <div className="border-t border-black/10">
          <div className="shell grid grid-cols-2 gap-x-8 gap-y-8 py-10 md:grid-cols-4 md:py-12">
            {[
              [String(projects.length), "Published residences"],
              [String(sectors.length), "Sectors in the collection"],
              [String(brochures), "Developer brochures linked"],
              ["5", "Questions in Fit Finder"],
            ].map(([value, label], index) => (
              <Reveal key={label} delay={index * 80}>
                <p className="font-jost text-[clamp(2.4rem,4.6vw,3.8rem)] font-light leading-none tracking-[-0.05em] text-ink">
                  {value}
                </p>
                <p className="mt-3 font-jost text-xs uppercase tracking-[0.18em] text-stone">
                  {label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 border-b border-black/10 md:scroll-mt-24">
        <div className="shell py-14 md:py-24">
          <Reveal className="grid gap-5 md:grid-cols-12 md:items-end md:gap-6">
            <div className="md:col-span-7">
              <p className="theme-kicker text-stone">What we do</p>
              <h2 className="mt-3 font-jost text-[clamp(1.95rem,8.4vw,4.2rem)] font-light leading-[1] tracking-[-0.045em] text-ink md:mt-4 md:leading-[0.98]">
                Four ways we make the search{" "}
                <span className="serif-accent font-normal">less noisy.</span>
              </h2>
            </div>
            <p className="font-jost text-[0.95rem] leading-relaxed text-ink/60 md:col-span-5 md:pb-2 md:text-sm">
              KD Sure is a property advisory platform, not a developer. Every tool on this site
              exists to make a real conversation with the team more useful.
            </p>
          </Reveal>

          <div className="mt-9 border-t border-black/12 md:mt-12">
            {services.map((service, index) => (
              <Reveal key={service.n} delay={index * 80}>
                <Link
                  href={service.href}
                  className="group grid gap-4 border-b border-black/12 py-8 transition-colors hover:bg-white/70 md:grid-cols-12 md:gap-6 md:py-10"
                >
                <span className="font-jost text-xs tracking-[0.24em] text-stone md:col-span-1 md:pt-2">
                  {service.n}
                </span>
                <h3 className="font-jost text-[1.9rem] font-light leading-[1.02] tracking-[-0.035em] text-ink md:col-span-4 md:text-[2.3rem]">
                  {service.title}
                </h3>
                <p className="font-jost text-[0.98rem] leading-relaxed text-ink/65 md:col-span-5">
                  {service.text}
                </p>
                <span className="inline-flex items-center gap-2 font-jost text-sm font-medium text-ink md:col-span-2 md:justify-end md:pt-1.5">
                  {service.cta}
                  <span className="grid size-8 place-items-center rounded-full border border-ink/20 transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-white">
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </span>
                </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="scroll-mt-20 border-b border-black/10 md:scroll-mt-24">
        <div className="shell py-14 md:py-24">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-5">
              <p className="theme-kicker text-stone">How we built it</p>
              <h2 className="mt-3 font-jost text-[clamp(1.95rem,8.4vw,3.9rem)] font-light leading-[1] tracking-[-0.045em] text-ink md:mt-4 md:leading-[0.98]">
                A tool for the search,{" "}
                <span className="serif-accent font-normal">a person for the decision.</span>
              </h2>
              <div className="mt-5 max-w-lg space-y-4 font-jost text-[0.98rem] leading-relaxed text-ink/70 md:mt-6 md:text-[1.02rem]">
                <p>
                  The public KD Sure website lists {projects.length} apartment projects, with
                  published prices, sizes, configurations, possession dates and {brochures} linked
                  brochures. That is a lot of useful information — and a lot to hold in your head
                  while comparing sectors.
                </p>
                <p>
                  This site gives that information a geography and a guide. Pick your area on the
                  map. Answer five questions. See the arithmetic behind a return. Open a project and
                  walk through a concept tower to understand how floor selection and unit layouts
                  could work on a real development.
                </p>
                <p>
                  We are an advisory platform, not a developer. The projects, images and claims
                  belong to their respective developers, and KD Sure helps you shortlist and ask
                  better questions before you visit.
                </p>
              </div>
              <Link href="/projects" className="bracket-btn mt-8 px-6 py-3.5 text-sm">
                Browse the collection <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={120}>
              <div className="relative overflow-hidden rounded-[1.5rem] bg-[#dfe7ee]">
                <div className="relative aspect-[4/3] md:aspect-[16/11]">
                  <Image
                    src={featureImage}
                    alt="A high-rise residential project from the KD Sure public list"
                    fill
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1420]/80 via-transparent to-transparent" />
                </div>
                <div className="absolute inset-x-6 bottom-6 flex flex-wrap items-end justify-between gap-4 text-white md:inset-x-8 md:bottom-8">
                  <div>
                    <p className="font-jost text-[0.62rem] uppercase tracking-[0.24em] text-white/65">
                      On the skyline today
                    </p>
                    <p className="mt-1.5 font-jost text-3xl font-light tracking-[-0.03em] md:text-4xl">
                      {projects.length} residences · {sectors.length} sectors
                    </p>
                  </div>
                  <Link
                    href="/#collection"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-jost text-sm font-medium text-ink transition-colors hover:bg-[#fff3df]"
                  >
                    See the collection <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid border-t border-black/12 md:grid-cols-3">
            {principles.map((item, index) => (
              <Reveal
                key={item.n}
                delay={index * 100}
                className="border-b border-black/12 py-8 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <p className="theme-kicker text-stone">{item.n}</p>
                <h3 className="mt-5 font-jost text-2xl font-light leading-tight tracking-[-0.03em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 font-jost text-[0.98rem] leading-relaxed text-ink/65">
                  {item.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Limits */}
      <section id="limits" className="scroll-mt-20 border-b border-black/10 md:scroll-mt-24">
        <div className="shell grid gap-8 py-14 md:py-24 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="theme-kicker text-stone">Straight answers</p>
              <h2 className="mt-3 font-jost text-[clamp(2rem,8.8vw,4rem)] font-light leading-[0.98] tracking-[-0.05em] text-ink md:mt-4 md:leading-[0.95]">
                What we <span className="serif-accent font-normal">won&apos;t</span> do.
              </h2>
              <p className="mt-4 max-w-sm font-jost text-[0.98rem] leading-relaxed text-ink/65 md:mt-5 md:text-[1.02rem]">
                A useful property site earns trust by being clear about its limits. These are ours.
              </p>
            </div>
          </Reveal>
          <div className="lg:col-span-8">
            <div className="border-t border-black/12">
              {limits.map(([title, text], index) => (
                <Reveal
                  key={title}
                  delay={index * 70}
                  className="grid grid-cols-[2.75rem_1fr] gap-4 border-b border-black/12 py-5 md:grid-cols-[3.5rem_1fr] md:gap-6 md:py-7"
                >
                  <span className="font-jost text-xs tracking-[0.22em] text-stone md:pt-1.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-jost text-xl font-normal tracking-[-0.02em] text-ink md:text-2xl">
                      {title}
                    </h3>
                    <p className="mt-2 max-w-2xl font-jost text-[0.95rem] leading-relaxed text-ink/60 md:text-[0.98rem]">
                      {text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 md:scroll-mt-24">
        <Reveal className="shell py-16 text-center md:py-28">
          <p className="theme-kicker text-stone">Your next address</p>
          <h2 className="mx-auto mt-4 max-w-4xl font-jost text-[clamp(2.15rem,9.6vw,5.6rem)] font-[300] leading-[0.98] tracking-[-0.05em] text-ink md:mt-5 md:leading-[0.94]">
            Let&apos;s read your skyline{" "}
            <span className="serif-accent font-normal">together.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-jost text-[0.98rem] leading-relaxed text-ink/65 md:mt-6 md:text-[1.05rem]">
            Skip the tools and talk to a person, or start with the Fit Finder and bring us your
            shortlist.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 md:mt-9">
            <Link href="/find" className="bracket-btn w-full px-7 py-4 text-sm sm:w-auto">
              Find my fit <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappHref("Hi KD Sure, I'd like to understand how you can help with my property search.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 font-jost text-sm font-medium text-white transition-colors hover:bg-[#26251f] sm:w-auto"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> Talk on WhatsApp
            </a>
          </div>

          <div className="mx-auto mt-14 grid max-w-3xl gap-4 border-t border-black/12 pt-8 text-left font-jost text-sm sm:grid-cols-3">
            <a href={telHref()} className="group">
              <p className="flex items-center gap-2 font-jost text-[0.62rem] uppercase tracking-[0.2em] text-stone">
                <Phone className="size-3.5" aria-hidden="true" /> Call
              </p>
              <p className="mt-2 text-ink transition-colors group-hover:text-stone">
                {contact.phoneDisplay}
              </p>
            </a>
            <a href={mailHref()} className="group">
              <p className="font-jost text-[0.62rem] uppercase tracking-[0.2em] text-stone">Email</p>
              <p className="mt-2 break-all text-ink transition-colors group-hover:text-stone">
                {contact.email}
              </p>
            </a>
            <div>
              <p className="font-jost text-[0.62rem] uppercase tracking-[0.2em] text-stone">Where</p>
              <p className="mt-2 text-ink">{contact.location}</p>
            </div>
          </div>

          <p className="mx-auto mt-10 flex max-w-xl items-start justify-center gap-2 font-jost text-xs leading-relaxed text-stone">
            <Check className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            Contact details are as published on kdsure.com. KD Sure is a property advisory
            platform; project names, images and claims belong to their respective developers.
          </p>
        </Reveal>
      </section>
    </div>
  );
}
