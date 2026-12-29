"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Calculator, Info, TrendingUp } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/projects";
import {
  apartmentExitScenarios,
  calculateApartment,
  calculatePlot,
  formatInr,
  formatPct,
  plotExitScenarios,
  type ApartmentInputs,
  type PlotInputs,
} from "@/lib/roi";

type Props = { initialSlug?: string };

const DEFAULT_APARTMENT: ApartmentInputs = {
  areaSqft: 1925,
  ratePerSqft: 9520,
  downPaymentPct: 20,
  annualInterestPct: 8.5,
  tenureYears: 20,
  acquisitionCostPct: 7,
  monthlyRent: 45000,
  holdingYears: 5,
  annualAppreciationPct: 6,
};

const DEFAULT_PLOT: PlotInputs = {
  areaSqYd: 500,
  ratePerSqYd: 30000,
  acquisitionCostPct: 7,
  annualHoldingCost: 60000,
  holdingYears: 5,
  annualRent: 0,
  exitRatePerSqYd: 37500,
};

function NumberField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  hint,
  step = 1,
  min = 0,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  prefix?: string;
  suffix?: string;
  hint?: string;
  step?: number;
  min?: number;
}) {
  return (
    <label className="block">
      <span className="label-mono text-[0.6rem] text-muted">{label}</span>
      <span className="mt-2 flex items-center border border-line bg-white transition-colors focus-within:border-azure">
        {prefix ? <span className="pl-3 font-mono text-xs text-muted">{prefix}</span> : null}
        <input
          type="number"
          inputMode="decimal"
          value={Number.isFinite(value) ? value : 0}
          min={min}
          step={step}
          onChange={(event) => {
            const next = Number(event.target.value);
            onChange(Number.isFinite(next) ? next : 0);
          }}
          className="h-11 w-full min-w-0 bg-transparent px-3 font-display text-[0.98rem] font-semibold text-ink outline-none"
        />
        {suffix ? <span className="pr-3 font-mono text-xs text-muted">{suffix}</span> : null}
      </span>
      {hint ? <span className="mt-1.5 block text-[0.7rem] leading-snug text-muted">{hint}</span> : null}
    </label>
  );
}

function SliderField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  display,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  display: string;
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between gap-3">
        <span className="label-mono text-[0.6rem] text-muted">{label}</span>
        <span className="font-mono text-xs font-semibold text-ink">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 w-full"
      />
    </label>
  );
}

function ResultRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 py-2.5 ${strong ? "font-semibold text-ink" : "text-ink/75"}`}>
      <dt className="text-sm">{label}</dt>
      <dd className={`font-mono text-[0.82rem] ${strong ? "text-ink" : "text-ink/85"}`}>{value}</dd>
    </div>
  );
}

function ScenarioTable({
  rows,
  xirrAvailable = true,
}: {
  rows: Array<{ changePct: number; exitValue: number; netGain: number; simpleRoiPct: number; xirrPct?: number | null }>;
  xirrAvailable?: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse text-left">
        <thead>
          <tr className="border-b border-white/15 font-mono text-[0.58rem] uppercase tracking-[0.1em] text-white/50">
            <th className="py-2.5 pr-4 font-medium">Exit value change</th>
            <th className="py-2.5 pr-4 font-medium">Exit value</th>
            <th className="py-2.5 pr-4 font-medium">Net gain</th>
            <th className="py-2.5 pr-4 font-medium">Simple ROI</th>
            {xirrAvailable ? <th className="py-2.5 font-medium">XIRR</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.changePct}
              className={`border-b border-white/8 text-sm ${row.changePct === 0 ? "bg-white/7 text-white" : "text-white/70"}`}
            >
              <td className="py-3 pr-4 font-mono text-xs">
                {row.changePct === 0 ? "Base case" : `${row.changePct > 0 ? "+" : ""}${row.changePct}%`}
              </td>
              <td className="py-3 pr-4 font-mono text-xs">{formatInr(row.exitValue)}</td>
              <td className={`py-3 pr-4 font-mono text-xs ${row.netGain < 0 ? "text-orange-300" : ""}`}>{formatInr(row.netGain)}</td>
              <td className="py-3 pr-4 font-mono text-xs">{formatPct(row.simpleRoiPct)}</td>
              {xirrAvailable ? (
                <td className="py-3 font-mono text-xs">{formatPct(row.xirrPct ?? null)}</td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RoiStudio({ initialSlug }: Props) {
  const initialProject = useMemo(() => projects.find((p) => p.slug === initialSlug), [initialSlug]);
  const [mode, setMode] = useState<"apartment" | "plot">("apartment");
  const [apartment, setApartment] = useState<ApartmentInputs>(() => {
    if (!initialProject) return DEFAULT_APARTMENT;
    return {
      ...DEFAULT_APARTMENT,
      areaSqft: initialProject.areaSqftMin ?? DEFAULT_APARTMENT.areaSqft,
      ratePerSqft: initialProject.ratePerSqftMin ?? DEFAULT_APARTMENT.ratePerSqft,
    };
  });
  const [plot, setPlot] = useState<PlotInputs>(DEFAULT_PLOT);

  const aptResult = useMemo(() => calculateApartment(apartment), [apartment]);
  const aptScenarios = useMemo(() => apartmentExitScenarios(apartment), [apartment]);
  const plotResult = useMemo(() => calculatePlot(plot), [plot]);
  const plotScenarios = useMemo(
    () =>
      plotExitScenarios(plot).map((s) => ({
        changePct: s.changePct,
        exitValue: s.exitRatePerSqYd * plot.areaSqYd,
        netGain: s.netGain,
        simpleRoiPct: s.simpleRoiPct,
      })),
    [plot],
  );

  function updateApartment<K extends keyof ApartmentInputs>(key: K, value: ApartmentInputs[K]) {
    setApartment((prev) => ({ ...prev, [key]: value }));
  }
  function updatePlot<K extends keyof PlotInputs>(key: K, value: PlotInputs[K]) {
    setPlot((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Inputs */}
      <div className="lg:col-span-5">
        <div className="border border-line bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-line bg-mist/65 p-4 md:p-5">
            <div>
              <p className="label-mono text-azure-deep">Your assumptions</p>
              <p className="mt-1 text-sm text-muted">Everything here is editable.</p>
            </div>
            <div className="grid grid-cols-2 border border-line bg-white p-0.5">
              {(["apartment", "plot"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setMode(item)}
                  aria-pressed={mode === item}
                  className={`px-3 py-2 text-xs font-bold capitalize transition-colors ${
                    mode === item ? "bg-ink text-white" : "text-ink/65 hover:text-ink"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {mode === "apartment" ? (
            <div className="p-4 md:p-6">
              {initialProject ? (
                <p className="mb-5 flex items-start gap-2 border border-skysoft bg-skysoft/45 p-3 text-xs leading-relaxed text-ink">
                  <Info className="mt-0.5 size-3.5 shrink-0 text-azure-deep" aria-hidden="true" />
                  Prefilled with {initialProject.name}&apos;s smallest published size and starting rate.
                  These are project-level published figures, not a unit quote. Edit freely.
                </p>
              ) : (
                <p className="mb-5 flex items-start gap-2 border border-line bg-mist/50 p-3 text-xs leading-relaxed text-muted">
                  <Info className="mt-0.5 size-3.5 shrink-0 text-azure-deep" aria-hidden="true" />
                  Sample numbers for illustration. Replace every field with your own assumptions.
                </p>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberField label="Home area" value={apartment.areaSqft} onChange={(v) => updateApartment("areaSqft", v)} suffix="sq ft" step={50} />
                <NumberField label="Rate" value={apartment.ratePerSqft} onChange={(v) => updateApartment("ratePerSqft", v)} prefix="₹" suffix="/sq ft" step={100} />
                <NumberField label="Stamp duty & other costs" value={apartment.acquisitionCostPct} onChange={(v) => updateApartment("acquisitionCostPct", v)} suffix="%" step={0.5} />
                <NumberField label="Expected monthly rent" value={apartment.monthlyRent} onChange={(v) => updateApartment("monthlyRent", v)} prefix="₹" suffix="/month" step={1000} />
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <SliderField label="Down payment" value={apartment.downPaymentPct} onChange={(v) => updateApartment("downPaymentPct", v)} min={10} max={100} step={5} display={`${apartment.downPaymentPct}%`} />
                <SliderField label="Holding period" value={apartment.holdingYears} onChange={(v) => updateApartment("holdingYears", v)} min={1} max={20} step={1} display={`${apartment.holdingYears} yr`} />
                <SliderField label="Expected annual value change" value={apartment.annualAppreciationPct} onChange={(v) => updateApartment("annualAppreciationPct", v)} min={-5} max={15} step={0.5} display={`${apartment.annualAppreciationPct}%`} />
                <SliderField label="Home loan rate" value={apartment.annualInterestPct} onChange={(v) => updateApartment("annualInterestPct", v)} min={0} max={15} step={0.1} display={`${apartment.annualInterestPct}%`} />
              </div>

              <div className="mt-6 border-t border-line pt-5">
                <NumberField label="Loan tenure" value={apartment.tenureYears} onChange={(v) => updateApartment("tenureYears", v)} suffix="years" step={1} hint="Used to calculate EMI and the loan balance still outstanding when you exit." />
              </div>
            </div>
          ) : (
            <div className="p-4 md:p-6">
              <p className="mb-5 flex items-start gap-2 border border-line bg-mist/50 p-3 text-xs leading-relaxed text-muted">
                <Info className="mt-0.5 size-3.5 shrink-0 text-azure-deep" aria-hidden="true" />
                Sample land numbers for illustration only. KD Sure does not currently publish a live
                plot inventory or plot rates on kdsure.com.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <NumberField label="Plot area" value={plot.areaSqYd} onChange={(v) => updatePlot("areaSqYd", v)} suffix="sq yd" step={10} />
                <NumberField label="Purchase rate" value={plot.ratePerSqYd} onChange={(v) => updatePlot("ratePerSqYd", v)} prefix="₹" suffix="/sq yd" step={500} />
                <NumberField label="Stamp duty & other costs" value={plot.acquisitionCostPct} onChange={(v) => updatePlot("acquisitionCostPct", v)} suffix="%" step={0.5} />
                <NumberField label="Annual holding cost" value={plot.annualHoldingCost} onChange={(v) => updatePlot("annualHoldingCost", v)} prefix="₹" suffix="/yr" step={5000} />
                <NumberField label="Annual rent / income" value={plot.annualRent} onChange={(v) => updatePlot("annualRent", v)} prefix="₹" suffix="/yr" step={5000} />
                <NumberField label="Expected exit rate" value={plot.exitRatePerSqYd} onChange={(v) => updatePlot("exitRatePerSqYd", v)} prefix="₹" suffix="/sq yd" step={500} hint="Your own assumption — not a KD Sure forecast." />
              </div>
              <div className="mt-6 border-t border-line pt-5">
                <SliderField label="Holding period" value={plot.holdingYears} onChange={(v) => updatePlot("holdingYears", v)} min={1} max={20} step={1} display={`${plot.holdingYears} yr`} />
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-start gap-2.5 border border-line bg-mist/50 p-4 text-xs leading-relaxed text-muted">
          <Calculator className="mt-0.5 size-4 shrink-0 text-azure-deep" aria-hidden="true" />
          <p>
            <span className="font-semibold text-ink">What this does not include:</span> maintenance,
            property tax, vacancy, brokerage, insurance, rent escalation, income tax or capital gains
            tax. XIRR annualises the monthly cash flows you enter. This is a scenario tool, not a
            valuation, forecast or investment advice.
          </p>
        </div>
      </div>

      {/* Results */}
      <div className="lg:col-span-7">
        {mode === "apartment" ? (
          <div className="overflow-hidden bg-ink text-white">
            <div className="relative border-b border-white/10 p-5 md:p-8">
              <div className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-azure/25 blur-3xl" />
              <p className="label-mono relative text-sky-300">Apartment scenario · {apartment.holdingYears}-year hold</p>
              {aptResult ? (
                <div className="relative mt-5 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-white/60">Net gain after your holding period</p>
                    <p className={`mt-2 font-display text-4xl font-bold tracking-[-0.045em] md:text-5xl ${aptResult.netGain < 0 ? "text-orange-300" : "text-white"}`}>
                      {formatInr(aptResult.netGain)}
                    </p>
                    <p className="mt-2 text-sm text-white/55">
                      on {formatInr(aptResult.totalCashPutIn)} of cash put in
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-white/12 bg-white/5 p-3.5">
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/50">Simple ROI</p>
                      <p className="mt-2 font-display text-2xl font-bold">{formatPct(aptResult.simpleRoiPct)}</p>
                    </div>
                    <div className="border border-white/12 bg-white/5 p-3.5">
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/50">XIRR p.a.</p>
                      <p className="mt-2 font-display text-2xl font-bold">{formatPct(aptResult.xirrPct)}</p>
                    </div>
                    <div className="border border-white/12 bg-white/5 p-3.5">
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/50">Rental yield</p>
                      <p className="mt-2 font-display text-2xl font-bold">{formatPct(aptResult.rentalYieldPct)}</p>
                    </div>
                    <div className="border border-white/12 bg-white/5 p-3.5">
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/50">Monthly EMI</p>
                      <p className="mt-2 font-display text-2xl font-bold">{formatInr(aptResult.emi)}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="relative mt-4 text-white/65">Enter positive values to see your scenario.</p>
              )}
            </div>

            {aptResult ? (
              <>
                <div className="grid gap-x-10 gap-y-1 p-5 md:grid-cols-2 md:p-8">
                  <dl className="divide-y divide-white/8">
                    <ResultRow label="Property value (area × rate)" value={formatInr(aptResult.propertyValue)} />
                    <ResultRow label="Down payment" value={formatInr(aptResult.downPayment)} />
                    <ResultRow label="Stamp duty & other costs" value={formatInr(aptResult.acquisitionCosts)} />
                    <ResultRow label="Loan amount" value={formatInr(aptResult.loanAmount)} />
                    <ResultRow label="EMI paid during hold" value={formatInr(aptResult.emiPaid)} />
                    <ResultRow label="Rent received during hold" value={formatInr(aptResult.rentReceived)} />
                  </dl>
                  <dl className="divide-y divide-white/8">
                    <ResultRow label="Estimated exit value" value={formatInr(aptResult.exitValue)} />
                    <ResultRow label="Loan outstanding at exit" value={formatInr(aptResult.outstandingAtExit)} />
                    <ResultRow label="Net sale proceeds" value={formatInr(aptResult.exitNet)} />
                    <ResultRow label="Total cash put in" value={formatInr(aptResult.totalCashPutIn)} strong />
                    <ResultRow label="Net gain" value={formatInr(aptResult.netGain)} strong />
                    <ResultRow label="Final value multiple" value={`${aptResult.finalValueMultiple.toFixed(2)}×`} />
                  </dl>
                </div>
                <div className="border-t border-white/10 p-5 md:p-8">
                  <div className="flex items-start gap-2">
                    <TrendingUp className="mt-1 size-4 shrink-0 text-sky-300" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-bold">If the exit value is different</h3>
                      <p className="mt-1 text-xs text-white/50">Same assumptions; only the estimated sale value moves.</p>
                    </div>
                  </div>
                  <div className="mt-5">
                    <ScenarioTable rows={aptScenarios} />
                  </div>
                </div>
              </>
            ) : null}
          </div>
        ) : (
          <div className="overflow-hidden bg-ink text-white">
            <div className="relative border-b border-white/10 p-5 md:p-8">
              <div className="pointer-events-none absolute -right-16 -top-20 size-72 rounded-full bg-azure/25 blur-3xl" />
              <p className="label-mono relative text-sky-300">Plot scenario · {plot.holdingYears}-year hold</p>
              {plotResult ? (
                <div className="relative mt-5 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-white/60">Net gain after your holding period</p>
                    <p className={`mt-2 font-display text-4xl font-bold tracking-[-0.045em] md:text-5xl ${plotResult.netGain < 0 ? "text-orange-300" : "text-white"}`}>
                      {formatInr(plotResult.netGain)}
                    </p>
                    <p className="mt-2 text-sm text-white/55">on {formatInr(plotResult.totalInvested)} invested</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="border border-white/12 bg-white/5 p-3.5">
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/50">Simple ROI</p>
                      <p className="mt-2 font-display text-2xl font-bold">{formatPct(plotResult.simpleRoiPct)}</p>
                    </div>
                    <div className="border border-white/12 bg-white/5 p-3.5">
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/50">XIRR p.a.</p>
                      <p className="mt-2 font-display text-2xl font-bold">{formatPct(plotResult.xirrPct)}</p>
                    </div>
                    <div className="border border-white/12 bg-white/5 p-3.5">
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/50">Rental yield</p>
                      <p className="mt-2 font-display text-2xl font-bold">{formatPct(plotResult.rentalYieldPct)}</p>
                    </div>
                    <div className="border border-white/12 bg-white/5 p-3.5">
                      <p className="font-mono text-[0.56rem] uppercase tracking-[0.1em] text-white/50">Holding years</p>
                      <p className="mt-2 font-display text-2xl font-bold">{plot.holdingYears} yr</p>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="relative mt-4 text-white/65">Enter positive values to see your scenario.</p>
              )}
            </div>

            {plotResult ? (
              <>
                <div className="grid gap-x-10 gap-y-1 p-5 md:grid-cols-2 md:p-8">
                  <dl className="divide-y divide-white/8">
                    <ResultRow label="Land cost" value={formatInr(plotResult.landCost)} />
                    <ResultRow label="Stamp duty & other costs" value={formatInr(plotResult.acquisitionCosts)} />
                    <ResultRow label="Holding costs" value={formatInr(plotResult.holdingCosts)} />
                    <ResultRow label="Total invested" value={formatInr(plotResult.totalInvested)} strong />
                  </dl>
                  <dl className="divide-y divide-white/8">
                    <ResultRow label="Rent / income received" value={formatInr(plotResult.rentalIncome)} />
                    <ResultRow label="Estimated sale value" value={formatInr(plotResult.saleValue)} />
                    <ResultRow label="Net gain" value={formatInr(plotResult.netGain)} strong />
                    <ResultRow label="Return on total invested" value={formatPct(plotResult.simpleRoiPct)} />
                  </dl>
                </div>
                <div className="border-t border-white/10 p-5 md:p-8">
                  <div className="flex items-start gap-2">
                    <TrendingUp className="mt-1 size-4 shrink-0 text-sky-300" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-lg font-bold">If the exit rate is different</h3>
                      <p className="mt-1 text-xs text-white/50">Same assumptions; only the exit rate per sq yd moves.</p>
                    </div>
                  </div>
                  <div className="mt-5">
                    <ScenarioTable rows={plotScenarios} xirrAvailable={false} />
                  </div>
                </div>
              </>
            ) : null}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border border-line bg-white p-4 text-xs text-muted">
          <p>Want a second opinion on the numbers or the project?</p>
          <Link href="/contact" className="link-underline !text-xs">
            Talk to KD Sure <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}