"use client";

import { useState } from "react";
import { AttemptBudgetChart } from "@/components/firefly-planner-visuals";
import {
  attemptPlanLimits,
  clipSeconds,
  creditsPerSecond,
  draftResolution,
  planVideoAttempts,
  startingAttemptPlan,
  type VideoResolution,
} from "@/lib/adobe-credit-recovery";

const inputClass = "mt-1 block min-h-12 w-full rounded-lg border border-border bg-surface px-3 text-base text-foreground";
const fmt = (value: number) => value.toLocaleString("en-US");

function validWholeNumber(value: string, max: number) {
  return /^\d+$/.test(value) && Number(value) <= max;
}

export function FireflyAttemptPlanner() {
  const [balance, setBalance] = useState(String(startingAttemptPlan.balance));
  const [drafts, setDrafts] = useState(String(startingAttemptPlan.drafts));
  const [resolution, setResolution] = useState<VideoResolution>(startingAttemptPlan.finalResolution);
  const validBalance = validWholeNumber(balance, attemptPlanLimits.balance);
  const validDrafts = validWholeNumber(drafts, attemptPlanLimits.drafts);
  const plan = validBalance && validDrafts ? planVideoAttempts(Number(balance), Number(drafts), resolution) : null;

  return (
    <section aria-labelledby="attempt-planner-heading" className="rounded-xl border border-border bg-surface p-5 sm:p-7">
      <h2 id="attempt-planner-heading" className="text-2xl font-semibold tracking-tight text-foreground">Plan your attempts</h2>
      <p className="mt-2 text-base leading-7 text-muted">
        Each attempt makes a new {clipSeconds}-second clip at 24 fps in Adobe’s Firefly Video model. Drafts are fixed at {draftResolution}.
      </p>

      <div className="mt-5 grid min-w-0 gap-4 sm:grid-cols-3">
        <div className="min-w-0">
          <label htmlFor="attempt-balance" className="text-base font-semibold">Credits left</label>
          <input id="attempt-balance" type="number" inputMode="numeric" min={0} max={attemptPlanLimits.balance} step={1} value={balance} aria-invalid={!validBalance} aria-describedby={!validBalance ? "attempt-balance-error" : undefined} onChange={(e) => setBalance(e.target.value)} className={inputClass} />
          {!validBalance && <p id="attempt-balance-error" className="mt-1 text-sm text-red-800">Enter a whole number from 0 to {fmt(attemptPlanLimits.balance)}.</p>}
        </div>
        <div className="min-w-0">
          <label htmlFor="attempt-drafts" className="text-base font-semibold">Number of drafts</label>
          <input id="attempt-drafts" type="number" inputMode="numeric" min={0} max={attemptPlanLimits.drafts} step={1} value={drafts} aria-invalid={!validDrafts} aria-describedby={!validDrafts ? "attempt-drafts-error" : undefined} onChange={(e) => setDrafts(e.target.value)} className={inputClass} />
          {!validDrafts && <p id="attempt-drafts-error" className="mt-1 text-sm text-red-800">Enter a whole number from 0 to {attemptPlanLimits.drafts}.</p>}
        </div>
        <div className="min-w-0">
          <label htmlFor="attempt-resolution" className="text-base font-semibold">Final resolution</label>
          <select id="attempt-resolution" value={resolution} onChange={(e) => setResolution(e.target.value as VideoResolution)} className={inputClass}>
            {Object.keys(creditsPerSecond).map((key) => <option key={key} value={key}>{key}</option>)}
          </select>
        </div>
      </div>

      {plan && <AttemptBudgetChart balance={Number(balance)} draftCredits={plan.draftTotal} finalCredits={plan.finalCost} />}
      <div aria-live="polite" aria-atomic="true" className="mt-6 border-t border-border pt-5">
        {plan ? (
          <>
            <dl className="space-y-2 text-base leading-6">
              <div className="flex flex-wrap justify-between gap-x-4"><dt>{fmt(Number(drafts))} {Number(drafts) === 1 ? "draft" : "drafts"} at {fmt(plan.draftCost)} credits each</dt><dd className="font-medium tabular-nums">{fmt(plan.draftTotal)} credits</dd></div>
              <div className="flex flex-wrap justify-between gap-x-4"><dt>One final attempt at {resolution}</dt><dd className="font-medium tabular-nums">{fmt(plan.finalCost)} credits</dd></div>
              <div className="flex flex-wrap justify-between gap-x-4 border-t border-border pt-2 font-semibold"><dt>Total planned</dt><dd className="tabular-nums">{fmt(plan.total)} credits</dd></div>
            </dl>
            <div className="mt-5 rounded-md bg-surface-strong p-4">
              <p className="text-lg font-semibold text-foreground">
                {plan.shortfall ? `You need ${fmt(plan.shortfall)} more credits for this plan.` : plan.remaining ? `This plan leaves ${fmt(plan.remaining)} credits.` : "This plan uses your full balance."}
              </p>
              <p className="mt-1 text-base leading-7 text-muted">
                {plan.finalShortfall
                  ? `You’re ${fmt(plan.finalShortfall)} credits short of even one ${resolution} attempt, before any drafts.`
                  : `Set aside ${fmt(plan.finalCost)} credits for ${resolution} and you can afford ${fmt(plan.affordableDrafts)} ${draftResolution} ${plan.affordableDrafts === 1 ? "draft" : "drafts"}.`}
              </p>
            </div>
          </>
        ) : <p className="text-base text-muted">Enter a valid balance and draft count to see your plan.</p>}
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">This demo doesn’t spend or reserve credits. A final attempt is a new generation, so it won’t necessarily match the draft.</p>
    </section>
  );
}
