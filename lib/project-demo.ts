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

export function forecastCashFlow(base: number, growth: number, discount: number) {
  return Array.from({ length: 3 }, (_, index) => {
    const year = index + 1;
    const cashFlow = base * (1 + growth) ** year;
    return { year, cashFlow, presentValue: cashFlow / (1 + discount) ** year };
  });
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
