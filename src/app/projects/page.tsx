import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { ProjectsBrowser } from "@/components/projects-browser";
import { whatsappHref } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Homes across Noida & Greater Noida West",
  description:
    "Explore 31 high-rise apartment projects from KD Sure's current public list across Noida and Greater Noida West. Filter by sector, BHK and project name.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Homes · 31 projects"
        title="Every project on the list, in one clear view."
        lead="Published price bands, configurations, sectors and possession dates for the projects KD Sure currently features. No inflated inventory counts — open a project for the full snapshot, brochure and tower demo."
      >
        <div className="flex flex-wrap gap-3">
          <Link href="/explore" className="btn btn-primary">
            See them on the map <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref("Hi KD Sure, I'm exploring homes in Noida / Greater Noida West and would like help narrowing down the options.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            <MessageCircle className="size-4" aria-hidden="true" /> Ask for a shortlist
          </a>
        </div>
      </PageIntro>

      <section className="shell py-12 md:py-16">
        <ProjectsBrowser />
        <p className="mt-8 max-w-3xl text-[0.74rem] leading-relaxed text-muted">
          Prices and sizes are published project-level ranges from kdsure.com and are indicative.
          They do not represent a specific unit, current availability or an all-in cost. Confirm
          floor rise, parking, GST, registration and payment plan with KD Sure before deciding.
        </p>
      </section>
    </>
  );
}