export type CashFlow = { t: number; amount: number };

/** Internal rate of return for a series of dated cash flows. Returns null when no sign change exists. */
export function xirr(flows: CashFlow[]): number | null {
  const hasPositive = flows.some((f) => f.amount > 0);
  const hasNegative = flows.some((f) => f.amount < 0);
  if (!hasPositive || !hasNegative) return null;
  const npv = (rate: number) =>
    flows.reduce((sum, f) => sum + f.amount / Math.pow(1 + rate, Math.max(0, f.t)), 0);
  let lo = -0.999;
  let hi = 10;
  let flo = npv(lo);
  let fhi = npv(hi);
  while (Math.sign(flo) === Math.sign(fhi) && hi < 1e5) {
    hi *= 2;
    fhi = npv(hi);
  }
  if (Math.sign(flo) === Math.sign(fhi)) return null;
  for (let i = 0; i < 120; i++) {
    const mid = (lo + hi) / 2;
    const fmid = npv(mid);
    if (Math.abs(fmid) < 1e-7 || hi - lo < 1e-9) return mid;
    if (Math.sign(flo) === Math.sign(fmid)) {
      lo = mid;
      flo = fmid;
    } else {
      hi = mid;
    }
  }
  return (lo + hi) / 2;
}

export type ApartmentInputs = {
  areaSqft: number;
  ratePerSqft: number;
  downPaymentPct: number;
  annualInterestPct: number;
  tenureYears: number;
  acquisitionCostPct: number;
  monthlyRent: number;
  holdingYears: number;
  annualAppreciationPct: number;
};

export type ApartmentResult = {
  propertyValue: number;
  downPayment: number;
  acquisitionCosts: number;
  loanAmount: number;
  emi: number;
  tenureMonths: number;
  holdMonths: number;
  rentReceived: number;
  emiPaid: number;
  outstandingAtExit: number;
  exitValue: number;
  exitNet: number;
  totalCashPutIn: number;
  netGain: number;
  simpleRoiPct: number;
  xirrPct: number | null;
  rentalYieldPct: number;
  finalValueMultiple: number;
};

export function validApartmentInputs(i: ApartmentInputs): boolean {
  return (
    Number.isFinite(i.areaSqft) &&
    Number.isFinite(i.ratePerSqft) &&
    Number.isFinite(i.downPaymentPct) &&
    Number.isFinite(i.annualInterestPct) &&
    Number.isFinite(i.tenureYears) &&
    Number.isFinite(i.acquisitionCostPct) &&
    Number.isFinite(i.monthlyRent) &&
    Number.isFinite(i.holdingYears) &&
    Number.isFinite(i.annualAppreciationPct) &&
    i.areaSqft > 0 &&
    i.ratePerSqft > 0 &&
    i.downPaymentPct >= 0 &&
    i.downPaymentPct <= 100 &&
    i.annualInterestPct >= 0 &&
    i.tenureYears > 0 &&
    i.tenureYears <= 40 &&
    i.acquisitionCostPct >= 0 &&
    i.monthlyRent >= 0 &&
    i.holdingYears > 0 &&
    i.holdingYears <= 40
  );
}

