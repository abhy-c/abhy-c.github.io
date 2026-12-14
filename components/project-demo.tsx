"use client";

import { FilingValuationDemo } from "@/components/filing-valuation-demo";
import { useState, type ReactNode } from "react";
import { sampleCashFlows, valueSampleForecast, reconcileSampleInvoice, type ProjectDemoSlug } from "@/lib/project-demo";

const money = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
});
const dollars = (amount: number) => money.format(amount);
const itemClass = "rounded-2xl border border-border bg-surface-strong/55 p-4";

function Options<T extends string>({
  label, options, selected, select,
}: {
  label: string;
  options: readonly T[];
  selected: T;
  select: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === selected}
          onClick={() => select(option)}
          className="rounded-xl border border-border px-3 py-2 text-sm font-semibold text-foreground hover:border-accent-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong aria-pressed:border-accent-strong aria-pressed:bg-accent-soft aria-pressed:text-accent-strong"
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function Panel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={itemClass}>
      <h3 className="text-sm font-semibold text-accent-strong">{label}</h3>
      <div className="mt-2 text-sm leading-6 text-foreground">{children}</div>
    </div>
  );
}

const excerpts = [
  { page: 2, title: "Travel approval", text: "Trips estimated above $750 require written manager approval before booking." },
  { page: 4, title: "Airfare changes", text: "If a carrier cancels a flight, employees can rebook within the same fare class without new approval." },
  { page: 6, title: "Meal reimbursement", text: "Meals are reimbursed up to $60 per day. Itemized receipts are required for any single meal above $25." },
] as const;

