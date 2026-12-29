import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { FindClient } from "./find-client";

export const metadata: Metadata = {
  title: "Fit Finder — find the home that fits your brief",
  description:
    "Tell KD Sure what you need: budget, configuration, sector and timeline. See a ranked shortlist from the published Noida and Greater Noida West project snapshot, with plain-language reasons.",
};

function FinderFallback() {
  return (
    <div className="grid min-h-[24rem] place-items-center border border-line bg-white">
      <div className="text-center">
        <div className="mx-auto size-8 animate-spin rounded-full border-2 border-azure/25 border-t-azure" />
        <p className="label-mono mt-3 text-azure-deep">Loading the Fit Finder…</p>
      </div>
    </div>
  );
}

export default function FindPage() {
  return (
    <>
      <PageIntro
        eyebrow="Fit Finder"
        title="Five choices. A shortlist with reasons."
        lead="Start with how you want to live or invest. We match your brief against the 31-project snapshot KD Sure publishes, relax preferences transparently when needed, and hand the brief to a person when you're ready."
      />
      <section className="shell py-10 md:py-14">
        <Suspense fallback={<FinderFallback />}>
          <FindClient />
        </Suspense>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl text-[0.74rem] leading-relaxed text-muted">
            The Fit Finder is a rule-based guide over published project-level facts, not a live
            inventory or valuation. Indicative ticket ranges multiply the published size range by
            the published rate per sq ft and exclude other charges.
          </p>
          <Link href="/roi-calculator" className="link-underline shrink-0 !text-xs">
            Test the numbers next <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}