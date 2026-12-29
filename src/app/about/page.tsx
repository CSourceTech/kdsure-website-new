import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, Check, Compass, Eye, MessageCircle, X } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { Reveal } from "@/components/reveal";
import { projects, sectors } from "@/data/projects";
import { contact, mailHref, telHref, whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About KD Sure",
  description:
    "KD Sure helps home buyers and investors make sense of high-rise projects in Noida and Greater Noida West with a skyline map, Fit Finder, ROI studio and person-to-person support.",
};

const brochures = projects.filter((p) => p.brochureUrl).length;

const principles = [
  {
    icon: Compass,
    title: "Location before listing",
    text: "Start with the sectors that work for your commute, schools and budget, then look at what rises there.",
  },
  {
    icon: Eye,
    title: "Show the assumption",
    text: "Published prices are ranges. Matches and returns are calculations from stated inputs, not promises.",
  },
  {
    icon: MessageCircle,
    title: "Hand over to a human",
    text: "The tools narrow the list. A conversation confirms availability, all-in cost and what to see on site.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About KD Sure"
        title="A clearer way to read the skyline."
        lead="KD Sure helps buyers and investors compare high-rise homes across Noida and Greater Noida West. This site turns the projects KD Sure already publishes into a map, a guided shortlist and a set of tools you can question."
      />

      <section className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <p className="label-mono text-azure-deep">Why this exists</p>
          <h2 className="display-lg mt-4 max-w-2xl">Property search should feel like a view, not a spreadsheet.</h2>
          <div className="mt-7 max-w-2xl space-y-4 text-base leading-relaxed text-muted">
            <p>
              The public KD Sure website lists {projects.length} apartment projects, with published
              prices, sizes, configurations, possession dates and {brochures} linked brochures. That
              is a lot of useful information — and a lot to hold in your head while comparing
              sectors.
            </p>
            <p>
              This site gives that information a geography and a guide. Pick your area on the map.
              Answer five questions. See the arithmetic behind a return. Open a project and walk
              through a concept tower to understand how floor selection and unit layouts could work
              on a real development.
            </p>
            <p>
              We are an advisory platform, not a developer. The projects, images and claims belong to
              their respective developers, and KD Sure helps you shortlist and ask better questions
              before you visit.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/find" className="btn btn-primary">
              Try the Fit Finder <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <a href={whatsappHref("Hi KD Sure, I'd like to understand how you can help with my property search.")} target="_blank" rel="noreferrer" className="btn btn-outline">
              <MessageCircle className="size-4" aria-hidden="true" /> Talk to KD Sure
            </a>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={100}>
          <div className="relative overflow-hidden border border-line bg-ink p-3">
            <div className="relative aspect-[4/5] overflow-hidden bg-skysoft">
              <Image
                src={projects[7]?.images[0] ?? projects[0].images[0]}
                alt="A high-rise residential project from the KD Sure public list"
                fill
                sizes="(min-width: 1024px) 35vw, 92vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            </div>
            <div className="absolute inset-x-6 bottom-6 text-white">
              <p className="label-mono text-[0.56rem] text-sky-200">On the skyline today</p>
              <p className="mt-2 font-display text-3xl font-bold tracking-[-0.045em]">{projects.length} projects</p>
              <p className="mt-1 text-sm text-white/65">across {sectors.length} sectors on KD Sure&apos;s public list</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-line bg-mist/55">
        <div className="shell py-16 md:py-24">
          <Reveal>
            <p className="label-mono text-azure-deep">How we built it</p>
            <h2 className="display-lg mt-4 max-w-3xl">Three ideas hold the whole experience together.</h2>
          </Reveal>
          <div className="mt-11 grid gap-6 md:grid-cols-3">
            {principles.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 80}>
                  <div className="h-full border border-line bg-white p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center bg-ink text-white">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[0.62rem] text-muted">0{index + 1}</span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-ink">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="shell grid gap-10 py-16 md:py-24 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="label-mono text-azure-deep">Straight answers</p>
          <h2 className="display-lg mt-4">What we won&apos;t do.</h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            A useful property site earns trust by being clear about its limits. These are ours.
          </p>
        </Reveal>
        <div className="lg:col-span-7">
          {[
            ["Invent a plot inventory", "KD Sure's public list is apartments. The plot path collects a real brief and tells you honestly that listings aren't live yet."],
            ["Show fake floor availability", "The 3D tower is labelled as a concept. We don't mark units green or red without a verified inventory feed from KD Sure."],
            ["Call ranges a final price", "Area × rate gives an indicative ticket, not a quotation. Floor rise, parking, GST, registration and other charges need confirmation."],
            ["Promise returns", "The ROI studio uses your inputs. It does not forecast appreciation, guarantee rent or give investment advice."],
            ["Claim to be the developer", "We are a property advisory platform. Project images, names and claims belong to their developers."],
          ].map(([title, text], index) => (
            <Reveal key={title} delay={index * 50}>
              <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-t border-ink/15 py-5 last:border-b">
                <span className="mt-0.5 grid size-7 place-items-center border border-line bg-white text-ink/50">
                  <X className="size-3.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink md:text-xl">{title}</h3>
                  <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="shell grid gap-8 py-14 md:grid-cols-12 md:items-center md:py-16">
          <div className="md:col-span-7">
            <p className="label-mono text-sky-300">Published contact details</p>
            <h2 className="display-md mt-3 !text-white">Prefer to skip the tools and talk?</h2>
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/75">
              <a href={telHref()} className="hover:text-white">{contact.phoneDisplay}</a>
              <a href={mailHref()} className="break-all hover:text-white">{contact.email}</a>
              <span>{contact.location}</span>
            </div>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5 md:items-end">
            <Link href="/contact" className="btn btn-light w-full sm:w-auto">
              <Building2 className="size-4 text-azure-deep" aria-hidden="true" /> Contact KD Sure
            </Link>
            <p className="flex items-center gap-2 text-xs text-white/45">
              <Check className="size-3.5" aria-hidden="true" /> Contact details are as published on kdsure.com
            </p>
          </div>
        </div>
      </section>
    </>
  );
}