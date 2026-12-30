import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, MapPin } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { SkylineExplorer } from "@/components/map/explorer";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Skyline map — explore Noida & Greater Noida West by sector",
  description:
    "Pick a sector, see KD Sure projects on the map, open a project card and launch the interactive tower demo.",
};

export default function ExplorePage() {
  return (
    <>
      <PageIntro
        eyebrow="Skyline map"
        title="Choose a sector. Let the map do the moving."
        lead="Six sectors, 31 projects. Pick an area, tap a pin and see the published snapshot for that project. Then open its page for the brochure, location and 3D concept tower."
      />

      <section className="shell py-10 md:py-14">
        <SkylineExplorer projects={projects} mapHeightClass="h-[420px] sm:h-[540px] lg:h-[720px]" />
        <div className="mt-4 flex flex-col gap-2 text-[0.74rem] text-muted md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl">
            Pins are approximate sector positions, not survey coordinates. Use the project&apos;s
            &ldquo;Open location on Google Maps&rdquo; link for the pin KD Sure publishes.
          </p>
          <Link href="/find" className="link-underline shrink-0 !text-xs">
            Not sure which area? Use the Fit Finder <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="border-y border-line bg-mist/55">
        <div className="shell grid gap-8 py-14 md:grid-cols-3 md:py-18">
          {[
            {
              icon: MapPin,
              step: "01",
              title: "Select an area",
              text: "The sectors are based on KD Sure's published project locations. We only map projects that actually appear on that list.",
            },
            {
              icon: Compass,
              step: "02",
              title: "Follow the pins",
              text: "Each pin opens a snapshot card with published rate, size, configuration and possession. No account is needed.",
            },
            {
              icon: ArrowUpRight,
              step: "03",
              title: "Go deeper",
              text: "Open the project for its brochure, highlights and location, then try the 3D tower and sample interior.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step}>
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center bg-ink text-white">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[0.62rem] text-azure-deep">{item.step}</span>
                </div>
                <h2 className="mt-5 font-display text-xl font-bold text-ink">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}