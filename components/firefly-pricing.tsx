"use client";

import { useState } from "react";
import { demandCases, fundingCase, offers, type OfferId } from "@/lib/adobe-funding";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2 });
const signed = (value: number) => (value > 0 ? "+" : "") + usd.format(value);
const options: OfferId[] = ["credits", "addon"];
const names = { credits: "One-time pack", addon: "Annual upgrade" };
const strokes = { credits: "#75e7d0", addon: "#ffce78" };
const demandOptions = ["25% fewer buyers", "Base", "25% more buyers"] as const;

export function FireflyPricing() {
  const [demand, setDemand] = useState<keyof typeof demandCases>("Base");
  const [lag, setLag] = useState(1);
  const results = {
    credits: fundingCase("credits", demandCases[demand], lag),
    addon: fundingCase("addon", demandCases[demand], lag),
  };
  const { credits, addon } = results;
  const difference = addon.annualContribution - credits.annualContribution;
  const high = Math.max(0, credits.endCash, addon.endCash);
  const low = -Math.max(credits.peakCash, addon.peakCash);
  const x = (month: number) => 76 + 34 * month;
  const y = (cash: number) => 20 + 194 * (high - cash) / (high - low);
  const control = "cursor-pointer rounded-xl border border-border bg-surface px-3 py-2.5 text-sm font-semibold hover:border-accent aria-pressed:border-accent-strong aria-pressed:bg-accent-strong aria-pressed:text-white";

  return (
    <section id="demo" aria-labelledby="pricing-heading" className="shell-card mt-8 scroll-mt-6 overflow-hidden rounded-3xl">
      <div className="space-y-4 p-5 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="pricing-heading" className="text-2xl font-semibold tracking-tight">Compare the offers</h2>
          <span className="text-sm text-muted">Illustrative model · 1 million eligible accounts</span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <fieldset className="min-w-0">
            <legend className="mb-2 text-sm font-semibold">Buyer demand</legend>
            <div className="flex flex-wrap gap-1.5">
              {demandOptions.map((key) => (
                <button key={key} type="button" className={control} aria-pressed={key === demand}
                  onClick={() => setDemand(key)}>
                  {key === "Base" ? "Base case" : key.replace(" buyers", "")}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="grid gap-2 text-sm font-semibold">Payment arrives
            <select className={control} value={lag} onChange={e => setLag(Number(e.target.value))}>
              <option value={0}>Same month</option><option value={1}>1 month later</option><option value={2}>2 months later</option>
            </select>
          </label>
        </div>
      </div>

      <div className="grid border-y border-border lg:grid-cols-[1.25fr_1fr]">
        <figure className="flex min-w-0 flex-col justify-center bg-[#103b3c] px-4 py-6 text-white sm:p-7">
          <h3 className="text-lg font-semibold">Cumulative cash flow</h3>
          <p className="mt-1 text-sm text-[#c4e2df]">Change from keeping the current offer, in USD</p>
          <svg viewBox="0 0 568 254" className="my-3 w-full overflow-visible" role="img" aria-label={`Peak cash needed is ${usd.format(credits.peakCash)} for packs and ${usd.format(addon.peakCash)} for upgrades. Monthly values below.`}>
            <rect x={x(0)} y="10" width={x(2) - x(0)} height="212" fill="#ffffff" opacity=".08" />
            {[high, (high + low) / 2, low].map(value => (
              <g key={value}>
                <line x1={x(0)} x2={x(14)} y1={y(value)} y2={y(value)} stroke="#548080" strokeDasharray="3 5" />
                <text x="67" y={y(value)+5} textAnchor="end" fill="#d9efec" fontSize="16">{usd.format(value)}</text>
              </g>
            ))}
            <line x1={x(0)} x2={x(14)} y1={y(0)} y2={y(0)} stroke="#c4e2df" />
            {[0,2,5,8,11,14].map(month => <text key={month} x={x(month)} y="247" fill="#d9efec" fontSize="16" textAnchor="middle">{month}</text>)}
            {options.map(id => (
              <g key={id} stroke={strokes[id]}>
                <polyline points={results[id].months.map(m => `${x(m.month)},${y(m.balance)}`).join(" ")}
                  strokeDasharray={id === "addon" ? "10 6" : undefined} strokeWidth="4" strokeLinejoin="round" fill="none" />
                <circle cx={x(results[id].peakMonth)} cy={y(-results[id].peakCash)} r="6" fill={strokes[id]} />
              </g>
            ))}
          </svg>
          <figcaption className="text-sm">
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {options.map(id => <span key={id} className="flex items-center gap-2"><span className="w-6 border-t-[3px]" style={{ borderColor: strokes[id], borderStyle: id === "credits" ? "solid" : "dashed" }}/>{names[id]}</span>)}
            </div>
            <p className="mt-3 text-[#c4e2df]">Months since pilot start. Dots mark the largest cash shortfall.</p>
          </figcaption>
        </figure>
        <div className="flex min-w-0 items-center p-4 sm:p-6">
          <table className="w-full table-fixed text-right text-sm tabular-nums">
            <caption className="sr-only">Estimated results for each offer</caption>
            <thead><tr><th className="w-[38%]" scope="col"><span className="sr-only">Metric</span></th>
              {options.map(id => <th key={id} className="pb-3 pl-2 align-bottom text-accent-strong" scope="col">{names[id]}</th>)}
            </tr></thead>
            <tbody>{[
              ["Pilot cost", ...options.map(id => usd.format(offers[id].pilotBudget))],
              ["Buyers at scale", ...options.map(id => results[id].buyers.toLocaleString("en-US"))],
              ["Annual contribution", ...options.map(id => signed(results[id].annualContribution))],
              ["Peak cash needed", ...options.map(id => usd.format(results[id].peakCash))],
              ["Cash at month 14", ...options.map(id => signed(results[id].endCash))],
              ["Payback", ...options.map(id => results[id].payback ? `Month ${results[id].payback}` : "Not within 14 mo.")],
            ].map(([metric, ...values]) => (
              <tr key={metric} className="border-t border-border">
                <th scope="row" className="py-3 text-left font-medium text-muted">{metric}</th>
                {values.map((value, i) => <td key={options[i]} className="py-3 pl-1 font-semibold">{value}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
      <div className="bg-surface-strong px-5 py-4 leading-7 sm:px-7" role="status">
        <strong>{difference > 0 ? "The upgrade" : "The pack"} contributes {usd.format(Math.abs(difference))} more per year at full scale.</strong>{" "}
        The pack needs {usd.format(addon.peakCash - credits.peakCash)} less cash at its lowest point.
      </div>
      <details className="border-t border-border px-5 py-4 text-sm leading-6 sm:px-7">
        <summary className="cursor-pointer font-semibold text-accent-strong">Assumptions and monthly cash flow</summary>
        <div className="mt-4 max-w-3xl space-y-3">
          <p>These are hypothetical prices and costs. In the base case, 25% of accounts buy two $30 packs a year. In the alternative, 20% buy a $120 annual upgrade. Changing demand adjusts both buyer counts by the same percentage.</p>
          <p>Each pack buyer displaces $8 of existing sales and costs $28 a year to serve. Each upgrade buyer displaces $10 and costs $52. Other accounts cost $12 each, up from $10 today. Annual contribution subtracts displaced sales, extra usage costs and annual fixed costs ($4M for packs or $8M for upgrades).</p>
          <p>Months 1 and 2 cover the pilot. Launch costs $750K for packs or $1.5M for upgrades. The rollout reaches 20% of accounts for three months, 50% for three more, then 100%. Annual amounts are spread monthly. Only new receipts move with the payment delay. Peak cash includes pilot and launch spending.</p>
          <table className="w-full text-right tabular-nums">
            <caption className="sr-only">Cumulative month-end cash relative to the current offer</caption>
            <thead><tr><th scope="col" className="text-left">Month</th><th scope="col">Pack</th><th scope="col">Upgrade</th></tr></thead>
            <tbody>{credits.months.map(row => (
              <tr key={row.month} className="border-t border-border">
                <th scope="row" className="text-left font-normal">{row.month}</th>
                <td>{signed(row.balance)}</td><td>{signed(addon.months[row.month].balance)}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
