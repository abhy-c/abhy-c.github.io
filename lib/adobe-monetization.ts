export const inputs = {
  eligible: { label: "Eligible accounts", min: 100_000, max: 5_000_000, step: 100_000, unit: "count" },
  conversion: { label: "Paid conversion", min: 0, max: 100, step: 1, unit: "percent" },
  revenue: { label: "Tier revenue per upgrade", min: 0, max: 300, step: 1, unit: "usd" },
  displaced: { label: "Existing revenue lost per upgrade", min: 0, max: 300, step: 1, unit: "usd" },
  bundleServing: { label: "Serving cost per account today", min: 0, max: 120, step: 1, unit: "usd" },
  unpaidServing: { label: "Serving cost per non-upgrader", min: 0, max: 120, step: 1, unit: "usd" },
  paidServing: { label: "Serving cost per upgrader", min: 0, max: 120, step: 1, unit: "usd" },
  fixed: { label: "Fixed program cost", min: 0, max: 50_000_000, step: 500_000, unit: "usd" },
} as const;

export type Scenario = Record<keyof typeof inputs, number>;
const illustrative = { eligible: 1_000_000, conversion: 20, revenue: 120, displaced: 10, bundleServing: 10, unpaidServing: 12, paidServing: 52, fixed: 8_000_000 };
export const presets = {
  "Base case": illustrative,
  "Lower conversion": { ...illustrative, conversion: 10 },
  "Higher AI costs": { ...illustrative, paidServing: 82 },
} satisfies Record<string, Scenario>;
export const base = presets["Base case"];
export const fields = Object.keys(inputs) as (keyof Scenario)[];

export function evaluateScenario(a: Scenario, paidOverride?: number) {
  for (const key of fields) {
    const value = a[key];
    if (!Number.isInteger(value) || value < (key === "eligible" ? 1 : 0) || value > inputs[key].max) {
      throw new RangeError(`Invalid scenario input: ${key}`);
    }
  }
  const paid = paidOverride ?? Math.floor(a.eligible * a.conversion / 100);
  if (!Number.isInteger(paid) || paid < 0 || paid > a.eligible) throw new RangeError("Invalid paid account count");
  const unpaid = a.eligible - paid;
  const grossRevenue = paid * a.revenue;
  const lostRevenue = paid * a.displaced;
  const revenue = grossRevenue - lostRevenue;
  const baselineServing = a.eligible * a.bundleServing;
  const tierServing = paid * a.paidServing + unpaid * a.unpaidServing;
  const servingCost = tierServing - baselineServing;
  const cost = servingCost + a.fixed;
  const contribution = revenue - cost;
  // Relative to keeping the bundle: contribution = paid × unitLift − gapAtZero.
  const unitLift = a.revenue - a.displaced - (a.paidServing - a.unpaidServing);
  const gapAtZero = a.fixed + a.eligible * (a.unpaidServing - a.bundleServing);
  const threshold = (accounts: number) => ({ accounts, rate: accounts * 100 / a.eligible });
  const minimum = gapAtZero <= 0 ? 0 : unitLift > 0 ? Math.ceil(gapAtZero / unitLift) : Infinity;
  const breakEven = minimum <= a.eligible ? threshold(minimum) : null;
  // If conversion destroys contribution but zero upgrades covers cost, give a ceiling instead.
  const ceiling = unitLift < 0 && gapAtZero <= 0 ? Math.floor(gapAtZero / unitLift) : Infinity;
  const maxViable = ceiling < a.eligible ? threshold(ceiling) : null;
  return { paid, unpaid, grossRevenue, lostRevenue, revenue, baselineServing, tierServing, servingCost, cost,
    contribution, unitLift, breakEven, maxViable, conversion: paid * 100 / a.eligible };
}
