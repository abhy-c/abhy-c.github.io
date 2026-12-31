"use client";

import { useState } from "react";
import snapshot from "@/lib/filing-valuation-snapshot.json";
import { impliedAssumptions } from "@/lib/filing-valuation";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const percent = (value: number) => `${(value * 100).toFixed(2)}%`;
const shift = (value: number) => `${value > 0 ? "+" : ""}${(value * 100).toFixed(2)} pp`;
const fields = {
  revenue: "Revenue", operating_income: "Operating income", operating_cash_flow: "Operating cash flow",
  depreciation: "Depreciation and amortization", capex: "Capital expenditure",
  cash: "Cash and equivalents", short_term_investments: "Short-term investments",
  short_term_borrowings: "Short-term borrowings", debt_current: "Current long-term debt",
  debt_noncurrent: "Long-term debt", diluted_shares: "Weighted average diluted shares",
};

type Grid = { rows: number[]; columns: number[]; values: (number | null)[][] };
function Sensitivity({ title, grid, rowLabel, columnLabel, format }: {
  title: string; grid: Grid; rowLabel: string; columnLabel: string; format: (value: number) => string;
}) {
  return (
    <div className="min-w-0 overflow-x-auto rounded-xl border border-border" tabIndex={0} role="region" aria-label={title}>
      <table className="w-full text-left text-xs tabular-nums">
        <caption className="px-3 pt-3 text-left text-sm font-semibold">{title} <span className="font-normal text-muted">(USD/share)</span></caption>
        <thead><tr><th scope="col" className="p-2">{rowLabel} ↓<br />{columnLabel} →</th>{grid.columns.map(c => <th scope="col" key={c} className="p-2 whitespace-nowrap">{format(c)}</th>)}</tr></thead>
        <tbody>{grid.rows.map((r, i) => <tr key={r} className="border-t border-border">
          <th scope="row" className="p-2 whitespace-nowrap">{format(r)}</th>
          {grid.values[i].map((v, j) => <td key={grid.columns[j]} className={`p-2 whitespace-nowrap ${i === 2 && j === 2 ? "bg-accent-secondary-soft font-semibold" : ""}`}>{v == null ? "—" : money.format(v)}</td>)}
        </tr>)}</tbody>
      </table>
    </div>
  );
}

export function FilingValuationDemo() {
  const [price, setPrice] = useState("");
  const [date, setDate] = useState(snapshot.as_of);
  const entered = Number(price);
  const validPrice = Number.isFinite(entered) && entered > 0 && !!date;
  const implied = validPrice ? impliedAssumptions(snapshot.base, snapshot.assumptions, entered) : null;
  const annual = snapshot.filings["10-K"];
  const quarterly = snapshot.filings["10-Q"];

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted">Adobe (ADBE) · SEC filing snapshot through {snapshot.as_of}. The 10-year model starts from the annual filing. The quarterly filing is shown separately.</p>
      <div className="flex flex-wrap items-end gap-4">
        <label className="grid gap-1 text-sm font-semibold">Share price (USD)
          <input className="w-36 rounded-lg border border-border bg-surface p-2" type="number" min=".01" step=".01" value={price} onChange={e => setPrice(e.target.value)} />
        </label>
        <label className="grid gap-1 text-sm font-semibold">Price date
          <input className="rounded-lg border border-border bg-surface p-2" type="date" value={date} onChange={e => setDate(e.target.value)} />
        </label>
      </div>
      <div className="rounded-xl border border-border bg-surface p-4" aria-live="polite">
        <div className="space-y-3 text-sm tabular-nums">
          {([["Base case", snapshot.perShare], ["Your price", validPrice ? entered : 0]] as const).map(([label, value]) =>
            <div key={label}>
              <div className="mb-1 flex flex-wrap justify-between gap-x-2">
                <span>{label}</span>
                <strong className="break-all">{value ? money.format(value) + " per share" : "Enter a price"}</strong>
              </div>
              <div className="demo-track" aria-hidden="true">
                <span className={`demo-fill ${label === "Base case" ? "bg-accent-strong" : "bg-[#b77b21]"}`}
                  style={{ transform: `scaleX(${value / Math.max(snapshot.perShare, validPrice ? entered : 0)})` }} />
              </div>
            </div>)}
        </div>
        <h3 className="mt-3 font-semibold">Reverse DCF</h3>
        {implied ? <><p className="my-2 text-sm text-muted">Solves for one assumption at a time at {money.format(entered)} on {date}. Changing the price date labels the comparison and leaves the filing snapshot fixed.</p>
          <dl className="demo-enter grid gap-2 text-sm tabular-nums sm:grid-cols-3">
            {([["Constant revenue growth", implied.growth], ["Discount rate", implied.wacc], ["Terminal operating margin", implied.margin]] as const).map(([label, value]) =>
              <div key={label}><dt>{label}</dt><dd className="font-semibold">{value == null ? "Outside model range" : percent(value)}</dd></div>)}
          </dl></> : <p className="mt-2 text-sm text-muted">Enter a positive share price and date to see what assumptions it implies.</p>}
      </div>
      <Sensitivity title="Discount rate and terminal growth" grid={snapshot.grids.wacc_terminal_growth} rowLabel="Discount rate" columnLabel="Terminal growth" format={percent} />
      <Sensitivity title="Revenue growth and terminal margin shifts" grid={snapshot.grids.growth_margin_shifts} rowLabel="Growth shift" columnLabel="Margin shift" format={shift} />
      <details className="rounded-xl border border-border p-4" open>
        <summary className="cursor-pointer font-semibold">SEC sources and reported inputs</summary>
        {[annual, quarterly].map(filing => (
          <div key={filing.source.accession} className="mt-3">
            <a className="reading-link font-semibold" href={filing.source.url}>SEC {filing.source.form} · {filing.source.period_end}</a>
            <p className="text-xs text-muted">Filed {filing.source.filed} · {filing.source.accession}</p>
            <dl className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {Object.entries(filing.facts).map(([key, fact]) => <div key={key} className="rounded-lg border border-border p-2 text-sm">
                <dt>{fields[key as keyof typeof fields]}</dt>
                <dd className="font-semibold">{fact.unit === "USD" ? money.format(fact.value / 1e6) + "M" : (fact.value / 1e6).toLocaleString("en-US") + "M shares"}</dd>
                <dd className="wrap-anywhere text-xs text-muted">{fact.tag} · {fact.period_start ? `${fact.period_start} to ` : ""}{fact.source.period_end}</dd>
              </div>)}
            </dl>
          </div>
        ))}
      </details>
    </div>
  );
}
