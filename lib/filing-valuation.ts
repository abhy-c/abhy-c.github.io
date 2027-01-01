export type AnnualBase = { revenue: number; margin: number; shares: number; net_cash: number };
export type AnnualAssumptions = {
  g1: number;
  g10: number;
  marginT: number;
  tax: number;
  daPct: number;
  capexPct: number;
  nwcPct: number;
  wacc: number;
  tg: number;
};

export function forecast(base: AnnualBase, a: AnnualAssumptions) {
  if (a.wacc <= a.tg) throw new RangeError("Discount rate must exceed terminal growth");
  const years = [];
  let previousRevenue = base.revenue;
  let presentValue = 0;
  let cashFlow = 0;
  for (let year = 1; year <= 10; year++) {
    const growth = a.g1 + ((a.g10 - a.g1) * (year - 1)) / 9;
    const revenue = previousRevenue * (1 + growth);
    const margin = base.margin + ((a.marginT - base.margin) * year) / 10;
    cashFlow = revenue * (margin * (1 - a.tax) + a.daPct - a.capexPct) - (revenue - previousRevenue) * a.nwcPct;
    const discounted = cashFlow / (1 + a.wacc) ** year;
    presentValue += discounted;
    years.push({ year, revenue, margin, cashFlow, discounted });
    previousRevenue = revenue;
  }
  const terminal = (cashFlow * (1 + a.tg)) / (a.wacc - a.tg);
  const discountedTerminal = terminal / (1 + a.wacc) ** 10;
  const equity = presentValue + discountedTerminal + base.net_cash;
  return { years, presentValue, terminal: discountedTerminal, equity, perShare: equity / base.shares };
}

export function annualPrice(base: AnnualBase, a: AnnualAssumptions) {
  return forecast(base, a).perShare;
}

function bisect(gap: (input: number) => number, low: number, high: number) {
  const left = gap(low);
  const right = gap(high);
  if (![left, right].every(Number.isFinite) || low >= high) return null;
  if (Math.abs(left) < 1e-9) return low;
  if (Math.abs(right) < 1e-9) return high;
  if (Math.sign(left) === Math.sign(right)) return null;
  for (let iteration = 0; iteration < 64; iteration++) {
    const middle = (low + high) / 2;
    const difference = gap(middle);
    if (Math.abs(difference) < 1e-9) return middle;
    if (Math.sign(difference) === Math.sign(left)) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

export function impliedAssumptions(base: AnnualBase, assumptions: AnnualAssumptions, price: number) {
  const gap = (changes: Partial<AnnualAssumptions>) => annualPrice(base, { ...assumptions, ...changes }) - price;
  return {
    growth: bisect((g) => gap({ g1: g, g10: g }), -0.05, 0.6),
    wacc: bisect((w) => gap({ wacc: w }), Math.max(0.001, assumptions.tg + 0.001), 0.3),
    margin: bisect((m) => gap({ marginT: m }), -0.5, 1),
  };
}