function runApartment(i: ApartmentInputs, exitMultiplier = 1): ApartmentResult | null {
  if (!validApartmentInputs(i)) return null;
  const propertyValue = i.areaSqft * i.ratePerSqft;
  const downPayment = propertyValue * (i.downPaymentPct / 100);
  const acquisitionCosts = propertyValue * (i.acquisitionCostPct / 100);
  const loanAmount = Math.max(0, propertyValue - downPayment);
  const tenureMonths = Math.round(i.tenureYears * 12);
  const holdMonths = Math.round(i.holdingYears * 12);
  const monthlyRate = i.annualInterestPct / 100 / 12;
  const emi =
    loanAmount <= 0
      ? 0
      : monthlyRate === 0
        ? loanAmount / tenureMonths
        : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
          (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  const paidMonths = Math.min(holdMonths, tenureMonths);
  const emiPaid = emi * paidMonths;
  const outstandingAtExit =
    paidMonths >= tenureMonths
      ? 0
      : monthlyRate === 0
        ? loanAmount * ((tenureMonths - paidMonths) / tenureMonths)
        : (loanAmount *
            (Math.pow(1 + monthlyRate, tenureMonths) - Math.pow(1 + monthlyRate, paidMonths))) /
          (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  const exitValue =
    propertyValue * Math.pow(1 + i.annualAppreciationPct / 100, i.holdingYears) * exitMultiplier;
  const exitNet = exitValue - outstandingAtExit;
  const rentReceived = i.monthlyRent * holdMonths;
  const totalCashPutIn = downPayment + acquisitionCosts + emiPaid;
  const netGain = exitNet + rentReceived - totalCashPutIn;
  const simpleRoiPct = totalCashPutIn > 0 ? (netGain / totalCashPutIn) * 100 : 0;

  const flows: CashFlow[] = [{ t: 0, amount: -(downPayment + acquisitionCosts) }];
  for (let m = 1; m <= holdMonths; m++) {
    const outflow = m <= tenureMonths ? emi : 0;
    flows.push({ t: m / 12, amount: i.monthlyRent - outflow });
  }
  // Merge same-time cash flows at the exit year so the final sale is one flow.
  const exitFlowIndex = flows.findIndex((f) => Math.abs(f.t - i.holdingYears) < 1e-9);
  if (exitFlowIndex >= 0) flows[exitFlowIndex].amount += exitNet;
  else flows.push({ t: i.holdingYears, amount: exitNet });
  const rate = xirr(flows.filter((f) => Math.abs(f.amount) > 1e-6));

  return {
    propertyValue,
    downPayment,
    acquisitionCosts,
    loanAmount,
    emi,
    tenureMonths,
    holdMonths,
    rentReceived,
    emiPaid,
    outstandingAtExit,
    exitValue,
    exitNet,
    totalCashPutIn,
    netGain,
    simpleRoiPct,
    xirrPct: rate === null ? null : rate * 100,
    rentalYieldPct: (i.monthlyRent * 12 * 100) / propertyValue,
    finalValueMultiple: totalCashPutIn > 0 ? (exitNet + rentReceived) / totalCashPutIn : 0,
  };
}

export function calculateApartment(i: ApartmentInputs): ApartmentResult | null {
  return runApartment(i);
}

export function apartmentExitScenarios(
  i: ApartmentInputs,
  changes = [-10, -5, 0, 5, 10],
): Array<{ changePct: number; exitValue: number; netGain: number; simpleRoiPct: number; xirrPct: number | null }> {
  return changes.flatMap((changePct) => {
    const result = runApartment(i, 1 + changePct / 100);
    if (!result) return [];
    return [
      {
        changePct,
        exitValue: result.exitValue,
        netGain: result.netGain,
        simpleRoiPct: result.simpleRoiPct,
        xirrPct: result.xirrPct,
      },
    ];
  });
}

export type PlotInputs = {
  areaSqYd: number;
  ratePerSqYd: number;
  acquisitionCostPct: number;
  annualHoldingCost: number;
  holdingYears: number;
  annualRent: number;
  exitRatePerSqYd: number;
};

export type PlotResult = {
  landCost: number;
  acquisitionCosts: number;
  holdingCosts: number;
  rentalIncome: number;
  saleValue: number;
  totalInvested: number;
  netGain: number;
  simpleRoiPct: number;
  xirrPct: number | null;
  rentalYieldPct: number;
};

export function validPlotInputs(i: PlotInputs): boolean {
  return (
    Number.isFinite(i.areaSqYd) &&
    Number.isFinite(i.ratePerSqYd) &&
    Number.isFinite(i.acquisitionCostPct) &&
    Number.isFinite(i.annualHoldingCost) &&
    Number.isFinite(i.holdingYears) &&
    Number.isFinite(i.annualRent) &&
    Number.isFinite(i.exitRatePerSqYd) &&
    i.areaSqYd > 0 &&
    i.ratePerSqYd > 0 &&
    i.exitRatePerSqYd > 0 &&
    i.holdingYears > 0 &&
    i.holdingYears <= 40 &&
    i.acquisitionCostPct >= 0 &&
    i.annualHoldingCost >= 0 &&
    i.annualRent >= 0
  );
}

export function calculatePlot(i: PlotInputs): PlotResult | null {
  if (!validPlotInputs(i)) return null;
  const landCost = i.areaSqYd * i.ratePerSqYd;
  const acquisitionCosts = landCost * (i.acquisitionCostPct / 100);
  const holdingCosts = i.annualHoldingCost * i.holdingYears;
  const rentalIncome = i.annualRent * i.holdingYears;
  const saleValue = i.exitRatePerSqYd * i.areaSqYd;
  const totalInvested = landCost + acquisitionCosts + holdingCosts;
  const netGain = saleValue + rentalIncome - totalInvested;

  const flows: CashFlow[] = [{ t: 0, amount: -(landCost + acquisitionCosts) }];
  for (let y = 1; y <= i.holdingYears; y++) {
    const annual = i.annualRent - i.annualHoldingCost + (y === i.holdingYears ? saleValue : 0);
    flows.push({ t: y, amount: annual });
  }
  const rate = xirr(flows.filter((f) => Math.abs(f.amount) > 1e-6));

  return {
    landCost,
    acquisitionCosts,
    holdingCosts,
    rentalIncome,
    saleValue,
    totalInvested,
    netGain,
    simpleRoiPct: totalInvested > 0 ? (netGain / totalInvested) * 100 : 0,
    xirrPct: rate === null ? null : rate * 100,
    rentalYieldPct: landCost > 0 ? (i.annualRent / landCost) * 100 : 0,
  };
}

export function plotExitScenarios(
  i: PlotInputs,
  changes = [-20, -10, 0, 10, 20],
): Array<{ changePct: number; exitRatePerSqYd: number; netGain: number; simpleRoiPct: number }> {
  return changes.flatMap((changePct) => {
    const result = calculatePlot({
      ...i,
      exitRatePerSqYd: i.exitRatePerSqYd * (1 + changePct / 100),
    });
    if (!result) return [];
    return [
      {
        changePct,
        exitRatePerSqYd: i.exitRatePerSqYd * (1 + changePct / 100),
        netGain: result.netGain,
        simpleRoiPct: result.simpleRoiPct,
      },
    ];
  });
}

export function formatInr(value: number): string {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 1_00_00_000) return `${sign}₹${(abs / 1_00_00_000).toFixed(2)} Cr`;
  if (abs >= 1_00_000) return `${sign}₹${(abs / 1_00_000).toFixed(2)} L`;
  return `${sign}₹${Math.round(abs).toLocaleString("en-IN")}`;
}

export function formatPct(value: number | null, digits = 1): string {
  if (value === null || !Number.isFinite(value)) return "—";
  return `${value > 0 ? "+" : ""}${value.toFixed(digits)}%`;
}