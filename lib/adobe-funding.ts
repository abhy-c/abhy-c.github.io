export const demandCases = { Base: 100, "25% fewer buyers": 75, "25% more buyers": 125 } as const;

export const offers = {
  addon: {
    name: "Capped AI add-on",
    description: "A recurring upgrade with batch workflows and a fixed generation allowance.",
    buyerRate: 20, purchases: 1, price: 120, displaced: 10, buyerCost: 52, nonBuyerCost: 12,
    annualFixed: 8_000_000, pilotBudget: 300_000, launchSpend: 1_500_000,
  },
  credits: {
    name: "Extra credits",
    description: "Test a one-time top-up at the limit alongside the credit purchase options customers already have.",
    buyerRate: 25, purchases: 2, price: 30, displaced: 8, buyerCost: 28, nonBuyerCost: 12,
    annualFixed: 4_000_000, pilotBudget: 180_000, launchSpend: 750_000,
  },
} as const;

export type OfferId = keyof typeof offers;
export const eligible = 1_000_000;
export const bundleCost = 10;
export const rollout = [2, 2, 2, 5, 5, 5, 10, 10, 10, 10, 10, 10];

export function fundingCase(id: OfferId, demand: number, receiptLag: number) {
  if (!Number.isInteger(demand) || demand < 0 || demand > 200 || !Number.isInteger(receiptLag) || receiptLag < 0 || receiptLag > 2) {
    throw new RangeError("Invalid funding assumption");
  }
  const offer = offers[id];
  const buyers = Math.floor(eligible * offer.buyerRate * demand / 10_000);
  const grossRevenue = buyers * offer.purchases * offer.price;
  const displaced = buyers * offer.displaced;
  const serving = buyers * offer.buyerCost + (eligible - buyers) * offer.nonBuyerCost - eligible * bundleCost;
  const annualContribution = grossRevenue - displaced - serving - offer.annualFixed;

  // Whole USD at each period end. Monthly estimates, not a working-capital or GAAP schedule.
  const pilotHalf = offer.pilotBudget / 2;
  let balance = -offer.pilotBudget;
  const months = [
    { month: 0, collected: 0, outflow: 0, balance: 0 },
    { month: 1, collected: 0, outflow: pilotHalf, balance: -pilotHalf },
    { month: 2, collected: 0, outflow: pilotHalf, balance },
  ];
  rollout.forEach((coverage, i) => {
    const priorCoverage = rollout[i - receiptLag] ?? 0;
    const collected = Math.round(grossRevenue * priorCoverage / 120);
    // Displaced receipts and serving are recognized in cash at current exposure.
    const outflow = Math.round(((displaced + serving) * coverage / 10 + offer.annualFixed) / 12)
      + (i === 0 ? offer.launchSpend : 0);
    balance += collected - outflow;
    months.push({ month: i + 3, collected, outflow, balance });
  });
  const peak = months.reduce((a, b) => b.balance < a.balance ? b : a);
  const payback = months.find((row) => row.month > peak.month && row.balance >= 0 &&
    months.slice(row.month).every((later) => later.balance >= 0))?.month ?? null;
  return { buyers, annualContribution, months, peakCash: -peak.balance, peakMonth: peak.month,
    beyondPilot: Math.max(0, -peak.balance - offer.pilotBudget), endCash: balance, payback };
}
