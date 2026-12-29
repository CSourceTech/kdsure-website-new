import type { Metadata } from "next";
import { Suspense } from "react";
import { Calculator, Info, TrendingUp } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { RoiClient } from "./roi-client";

export const metadata: Metadata = {
  title: "ROI studio — test a property or plot scenario",
  description:
    "An editable apartment and plot return model from KD Sure. Enter your own price, loan, rent, holding period and exit assumptions to see EMI, cash flow, net gain, simple ROI and XIRR.",
};

function RoiFallback() {
  return (
    <div className="grid min-h-[28rem] place-items-center border border-line bg-white">
      <div className="text-center">
        <div className="mx-auto size-8 animate-spin rounded-full border-2 border-azure/25 border-t-azure" />
        <p className="label-mono mt-3 text-azure-deep">Opening the ROI studio…</p>
      </div>
    </div>
  );
}

export default function RoiPage() {
  return (
    <>
      <PageIntro
        eyebrow="ROI studio"
        title="Your assumptions. The arithmetic. No hype."
        lead="A transparent scenario model for apartments and land. Start with a project's published entry rate or your own numbers. Change any assumption and watch the outcome — including what happens if your exit value is lower than you hoped."
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { icon: Calculator, title: "Apartment mode", text: "Loan EMI, rent, appreciation, XIRR" },
            { icon: TrendingUp, title: "Plot mode", text: "Land cost, holding, rent, exit rate" },
            { icon: Info, title: "No forecasts", text: "Every number comes from you" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-start gap-3 border border-line bg-white/70 p-3.5">
                <Icon className="mt-0.5 size-4 shrink-0 text-azure-deep" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-ink">{item.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{item.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </PageIntro>
      <section className="shell py-10 md:py-14">
        <Suspense fallback={<RoiFallback />}>
          <RoiClient />
        </Suspense>
        <p className="mt-8 max-w-4xl text-[0.74rem] leading-relaxed text-muted">
          This calculator is for education and discussion. It does not constitute investment, tax
          or legal advice, and it does not predict future prices or rents. Actual returns depend on
          the final unit price, charges, loan terms, occupancy, maintenance, taxes and the market at
          exit. For apartments, the XIRR calculation treats monthly EMIs and rent as monthly cash
          flows and the net sale proceeds as the final cash flow.
        </p>
      </section>
    </>
  );
}