function AskDocDemo() {
  const [question, setQuestion] = useState("");
  const [search, setSearch] = useState("");
  const words = search.toLowerCase().match(/[a-z0-9]+/g) ?? [];
  const topics = [
    ["trip", "travel", "book", "booking", "manager", "approval", "approve", "750"],
    ["flight", "airline", "airfare", "cancel", "cancelled", "canceled", "rebook"],
    ["meal", "meals", "food", "dinner", "lunch", "receipt", "receipts", "reimburse"],
  ];
  const matches = excerpts.filter((_, index) =>
    words.some((word) => topics[index].includes(word)),
  );
  return (
    <div className="space-y-4">
      <form className="flex flex-wrap gap-2" onSubmit={(event) => { event.preventDefault(); setSearch(question.trim()); }}>
        <label htmlFor="policy-question" className="w-full text-sm font-semibold">Ask about the sample travel policy</label>
        <input id="policy-question" value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="For example, when do I need a receipt?" maxLength={300} className="min-w-0 flex-1 rounded-xl border border-border bg-surface px-4 py-3 text-foreground" />
        <button type="submit" className="button-primary" disabled={!question.trim()}>Find passages</button>
      </form>
      <div className="grid gap-3 md:grid-cols-2" aria-live="polite">
        <Panel label="Relevant passages">
          {!search ? <p>Ask about travel approval, cancelled flights, or meal receipts.</p> : matches.length ? (
            <ul className="space-y-3">
              {matches.map((match) => <li key={match.page}><p className="font-semibold">Page {match.page} · {match.title}</p><p>{match.text}</p></li>)}
            </ul>
          ) : <p>No matching passage found. Try asking about approval, flights, or meals.</p>}
        </Panel>
        <Panel label="Sample travel policy">
          <ul className="space-y-2">
            {excerpts.map((excerpt) => (
              <li key={excerpt.page} className={search && matches.includes(excerpt) ? "rounded-lg border border-accent-strong/45 bg-accent-soft/75 p-3" : "rounded-lg border border-border p-3 text-muted"}>
                <p className="font-semibold">Page {excerpt.page} · {excerpt.title}{search && matches.includes(excerpt) && <span className="ml-2 text-accent-strong">Matched</span>}</p>
                <p>{excerpt.text}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

const feedbackTurns = [
  { customer: "The app is slow.", reply: "What were you trying to do when it slowed down?", fields: ["Slow response", null, null, null] },
  { customer: "I was exporting orders. It took about ten minutes.", reply: "Were you still able to finish the export?", fields: ["Slow response", "Exporting orders", "Ten minutes", null] },
  { customer: "Yes. I used the CSV export and finished later.", reply: "Thanks. I’ve recorded the slow export, the time it cost, and the workaround.", fields: ["Slow response", "Exporting orders", "Ten minutes", "Used CSV export"] },
] as const;
const feedbackFields = ["Issue", "Task", "Time lost", "Workaround"];

function FeedbackDemo() {
  const [stage, setStage] = useState(0);
  const turn = feedbackTurns[stage];
  const covered = turn.fields.filter(Boolean).length;
  const complete = covered === feedbackFields.length;
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="button-primary disabled:cursor-default disabled:opacity-50" onClick={() => setStage((current) => Math.min(current + 1, feedbackTurns.length - 1))} disabled={complete}>Add next reply</button>
        <button type="button" className="button-secondary disabled:cursor-default disabled:opacity-50" onClick={() => setStage(0)} disabled={stage === 0}>Restart</button>
      </div>
      <div aria-live="polite" className="grid gap-3 md:grid-cols-2">
        <Panel label={"Conversation · Turn " + (stage + 1)}>
          <p className="font-semibold">Customer</p>
          <p>{turn.customer}</p>
          <p className="mt-3 font-semibold">Assistant</p>
          <p>{turn.reply}</p>
        </Panel>
        <Panel label={"Coverage · " + covered + " of " + feedbackFields.length + " example fields"}>
          <div className="mb-3 grid grid-cols-4 gap-1.5" aria-hidden="true">
            {turn.fields.map((field, index) => (
              <span key={feedbackFields[index]} className={field ? "h-1.5 rounded-full bg-accent-strong" : "h-1.5 rounded-full bg-border"} />
            ))}
          </div>
          <dl className="space-y-2">
            {turn.fields.map((field, index) => (
              <div key={feedbackFields[index]} className="flex flex-wrap justify-between gap-x-4 border-b border-border pb-1">
                <dt>{feedbackFields[index]}</dt>
                <dd className={field ? "font-semibold" : "text-muted"}>{field ?? "Missing"}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 font-semibold">{complete ? "Ready to close" : "Continue collecting feedback"}</p>
        </Panel>
      </div>
    </div>
  );
}

const modelUnits = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function RecordedFinanceDemo() {
  const [discount, setDiscount] = useState(7.15);
  const [growth, setGrowth] = useState(3);
  const { forecastValue, discountedTerminal, equity } = valueSampleForecast(discount, growth);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-5">
        <label className="grid gap-1 text-sm font-semibold">Discount rate · {discount.toFixed(2)}%
          <input type="range" min={5} max={15} step={0.05} value={discount} onChange={e => setDiscount(e.currentTarget.valueAsNumber)} />
        </label>
        <label className="grid gap-1 text-sm font-semibold">Terminal growth · {growth.toFixed(2)}%
          <input type="range" min={0} max={4} step={0.05} value={growth} onChange={e => setGrowth(e.currentTarget.valueAsNumber)} />
        </label>
        <button type="button" className="button-secondary" onClick={() => { setDiscount(7.15); setGrowth(3); }}>Reset to recorded run</button>
      </div>
      <Panel label="Illustrative equity value">
        <p aria-live="polite" className="text-2xl font-semibold tabular-nums">{modelUnits.format(equity)} model units</p>
        <dl className="mt-3 grid gap-2 text-sm">
          <div><dt>Present value of 12 quarters of cash flow</dt><dd>{modelUnits.format(forecastValue)}</dd></div>
          <div><dt>Present value of cash flow after quarter 12</dt><dd>{modelUnits.format(discountedTerminal)}</dd></div>
        </dl>
        <details className="mt-3 text-sm"><summary>Inspect the 12 recorded cash flows</summary>
          <ol className="mt-2 grid grid-cols-2 gap-1">{sampleCashFlows.map((flow, i) => <li key={i}>Q{i + 1} · {modelUnits.format(flow)}</li>)}</ol>
        </details>
      </Panel>
    </div>
  );
}

function FinanceDemo() {
  return <>
    <FilingValuationDemo />
    <details className="mt-5 rounded-xl border border-border p-4">
      <summary className="cursor-pointer font-semibold">Explore the original recorded sample run</summary>
      <div className="mt-3"><RecordedFinanceDemo /></div>
    </details>
  </>;
}

const extractionMethods = {
  "Text parser": { amount: 420, explanation: "The parsed rows add up to the printed total." },
  "Optical character recognition": { amount: 480, explanation: "One digit was misread. Review the original cell on page 2." },
} as const;
const statementRows = ["Hardware", "Installation", "Printed total"];

function ExtractionDemo() {
  const [method, select] = useState<keyof typeof extractionMethods>("Text parser");
  const result = extractionMethods[method];
  const difference = result.amount + 180 - 600;
  const values = [result.amount, 180, 600];
  return (
    <div className="space-y-4">
      <Options label="Example extraction method" options={["Text parser", "Optical character recognition"]} selected={method} select={select} />
      <div className="grid gap-3 md:grid-cols-2">
        <Panel label="Sample invoice · Page 2">
          <dl className="space-y-1">
            {statementRows.map((label, index) => (
              <div key={label} className="flex justify-between gap-2 border-b border-border py-2">
                <dt>{label}</dt><dd className="tabular-nums">{dollars([420, 180, 600][index])}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <div aria-live="polite">
          <Panel label={method + " output"}>
            <dl className="space-y-1">
              {statementRows.map((label, index) => (
                <div key={label} className={difference && index === 0 ? "flex justify-between gap-2 border-b border-accent-secondary py-2 text-accent-secondary" : "flex justify-between gap-2 border-b border-border py-2"}>
                  <dt>{label}</dt><dd className="tabular-nums">{dollars(values[index])}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 font-semibold">{difference ? `Flag · ${dollars(difference)} discrepancy` : "Check passed"}</p>
            <p>{result.explanation}</p>
          </Panel>
        </div>
      </div>
    </div>
  );
}

const deliveryStages = {
  "Product brief": { label: "Acceptance criteria", artifact: "Let account owners export order rows for a chosen date range.", detail: "Keep the first release to a synchronous CSV download from the existing Orders page.", status: "Ready for issue planning" },
  "Issue plan": { label: "Dependency and scope", artifact: "Validate the date range, then connect it to the CSV download.", detail: "The export depends on the date-range contract. Schedule large asynchronous exports as follow-up work.", status: "Ready for handoff" },
  "Handoff": { label: "Execution boundary", artifact: "Implement the export in the Orders view using the validated date filter.", detail: "Run the existing order tests and confirm the file matches the filter. Changes outside Orders need review.", status: "Ready for QA" },
  "QA review": { label: "Review finding", artifact: "The empty-range case downloads a header-only file without feedback.", detail: "Create a follow-up issue with the reproduction steps and an acceptance check for the empty state.", status: "Follow-up required" },
} as const;

function DeliveryDemo() {
  const [stage, select] = useState<keyof typeof deliveryStages>("Product brief");
  const current = deliveryStages[stage];
  return (
    <div className="space-y-4">
      <Options label="Delivery stage" options={["Product brief", "Issue plan", "Handoff", "QA review"]} selected={stage} select={select} />
      <div aria-live="polite" className="grid gap-3 md:grid-cols-[1.5fr_1fr]">
        <Panel label={current.label}>
          <p className="font-semibold">{current.artifact}</p>
          <p className="mt-2">{current.detail}</p>
        </Panel>
        <Panel label="Sample order export">
          <p className="font-semibold">{stage}</p>
          <p className="mt-2">{current.status}</p>
        </Panel>
      </div>
    </div>
  );
}

const invoices = {
  "Covered claim": { customer: "C-104", part: "P-7", issued: "2026-11-20", billed: 1_000, paid: 760 },
  "Shortfall": { customer: "C-104", part: "P-7", issued: "2026-11-20", billed: 1_000, paid: 620 },
} as const;
const memos = [
  { id: "CM-11", issued: "2026-10-04", customer: "C-104", part: "P-7", remaining: 150, active: true },
  { id: "CM-18", issued: "2026-11-01", customer: "C-104", remaining: 140, active: true },
  { id: "CM-20", issued: "2026-11-02", customer: "C-104", part: "P-9", remaining: 250, active: true },
];

function InvoiceDemo() {
  const [selection, select] = useState<keyof typeof invoices>("Covered claim");
  const invoice = invoices[selection];
  const result = reconcileSampleInvoice(invoice, memos);
  return (
    <div className="space-y-4">
      <Options label="Sample invoice" options={["Covered claim", "Shortfall"]} selected={selection} select={select} />
      <div className="grid gap-3 md:grid-cols-2" aria-live="polite">
        <Panel label="Invoice for part P-7">
          <p>{dollars(invoice.billed)} billed · {dollars(invoice.paid)} paid</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{dollars(result.claim)} claimed</p>
          <p className="mt-2 font-semibold">{result.shortfall ? `Manual review · ${dollars(result.shortfall)} short` : "Verified · fully covered"}</p>
        </Panel>
        <Panel label={"Eligible memos · " + dollars(result.available) + " available"}>
          <dl className="space-y-2">
            {result.rows.map((memo) => (
              <div key={memo.id} className="flex flex-wrap justify-between gap-x-3 border-b border-border pb-1">
                <dt className="font-semibold">{memo.id} <span className="font-normal text-muted">{dollars(memo.remaining)} available</span></dt>
                <dd className="tabular-nums">{dollars(memo.allocated)} allocated</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-muted">CM-20 is excluded because it covers a different part.</p>
        </Panel>
      </div>
    </div>
  );
}

const demos = {
  askdoc: { title: "Search a sample policy", detail: "Type your own question. This browser example matches keywords to sample passages.", View: AskDocDemo },
  "feedback-agents": { title: "Turn vague feedback into a usable record", detail: "Advance a scripted conversation and watch four example fields fill in.", View: FeedbackDemo },
  "finance-research-agent": { title: "Explore a filing-backed valuation", detail: "Compare Costco and Adobe, enter a dated share price, and inspect the filing evidence and sensitivity grids.", View: FinanceDemo },
  "pdfxtract-arena": { title: "Compare two extractions of the same invoice", detail: "Switch between prepared extraction results and check them against the source table.", View: ExtractionDemo },
  autopocock: { title: "Follow an export feature through delivery", detail: "Inspect the artifact and decision at each stage of an example workflow.", View: DeliveryDemo },
  "invoice-reconciliation": { title: "Reconcile a short-paid invoice", detail: "Compare two sample claims against the same credit memos.", View: InvoiceDemo },
} satisfies Record<ProjectDemoSlug, { title: string; detail: string; View: () => ReactNode }>;

export function ProjectDemo({ slug }: { slug: ProjectDemoSlug }) {
  const { title, detail, View } = demos[slug];
  return (
    <section id="demo" aria-labelledby="demo-heading" className="shell-card mt-8 scroll-mt-6 rounded-[2rem] p-5 sm:p-8">
      <p className="text-sm font-semibold text-accent-strong">{slug === "feedback-agents" ? "Scripted walkthrough" : "Interactive example"} · {slug === "finance-research-agent" ? "SEC filing snapshots" : "Sample data"}</p>
      <h2 id="demo-heading" className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      <p className="mb-5 mt-2 max-w-2xl text-sm leading-6 text-muted">{detail}</p>
      <View />
    </section>
  );
}
