type Fact = { start?: string; end: string; val: number; accn: string; form: string; filed: string };
type Company = {
  cik: number;
  entityName: string;
  facts: { "us-gaap"?: Record<string, { units: Record<string, Fact[]> }> };
};
type Recent = {
  form: string[];
  accessionNumber: string[];
  reportDate: string[];
  filingDate: string[];
  primaryDocument: string[];
};
const tags = {
  revenue: ["RevenueFromContractWithCustomerExcludingAssessedTax", "Revenues", "SalesRevenueNet"],
  operating_income: ["OperatingIncomeLoss"],
  operating_cash_flow: ["NetCashProvidedByUsedInOperatingActivities"],
  depreciation: ["DepreciationDepletionAndAmortization", "DepreciationAndAmortization", "Depreciation"],
  capex: ["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets"],
  diluted_shares: ["WeightedAverageNumberOfDilutedSharesOutstanding"],
  cash: ["CashAndCashEquivalentsAtCarryingValue"],
  short_term_investments: [
    "ShortTermInvestments",
    "MarketableSecuritiesCurrent",
    "AvailableForSaleSecuritiesDebtSecuritiesCurrent",
  ],
  short_term_borrowings: ["ShortTermBorrowings", "CommercialPaper"],
  debt_current: ["LongTermDebtCurrent", "LongTermDebtAndCapitalLeaseObligationsCurrent"],
  debt_noncurrent: ["LongTermDebtNoncurrent", "LongTermDebtAndCapitalLeaseObligationsNoncurrent"],
  total_debt: ["LongTermDebt"],
};
type Source = { form: string; accession: string; filed: string; period_end: string; url: string };
export type Filing = {
  source: Source;
  facts: Record<
    string,
    { tag: string; value: number; unit: string; period_start?: string | null; source: Source }
  >;
};
export class Unsupported extends Error {}

export function readCompany(ticker: string, company: Company, recent: Recent) {
  const gaap = company.facts["us-gaap"];
  if (!gaap) throw new Unsupported("Only US GAAP filers with annual 10-K or 20-F statements are supported.");
  function extract(form: string): Filing | undefined {
    const index = recent.form.indexOf(form);
    if (index < 0) return;
    const accession = recent.accessionNumber[index],
      end = recent.reportDate[index];
    const source = {
      form,
      accession,
      period_end: end,
      filed: recent.filingDate[index],
      url:
        "https://www.sec.gov/Archives/edgar/data/" +
        Number(company.cik) +
        "/" +
        accession.replaceAll("-", "") +
        "/" +
        recent.primaryDocument[index],
    };
    const facts: Filing["facts"] = {};
    for (const [name, aliases] of Object.entries(tags)) {
      const unit = name === "diluted_shares" ? "shares" : "USD";
      const flow = [
        "revenue",
        "operating_income",
        "depreciation",
        "capex",
        "operating_cash_flow",
        "diluted_shares",
      ].includes(name);
      for (const tag of aliases) {
        const fact = gaap?.[tag]?.units[unit]?.find((f) => {
          if (f.accn !== accession || f.end !== end || !Number.isFinite(f.val)) return false;
          if (!flow) return !f.start;
          const days = (Date.parse(end) - Date.parse(f.start ?? "")) / 86400000;
          return form !== "10-Q" ? days >= 350 && days <= 380 : days >= 75 && days <= 105;
        });
        if (fact) {
          facts[name] = { tag: "us-gaap:" + tag, unit, value: fact.val, period_start: fact.start, source };
          break;
        }
      }
    }
    return { source, facts };
  }
  const form = recent.form.find((name) => name === "10-K" || name === "20-F");
  const annual = form && extract(form);
  if (!annual) throw new Unsupported("No recent 10-K or 20-F found for this ticker.");
  const f = annual.facts;
  // SEC Company Facts excludes issuer extensions. This single verified
  // balance-sheet fact (context c-11) belongs only to this exact filing.
  if (Number(company.cik) === 1045810 && annual.source.accession === "0001045810-26-000021" &&
      annual.source.period_end === "2026-01-25" && !f.short_term_investments) {
    f.short_term_investments = {
      tag: "nvda:MarketableSecuritiesAndEquitySecuritiesFVNI",
      unit: "USD", value: 51_951_000_000, source: annual.source,
    };
  }
  const missing = ["revenue", "operating_income", "depreciation", "capex", "cash", "diluted_shares"].filter(
    (k) => !f[k],
  );
  if (missing.length)
    throw new Unsupported(
      `Cannot model this ${form}. Missing supported tags for ` + missing.join(", ").replaceAll("_", " ") + ".",
    );
  const revenue = f.revenue.value,
    shares = f.diluted_shares.value;
  if (revenue <= 0 || shares <= 0) throw new Unsupported("Revenue and share count must be positive.");
  const margin = f.operating_income.value / revenue;
  // Prefer the two balance-sheet lines. A debt note may cover only
  // noncurrent borrowings even when tagged LongTermDebt (e.g. NBIS).
  const splitDebt = (f.debt_current?.value ?? 0) + (f.debt_noncurrent?.value ?? 0);
  const debt = f.debt_current && f.debt_noncurrent ? splitDebt : f.total_debt?.value ?? splitDebt;
  const net_cash =
    f.cash.value + (f.short_term_investments?.value ?? 0) - debt - (f.short_term_borrowings?.value ?? 0);
  const omissions = [
    "short_term_investments",
    "short_term_borrowings",
    ...(!f.total_debt ? ["debt_current", "debt_noncurrent"] : []),
  ].filter((k) => !f[k]);
  return {
    ticker,
    name: company.entityName,
    omissions,
    as_of: new Date().toISOString().slice(0, 10),
    base: { revenue, margin, shares, net_cash },
    assumptions: {
      g1: 0.08,
      g10: 0.04,
      marginT: margin,
      tax: 0.247,
      daPct: f.depreciation.value / revenue,
      capexPct: f.capex.value / revenue,
      nwcPct: 0,
      wacc: 0.075,
      tg: 0.03,
    },
    annual,
    quarterly: form === "10-K" ? extract("10-Q") : undefined,
  };
}
