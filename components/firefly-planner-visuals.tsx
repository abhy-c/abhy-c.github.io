const fmt = (n: number) => n.toLocaleString("en-US");

export function AttemptBudgetChart({ balance, draftCredits, finalCredits, finalLabel = "Final attempt" }: {
  balance: number;
  draftCredits: number;
  finalCredits: number;
  finalLabel?: string;
}) {
  const total = draftCredits + finalCredits;
  const scale = Math.max(balance, total, 1);
  const pct = (n: number) => `${n / scale * 100}%`;
  const shortfall = Math.max(0, total - balance);
  return (
    <figure aria-label="Credit balance and planned spending" className="demo-budget mt-5 space-y-2.5 rounded-xl bg-surface-strong p-3 text-sm">
      <div className="flex justify-between gap-3"><span>Available balance</span><span className="tabular-nums">{fmt(balance)} credits</span></div>
      <div aria-hidden="true" className="h-2.5 overflow-hidden rounded-full bg-border/50"><div className="h-full bg-slate-600" style={{ width: pct(balance) }} /></div>
      <div className="flex justify-between gap-3"><span>Planned spending</span><span className="tabular-nums">{fmt(total)} credits</span></div>
      <div aria-hidden="true" className="relative flex h-3 overflow-hidden rounded-full bg-border/50">
        <div className="h-full bg-accent-secondary" style={{ width: pct(draftCredits) }} />
        <div className="h-full bg-accent-strong" style={{ width: pct(finalCredits) }} />
        {balance > 0 && shortfall > 0 && <span className="absolute inset-y-0 right-0 border-l-2 border-dashed border-white bg-amber-800" style={{ left: pct(balance) }} />}
      </div>
      <figcaption className="flex flex-wrap gap-x-4 gap-y-1 text-muted">
        {draftCredits > 0 && <span><span aria-hidden="true" className="mr-1.5 inline-block size-2.5 bg-accent-secondary" />Drafts · {fmt(draftCredits)}</span>}
        <span><span aria-hidden="true" className="mr-1.5 inline-block size-2.5 bg-accent-strong" />{finalLabel} · {fmt(finalCredits)}</span>
        {shortfall > 0 && <span className="demo-enter font-semibold text-amber-900">{fmt(shortfall)} credits over budget</span>}
      </figcaption>
    </figure>
  );
}

export const pilotRevenueExample = { accounts: 1_000, revenue: 120, generationCost: 80 } as const;

export function RevenueContributionChart({ revenue, generationCost }: { revenue: number; generationCost: number }) {
  const contribution = revenue - generationCost;
  return (
    <figure aria-label="How incremental revenue is split between generation cost and contribution" className="mt-4 border-t border-border pt-4">
      <div className="mb-2 flex flex-wrap justify-between gap-x-4 font-semibold text-foreground">
        <span>Where the extra revenue goes</span><span className="tabular-nums">${fmt(revenue)} total</span>
      </div>
      <div aria-hidden="true" className="flex h-4 overflow-hidden rounded-sm">
        <div className="bg-accent-secondary" style={{ width: `${generationCost / revenue * 100}%` }} />
        <div className="bg-accent-strong" style={{ width: `${contribution / revenue * 100}%` }} />
      </div>
      <figcaption className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1">
        <span><span aria-hidden="true" className="mr-1.5 inline-block size-2.5 bg-accent-secondary" />${fmt(generationCost)} generation cost</span>
        <span><span aria-hidden="true" className="mr-1.5 inline-block size-2.5 bg-accent-strong" />${fmt(contribution)} contribution</span>
      </figcaption>
    </figure>
  );
}
