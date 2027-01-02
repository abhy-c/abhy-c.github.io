"use client";

import { useState } from "react";
import snapshot from "@/lib/filing-valuation-snapshot.json";
import { csvReport, download } from "@/lib/report";
import type { ClosingQuote } from "@/lib/closing-quote";
import type { Filing } from "@/lib/sec-filings";
import {
  forecast,
  impliedAssumptions,
  type AnnualBase,
  type AnnualAssumptions,
} from "@/lib/filing-valuation";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const percent = (value: number) => `${(value * 100).toFixed(2)}%`;
const shift = (value: number) => `${value > 0 ? "+" : ""}${(value * 100).toFixed(2)} pp`;
const fields = {
  total_debt: "Total long-term debt",
  revenue: "Revenue",
  operating_income: "Operating income",
  operating_cash_flow: "Operating cash flow",
  depreciation: "Depreciation and amortization",
  capex: "Capital expenditure",
  cash: "Cash and equivalents",
  short_term_investments: "Short-term investments",
  short_term_borrowings: "Short-term borrowings",
  debt_current: "Current long-term debt",
  debt_noncurrent: "Long-term debt",
  diluted_shares: "Weighted average diluted shares",
};

type Grid = { rows: number[]; columns: number[]; values: (number | null)[][] };
function Sensitivity({
  title,
  grid,
  rowLabel,
  columnLabel,
  format,
}: {
  title: string;
  grid: Grid;
  rowLabel: string;
  columnLabel: string;
  format: (value: number) => string;
}) {
  return (
    <div
      className="min-w-0 overflow-x-auto rounded-xl border border-border"
      tabIndex={0}
      role="region"
      aria-label={title}
    >
      <table className="w-full text-left text-xs tabular-nums">
        <caption className="px-3 pt-3 text-left text-sm font-semibold">
          {title} <span className="font-normal text-muted">(USD/share)</span>
        </caption>
        <thead>
          <tr>
            <th scope="col" className="p-2">
              {rowLabel} ↓<br />
              {columnLabel} →
            </th>
            {grid.columns.map((c) => (
              <th scope="col" key={c} className="p-2 whitespace-nowrap">
                {format(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.rows.map((r, i) => (
            <tr key={r} className="border-t border-border">
              <th scope="row" className="p-2 whitespace-nowrap">
                {format(r)}
              </th>
              {grid.values[i].map((v, j) => (
                <td
                  key={grid.columns[j]}
                  className={`p-2 whitespace-nowrap ${i === 2 && j === 2 ? "bg-accent-secondary-soft font-semibold" : ""}`}
                >
                  {v == null ? "—" : money.format(v)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

type Model = {
  ticker: string;
  name: string;
  as_of: string;
  base: AnnualBase;
  assumptions: AnnualAssumptions;
  annual: Filing;
  quarterly?: Filing;
  omissions: string[];
  quote?: ClosingQuote | null;
};
const adobe: Model = {
  ...snapshot,
  name: "Adobe",
  annual: snapshot.filings["10-K"],
  quarterly: snapshot.filings["10-Q"],
  omissions: [],
};
const control = "min-h-11 min-w-0 rounded-lg border border-border bg-surface px-3 text-base";
const knobs = [
  ["g1", "Year 1 growth", -30, 60],
  ["g10", "Year 10 growth", -10, 20],
  ["marginT", "Year 10 operating margin", -50, 100],
  ["wacc", "Discount rate", 1, 30],
  ["tg", "Terminal growth", -3, 8],
  ["tax", "Tax rate", 0, 50],
  ["daPct", "Depreciation / revenue", 0, 60],
  ["capexPct", "Capex / revenue", 0, 60],
  ["nwcPct", "Working capital / sales change", -30, 50],
] as const;

export function FilingValuationDemo() {
  const [model, setModel] = useState(adobe);
  const [ticker, setTicker] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  function load(next: Model) {
    setModel(next);
    setVersion((v) => v + 1);
    setError("");
  }
  return (
    <div className="space-y-4">
      <form
        className="flex flex-wrap items-end gap-2"
        onSubmit={async (e) => {
          e.preventDefault();
          const symbol = ticker.trim().toUpperCase();
          setBusy(true);
          setError("");
          try {
            const origin = location.hostname === "abhy-c.github.io" ? "https://abhyudai-chauhan.vercel.app" : "";
            const response = await fetch(origin + "/api/filings?ticker=" + encodeURIComponent(symbol), {
              signal: AbortSignal.timeout(24000),
            });
            const data = await response.json();
            if (!response.ok || data.ticker !== symbol || !data.annual)
              setError(data.error || "No filing returned.");
            else load(data);
          } catch {
            setError("Could not reach SEC data. Try again later or use the saved Adobe example.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <label className="grid gap-1 text-sm font-semibold">
          US ticker
          <input
            className={control + " w-36 uppercase"}
            placeholder="AAPL"
            required
            maxLength={10}
            disabled={busy}
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
          />
        </label>
        <button className="button-primary" disabled={busy}>
          {busy ? "Checking SEC…" : "Load filings"}
        </button>
        <button
          type="button"
          className="button-secondary"
          disabled={busy}
          onClick={() => {
            setTicker("");
            load(adobe);
          }}
        >
          Adobe example
        </button>
      </form>
      {error && (
        <p role="alert" className="text-sm text-red-800">
          {error} Still showing {model.ticker}.
        </p>
      )}
      <div className="rounded-xl bg-[#103e3e] p-4 text-white" role="status">
        <p className="text-xs font-bold uppercase tracking-wider text-[#a6e5dc]">
          {model === adobe ? "Saved example" : "SEC lookup"} · {model.as_of}
        </p>
        <h3 className="mt-1 text-xl font-semibold">
          {model.name} · {model.ticker}
        </h3>
        <p className="text-sm">
          {model.annual.source.form} ending {model.annual.source.period_end} · Filed {model.annual.source.filed}
        </p>
      </div>
      <p className="text-sm text-muted">
        For operating companies reporting in US dollars. Excludes banks, insurers and funds from the intended use.
        Figures may be cached for several hours. Starting rates are illustrative. Review the inputs before relying
        on any result.
      </p>
      {model.annual.facts.capex?.tag === "us-gaap:PaymentsToAcquireProductiveAssets" && (
        <p className="text-sm text-muted">
          Capex uses purchases of productive assets, which can include intangible assets as well as equipment.
        </p>
      )}
      {!!model.omissions.length && (
        <p className="rounded-lg bg-accent-secondary-soft p-3 text-sm">
          Assumed zero where tags were missing: {model.omissions.map((k) => k.replaceAll("_", " ")).join(", ")}.
          Check the filing and adjust net cash below.
        </p>
      )}
      <ModelView key={version} model={model} />
    </div>
  );
}

function ModelView({ model }: { model: Model }) {
  const [price, setPrice] = useState(model.quote?.price.toString() ?? "");
  const [date, setDate] = useState(model.quote?.date ?? model.as_of);
  const [a, setA] = useState(model.assumptions);
  const [net, setNet] = useState(String(model.base.net_cash / 1e6));
  const base = { ...model.base, net_cash: Number(net) * 1e6 };
  const { annual, quarterly } = model;
  const entered = Number(price);
  const usingClose = model.quote && entered === model.quote.price && date === model.quote.date;
  const validPrice = Number.isFinite(entered) && entered > 0 && !!date;
  const valid = a.wacc > a.tg && !!net.trim() && Number.isFinite(base.net_cash);
  const valuation = valid ? forecast(base, a) : null;
  const perShare = valuation?.perShare ?? 0;
  const implied = valuation && valuation.terminal > 0 && validPrice ? impliedAssumptions(base, a, entered) : null;
  const steps = [-2, -1, 0, 1, 2];
  function grid(r: number[], c: number[], change: (x: number, y: number) => AnnualAssumptions) {
    return {
      rows: r,
      columns: c,
      values: r.map((x) =>
        c.map((y) => {
          const test = change(x, y);
          if (test.wacc - test.tg <= 1e-8) return null;
          const scenario = forecast(base, test);
          return scenario.terminal > 0 ? scenario.perShare : null;
        }),
      ),
    };
  }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">Ten-year forecast</h3>
        <button
          className="reading-link text-sm"
          onClick={() => {
            setA(model.assumptions);
            setNet(String(model.base.net_cash / 1e6));
          }}
        >
          Reset assumptions
        </button>
      </div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
        {knobs.map(([k, label, min, max]) => (
          <label key={k} className="grid min-w-0 gap-1 text-sm">
            <span className="flex flex-wrap justify-between gap-1">
              {label}
              <strong className="tabular-nums text-accent-strong">{percent(a[k])}</strong>
            </span>
            <input
              type="range"
              aria-label={label}
              aria-valuetext={percent(a[k])}
              className="w-full min-w-0"
              min={Math.min(min, Math.floor(model.assumptions[k] * 100))}
              max={Math.max(max, Math.ceil(model.assumptions[k] * 100))}
              step=".05"
              value={a[k] * 100}
              onChange={(e) => setA({ ...a, [k]: e.currentTarget.valueAsNumber / 100 })}
            />
          </label>
        ))}
      </div>
      <label className="flex flex-wrap items-center gap-2 text-sm">
        Net cash after debt ($M)
        <input
          className={control + " w-40"}
          type="number"
          step="any"
          value={net}
          onChange={(e) => setNet(e.target.value)}
        />
      </label>
      {model.assumptions.capexPct > 1 && (
        <p className="rounded-lg bg-accent-secondary-soft p-3 text-sm">
          Reported capex was {percent(model.assumptions.capexPct)} of annual revenue. This model holds
          capex and depreciation ratios constant for ten years. Review both ratios and the year 10 margin
          before using this model for a company expanding rapidly.
        </p>
      )}
      {!valuation ? (
        <p role="alert" className="text-red-800">
          Enter net cash and keep the discount rate above terminal growth.
        </p>
      ) : valuation.terminal <= 0 ? (
        <div className="space-y-2 text-sm" role="status">
          {model.quote && <p>Alpha Vantage closing price · {money.format(model.quote.price)} on {model.quote.date}.</p>}
          <p>Year 10 free cash flow is {money.format(valuation.years[9].cashFlow / 1e6)}M.
            A growing perpetuity needs positive cash flow. Adjust the margin and reinvestment assumptions
            above to explore a scenario with positive cash flow.</p>
        </div>
      ) : (
        <>
          <div className="rounded-xl border border-border bg-surface-strong p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div aria-live="polite">
                <p className="text-sm">Model value per share</p>
                <strong className="wrap-anywhere text-3xl tabular-nums text-accent-strong">
                  {money.format(perShare)}
                </strong>
              </div>
              <button
                className="button-primary"
                onClick={() =>
                  download(
                    model.ticker + "-dcf.csv",
                    csvReport([
                      ["Ticker", model.ticker],
                      [annual.source.form, annual.source.url],
                      ["Period end", annual.source.period_end],
                      ["Model value per share", perShare],
                      ...(validPrice ? [
                        ["Comparison price USD", entered],
                        ["Price date", date],
                        ["Price source", usingClose ? "Alpha Vantage close" : "Manual"],
                        ["Model vs price (decimal)", perShare / entered - 1],
                      ] : []),
                      ["Net cash USD", base.net_cash],
                      ["Diluted shares", base.shares],
                      ["Starting revenue", base.revenue],
                      ["Starting margin", base.margin],
                      ...knobs.map(([k, label]) => [label + " (decimal)", a[k]]),
                      ["Discounted terminal value", valuation.terminal],
                      ["Equity USD", valuation.equity],
                      ["Year", "Revenue USD", "Operating margin", "Free cash flow USD", "Present value USD"],
                      ...valuation.years.map((y) => [y.year, y.revenue, y.margin, y.cashFlow, y.discounted]),
                    ]),
                  )
                }
              >
                Download model CSV
              </button>
            </div>
            <p className="mt-3 text-sm">
              Discounted cash flows {money.format(valuation.presentValue / 1e6)}M · Discounted terminal value{" "}
              {money.format(valuation.terminal / 1e6)}M · Equity {money.format(valuation.equity / 1e6)}M
            </p>
            <details className="mt-3 text-sm">
              <summary className="cursor-pointer font-semibold">Annual forecast ($M)</summary>
              <div className="overflow-auto">
                <table className="mt-2 w-full text-right text-xs tabular-nums">
                  <thead>
                    <tr>
                      {["Year", "Revenue", "Margin", "Free cash flow", "Present value"].map((h) => (
                        <th className="p-2" key={h}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {valuation.years.map((y) => (
                      <tr className="border-t border-border" key={y.year}>
                        {[
                          y.year,
                          money.format(y.revenue / 1e6),
                          percent(y.margin),
                          money.format(y.cashFlow / 1e6),
                          money.format(y.discounted / 1e6),
                        ].map((v, i) => (
                          <td key={i} className="p-2">
                            {v}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
          <div className="flex flex-wrap items-end gap-4">
            <label className="grid gap-1 text-sm font-semibold">
              Share price (USD)
              <input
                className="w-36 rounded-lg border border-border bg-surface p-2"
                type="number"
                min=".01"
                step="any"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </label>
            <label className="grid gap-1 text-sm font-semibold">
              Price date
              <input
                className="rounded-lg border border-border bg-surface p-2"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
          </div>
          {model.quote ? (
            <p className="text-sm text-muted">
              Alpha Vantage closing price · {money.format(model.quote.price)} on {model.quote.date}.
              {!usingClose && (
                <button className="reading-link ml-2" onClick={() => {
                  setPrice(String(model.quote!.price));
                  setDate(model.quote!.date);
                }}>Use closing price</button>
              )}
            </p>
          ) : model !== adobe && (
            <p className="text-sm text-muted">Closing price unavailable. Enter a price and date above.</p>
          )}
          <div className="rounded-xl border border-border bg-surface p-4" aria-live="polite">
            <div className="space-y-3 text-sm tabular-nums">
              {(
                [
                  ["Base case", perShare],
                  [usingClose ? "Closing price" : "Your price", validPrice ? entered : 0],
                ] as const
              ).map(([label, value]) => (
                <div key={label}>
                  <div className="mb-1 flex flex-wrap justify-between gap-x-2">
                    <span>{label}</span>
                    <strong className="break-all">
                      {label === "Base case" || value ? money.format(value) + " per share" : "Enter a price"}
                    </strong>
                  </div>
                  <div className="demo-track" aria-hidden="true">
                    <span
                      className={`demo-fill ${label === "Base case" ? "bg-accent-strong" : "bg-[#b77b21]"}`}
                      style={{
                        transform: `scaleX(${Math.max(0, value) / Math.max(0.01, perShare, validPrice ? entered : 0)})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            {validPrice && (
              <p className="mt-3 text-sm font-semibold">
                Model value is {percent(Math.abs(perShare / entered - 1))} {perShare >= entered ? "above" : "below"} the comparison price.
              </p>
            )}
            <h3 className="mt-3 font-semibold">Reverse DCF</h3>
            {implied ? (
              <>
                <p className="my-2 text-sm text-muted">
                  Solves for one assumption at a time at {money.format(entered)} on {date}. Changing the price date
                  labels the comparison and leaves the filing snapshot fixed.
                </p>
                <dl className="demo-enter grid gap-2 text-sm tabular-nums sm:grid-cols-3">
                  {(
                    [
                      ["Constant revenue growth", implied.growth],
                      ["Discount rate", implied.wacc],
                      ["Terminal operating margin", implied.margin],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd className="font-semibold">{value == null ? "Outside model range" : percent(value)}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : (
              <p className="mt-2 text-sm text-muted">
                Enter a positive share price and date to see what assumptions it implies.
              </p>
            )}
          </div>
          <Sensitivity
            title="Discount rate and terminal growth"
            grid={grid(
              steps.map((i) => a.wacc + i * 0.005),
              steps.map((i) => a.tg + i * 0.005),
              (wacc, tg) => ({ ...a, wacc, tg }),
            )}
            rowLabel="Discount rate"
            columnLabel="Terminal growth"
            format={percent}
          />
          <Sensitivity
            title="Revenue growth and terminal margin shifts"
            grid={grid(
              steps.map((i) => i * 0.01),
              steps.map((i) => i * 0.01),
              (g, m) => ({ ...a, g1: a.g1 + g, g10: a.g10 + g, marginT: a.marginT + m }),
            )}
            rowLabel="Growth shift"
            columnLabel="Margin shift"
            format={shift}
          />
        </>
      )}
      <details className="rounded-xl border border-border p-4" open>
        <summary className="cursor-pointer font-semibold">SEC sources and reported inputs</summary>
        {(quarterly ? [annual, quarterly] : [annual]).map((filing) => (
          <div key={filing.source.accession} className="mt-3">
            <a className="reading-link font-semibold" href={filing.source.url}>
              SEC {filing.source.form} · {filing.source.period_end}
            </a>
            <p className="text-xs text-muted">
              Filed {filing.source.filed} · {filing.source.accession}
            </p>
            <dl className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {Object.entries(filing.facts).map(([key, fact]) => (
                <div key={key} className="rounded-lg border border-border p-2 text-sm">
                  <dt>{key === "total_debt" && filing.facts.debt_current && filing.facts.debt_noncurrent
                    ? "Debt note (excluded from calculation)" : fields[key as keyof typeof fields]}</dt>
                  <dd className="font-semibold">
                    {fact.unit === "USD"
                      ? money.format(fact.value / 1e6) + "M"
                      : (fact.value / 1e6).toLocaleString("en-US") + "M shares"}
                  </dd>
                  <dd className="wrap-anywhere text-xs text-muted">
                    {fact.tag} · {fact.period_start ? `${fact.period_start} to ` : ""}
                    {fact.source.period_end}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </details>
    </div>
  );
}
