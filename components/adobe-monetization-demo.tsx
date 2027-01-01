"use client";

import { useState } from "react";
import { base, evaluateScenario, fields, inputs, presets, type Scenario } from "@/lib/adobe-monetization";

const number = new Intl.NumberFormat("en-US");
const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const budget = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2 });
const signed = (value: number) => (value > 0 ? "+" : "") + budget.format(value);
const rate = (percent: number) => percent.toFixed(2) + "%";

export function AdobeMonetizationDemo() {
  const [scenario, setScenario] = useState<Scenario>(base);
  const [paidOverride, setPaidOverride] = useState<number>();
  const result = evaluateScenario(scenario, paidOverride);
  const selected = paidOverride === undefined ? Object.entries(presets).find(([, preset]) => fields.every((key) => preset[key] === scenario[key]))?.[0] : undefined;
  const status = result.contribution > 0 ? "Above break-even" : result.contribution === 0 ? "At break-even" : "Below break-even";
  const target = result.maxViable ?? result.breakEven;
  const thresholdLabel = result.maxViable ? "Maximum viable conversion" : "Break-even conversion";
  const metrics = [
    ["Net revenue lift", signed(result.revenue), `${budget.format(result.grossRevenue)} tier sales less ${budget.format(result.lostRevenue)} displaced`],
    ["Cost change", signed(result.cost), `${signed(result.servingCost)} serving, ${budget.format(scenario.fixed)} fixed`],
    ["Contribution vs. bundle", signed(result.contribution), status],
  ];

  return (
    <section aria-labelledby="scenario-heading" className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="border-b border-border bg-surface-strong p-5 sm:p-6">
        <p className="eyebrow">Illustrative assumptions · 12-month steady state</p>
        <h2 id="scenario-heading" className="mt-2 text-2xl font-semibold">Build a scenario</h2>
        <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Scenario presets">
          {Object.entries(presets).map(([name, preset]) => (
            <button key={name} type="button" aria-pressed={selected === name} onClick={() => { setScenario(preset); setPaidOverride(undefined); }}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm font-medium ${selected === name ? "border-accent bg-accent text-white" : "border-border bg-surface text-muted hover:border-accent"}`}>
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="min-w-0 space-y-4">
          {fields.map((key) => {
            const field = inputs[key];
            const value = scenario[key];
            const sliderValue = key === "conversion" && paidOverride !== undefined ? Math.round(result.conversion) : value;
            const formatted = field.unit === "percent" ? (paidOverride === undefined ? `${value}%` : `≈${rate(result.conversion)} (exact account count)`) : field.unit === "usd" ? dollars.format(value) : number.format(value);
            return (
              <div key={key}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <label className="text-sm font-medium" htmlFor={`adobe-${key}`}>{field.label}</label>
                  <span aria-hidden="true" className="text-sm font-semibold tabular-nums">{formatted}</span>
                </div>
                <input id={`adobe-${key}`} type="range" min={field.min} max={field.max} step={field.step}
                  value={sliderValue} aria-valuetext={formatted} className="mt-1 block h-7 w-full cursor-pointer accent-accent"
                  onChange={(e) => {
                    const next = e.target.valueAsNumber;
                    if (key === "eligible" || key === "conversion") setPaidOverride(undefined);
                    setScenario((current) => ({ ...current, [key]: next }));
                  }} />
              </div>
            );
          })}
          <p className="text-sm text-muted">Dollar inputs are annual. Non-upgraders still pay for the existing bundle; they just don’t buy the add-on. The model excludes rollout timing, churn, taxes, and company-wide overhead.</p>
        </div>
        <div className="min-w-0 space-y-4">
          <dl className="grid gap-2 sm:grid-cols-3">
            {metrics.map(([label, value, note]) => (
              <div key={label} className="min-w-0 rounded-lg border border-border bg-surface-strong p-3">
                <dt className="text-sm font-medium">{label}</dt>
                <dd className="my-1 text-2xl font-semibold tabular-nums">{value}</dd>
                <dd className="text-sm text-muted">{note}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-xl border border-border bg-accent-soft p-4">
            <h3 className="font-semibold">{thresholdLabel}</h3>
            {target ? (
              <>
                <p className="mt-1 text-3xl font-semibold tabular-nums">≈{rate(target.rate)}</p>
                <p className="mt-1 text-sm text-muted">{number.format(target.accounts)} upgrades {result.maxViable ? "at most before contribution turns negative" : "needed to cover incremental costs"}. Current: {number.format(result.paid)} upgrades.</p>
                <div className="mt-4 h-3 rounded-full bg-surface ring-1 ring-accent/30" aria-hidden="true">
                  <div className="relative h-full rounded-full">
                    <div className="h-full rounded-full bg-accent" style={{ width: `${result.conversion}%` }} />
                    <div className="absolute -inset-y-1 w-0.5 -translate-x-1/2 rounded bg-foreground" style={{ left: `${target.rate}%` }} />
                  </div>
                </div>
                <p className="mt-2 text-sm text-muted">Teal = current conversion. Marker = threshold. This is a 12-month contribution threshold, not a cash payback date.</p>
                <button type="button" onClick={() => setPaidOverride(target.accounts)} className="mt-3 cursor-pointer rounded-lg border border-accent bg-surface px-3 py-1.5 text-sm font-semibold text-accent-strong">Try the threshold</button>
              </>
            ) : (
              <p className="mt-2 text-sm text-muted">Not reachable at any conversion rate with these inputs.</p>
            )}
            {result.unitLift <= 0 && <p className="mt-2 text-sm text-muted">Each additional upgrade changes contribution by {dollars.format(result.unitLift)}. More adoption alone cannot improve this case.</p>}
          </div>
          <details className="rounded-lg border border-border p-4">
            <summary className="cursor-pointer font-semibold">Compare serving costs with the existing bundle</summary>
            <dl className="mt-2 space-y-2 text-sm">
              <div className="flex justify-between gap-3"><dt>Bundle-only serving cost</dt><dd>{budget.format(result.baselineServing)}</dd></div>
              <div className="flex justify-between gap-3"><dt>Add-on offer: {number.format(result.paid)} upgraders</dt><dd>{budget.format(result.paid * scenario.paidServing)}</dd></div>
              <div className="flex justify-between gap-3"><dt>Add-on offer: {number.format(result.unpaid)} non-upgraders</dt><dd>{budget.format(result.unpaid * scenario.unpaidServing)}</dd></div>
              <div className="flex justify-between gap-3 border-t border-border pt-2 font-semibold"><dt>Change in serving cost</dt><dd>{signed(result.servingCost)}</dd></div>
            </dl>
          </details>
          <p className="sr-only" role="status">{status}. Contribution vs. bundle {signed(result.contribution)}. {target ? `${thresholdLabel} about ${rate(target.rate)}.` : "No reachable break-even."}</p>
        </div>
      </div>
    </section>
  );
}
