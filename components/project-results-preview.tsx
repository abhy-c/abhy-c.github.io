const financeSteps = ["Company resolved", "Statements mapped", "12 quarters projected", "DCF exported"];
const invoices = [
  { id: "INV-001", claimed: "$300", available: "$0", shortfall: "$300" },
  { id: "INV-002", claimed: "$500", available: "$0", shortfall: "$500" },
  { id: "INV-003", claimed: "$400", available: "$200", shortfall: "$200" },
];

export function ProjectResultsPreview({ kind }: { kind: "finance-research-agent" | "invoice-reconciliation" }) {
  const finance = kind === "finance-research-agent";
  return (
    <figure className="mt-5 -mx-6 sm:mx-0 overflow-hidden rounded-xl border border-border bg-surface-strong">
      <div className="p-4 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-strong">{finance ? "Research run" : "Reconciliation results"}</p>
            <h3 className="mt-1 text-lg font-semibold text-foreground">{finance ? "From company to valuation" : "Three claims need review"}</h3>
          </div>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">Sample data</span>
        </div>
        {finance ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-sm text-muted">Illustrative equity value</p>
              <p className="mt-1 text-3xl font-semibold tracking-tight text-foreground">2,289.12</p>
              <p className="mt-1 text-xs text-muted">Model units · based on a stub dataset</p>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-3"><dt>Discount rate</dt><dd className="font-semibold">7.15%</dd></div>
                <div className="flex justify-between gap-3"><dt>Terminal growth</dt><dd className="font-semibold">3%</dd></div>
              </dl>
            </div>
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-sm font-semibold text-foreground">Completed steps</p>
              <ol className="mt-3 space-y-2 text-sm">{financeSteps.map((step) => <li key={step} className="flex items-center gap-2"><span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent-strong">✓</span>{step}</li>)}</ol>
              <p className="mt-4 border-t border-border pt-3 text-xs leading-5 text-muted">Exports include a DCF, income statement, assumptions, and validation report.</p>
            </div>
          </div>
        ) : (
          <div className="mt-4 space-y-2">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="rounded-xl border border-border bg-surface p-4">
                <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold text-foreground">{invoice.id}</p><span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">Needs review</span></div>
                <dl className="mt-3 grid grid-cols-3 gap-2 text-sm"><div><dt className="text-xs text-muted">Claimed</dt><dd className="mt-1 font-semibold">{invoice.claimed}</dd></div><div><dt className="text-xs text-muted">Available credit</dt><dd className="mt-1 font-semibold">{invoice.available}</dd></div><div><dt className="text-xs text-muted">Shortfall</dt><dd className="mt-1 font-semibold">{invoice.shortfall}</dd></div></dl>
              </div>
            ))}
            <p className="text-xs leading-5 text-muted">Each sample claim had insufficient eligible credit; none was allocated automatically.</p>
          </div>
        )}
      </div>
      <div className="border-t border-border bg-surface py-4 sm:p-6">
        <h4 className="px-4 sm:px-0 font-semibold">Watch a sample run</h4>
        <p className="my-2 px-4 sm:px-0 text-sm text-muted">15 seconds · Silent replay of run results · Sample data</p>
        <video controls playsInline preload="none" width={720} height={540} poster={`/runs/${kind}-closeup.jpg`} aria-label={finance ? "Run a company forecast and read the export" : "Check three invoices against available credit"} className="mx-auto h-auto w-full max-w-[720px] sm:rounded-lg">
          <source src={`/runs/${kind}-closeup.mp4`} type="video/mp4" />
        </video>
        <details className="mt-3 px-4 sm:px-0 text-sm"><summary className="cursor-pointer font-semibold">Read the run in text</summary>
          <p className="mt-2 leading-6">{finance ? "A Python client submits Example Company to the local research engine. Using its sample dataset, the engine maps statements, projects 12 quarters, and returns an equity value of 2,289.12 model units. The recording opens the exported DCF and shows free cash flow turning positive in the second quarter." : "Three sample invoices claim $300, $500, and $400 in credit. The verifier reads the invoice, credit memo, and prior usage files. Its review queue shows uncovered balances of $300, $500, and $200. Only the third invoice has any eligible credit."}</p>
        </details>
      </div>
      <figcaption className="border-t border-border bg-surface px-4 py-3 text-sm text-muted">{finance ? "A visual summary of an actual sample API run. The valuation is illustrative, not a real company analysis." : "A visual summary of an actual sample reconciliation run and its review queue."}</figcaption>
    </figure>
  );
}
