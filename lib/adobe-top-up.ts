// Public US price and allowance, verified against Adobe's add-on page on Nov. 30, 2026.
export const adobeCreditControl = {
  monthlyPriceCents: 999,
  monthlyCredits: 2_000,
  priceSource: "https://www.adobe.com/ai/overview/generative-credits.html",
  rulesSource: "https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-faq.html",
};

export const topUpCredits = 2_000;
export const cohortSize = 1_000;

export const topUpInputs = {
  priceCents: { name: "One-time pack price", min: 499, max: 2999, step: 100, currency: true },
  servingCents: { name: "Serving and transaction cost per pack sold", min: 0, max: 2000, step: 50, currency: true },
  displacedPct: { name: "Buyers who would otherwise buy the recurring add-on", min: 0, max: 100, step: 5, suffix: "%" },
  lostMonths: { name: "Paid months displaced per diverted buyer", min: 1, max: 3, step: 1, suffix: "" },
  avoidedCostCents: { name: "Cost avoided per displaced paid month", min: 0, max: 2000, step: 50, currency: true },
  fixedCents: { name: "Fixed cost to cover in this cohort", min: 0, max: 500000, step: 2500, currency: true },
} as const;

export type TopUpScenario = Record<keyof typeof topUpInputs, number>;
export const topUpBase: TopUpScenario = {
  priceCents: 999, servingCents: 400, displacedPct: 20, lostMonths: 2, avoidedCostCents: 400, fixedCents: 25_000,
};

export function topUpBreakEven(inputs: TopUpScenario) {
  for (const key of Object.keys(topUpInputs) as (keyof TopUpScenario)[]) {
    const value = inputs[key];
    const { min, max } = topUpInputs[key];
    if (!Number.isSafeInteger(value) || value < min || value > max) throw new RangeError(`Invalid ${key}`);
  }
  const lostContributionCents = inputs.lostMonths * (adobeCreditControl.monthlyPriceCents - inputs.avoidedCostCents);
  // Keep costs in hundredths of a cent until display; the diverted share is an expectation.
  const perBuyerHundredthCents = (inputs.priceCents - inputs.servingCents) * 100 - inputs.displacedPct * lostContributionCents;
  const fixedHundredthCents = inputs.fixedCents * 100;
  const required = fixedHundredthCents === 0 ? 0
    : perBuyerHundredthCents > 0 ? Math.ceil(fixedHundredthCents / perBuyerHundredthCents) : null;
  return {
    perBuyerHundredthCents,
    lostContributionCents,
    required,
    reachable: required !== null && required <= cohortSize,
    contributionAt: (buyers: number) => (buyers * perBuyerHundredthCents - fixedHundredthCents) / 100,
  };
}
