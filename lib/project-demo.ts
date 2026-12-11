export const projectDemoSlugs = [
  "askdoc",
  "feedback-agents",
  "finance-research-agent",
  "pdfxtract-arena",
  "autopocock",
  "invoice-reconciliation",
] as const;

export type ProjectDemoSlug = (typeof projectDemoSlugs)[number];

export function getProjectDemo(slug: string) {
  return projectDemoSlugs.find((demo) => demo === slug);
}

// Full-precision fcf column from Example Company's exported dcf.csv, T+1 through T+12.
export const sampleCashFlows = [
  -312.73333333333335,
  124.1453333333333,
  126.62824000000003,
  129.16080480000002,
  131.74402089600008,
  134.37890131391998,
  137.06647934019836,
  139.80780892700238,
  142.60396510554241,
  145.45604440765325,
  148.36516529580638,
  151.33246860172252,
];

export function valueSampleForecast(discountPercent = 7.15, terminalGrowthPercent = 3) {
  const rate = discountPercent / 100;
  const growth = terminalGrowthPercent / 100;
  if (rate <= growth) throw new RangeError("Discount rate must exceed terminal growth");
  // The prototype applies its supplied rate once per projected period.
  const forecastValue = sampleCashFlows.reduce((sum, flow, i) => sum + flow / (1 + rate) ** (i + 1), 0);
  const periods = sampleCashFlows.length;
  const terminalValue = sampleCashFlows[periods - 1] * (1 + growth) / (rate - growth);
  const discountedTerminal = terminalValue / (1 + rate) ** periods;
  return { forecastValue, discountedTerminal, equity: forecastValue + discountedTerminal };
}

type DemoInvoice = {
  customer: string;
  part: string;
  issued: string;
  billed: number;
  paid: number;
};

type DemoMemo = {
  id: string;
  customer: string;
  part?: string;
  issued: string;
  remaining: number;
  active: boolean;
};

// Amounts are integer dollars in this sample. ISO dates sort in issue order.
export function reconcileSampleInvoice(invoice: DemoInvoice, memos: DemoMemo[]) {
  const claim = invoice.billed - invoice.paid;
  const eligible = memos
    .filter((memo) => memo.active && memo.remaining > 0 &&
      memo.customer === invoice.customer && memo.issued < invoice.issued &&
      (!memo.part || memo.part === invoice.part))
    .sort((left, right) => left.issued.localeCompare(right.issued));
  const available = eligible.reduce((sum, memo) => sum + memo.remaining, 0);
  const shortfall = Math.max(0, claim - available);
  let remaining = shortfall === 0 ? claim : 0;
  const rows = eligible.map((memo) => {
    const allocated = Math.min(memo.remaining, remaining);
    remaining -= allocated;
    return { ...memo, allocated };
  });
  return { claim, available, shortfall, rows };
}
