"use client";

import { useState } from "react";
import { AttemptBudgetChart } from "@/components/firefly-planner-visuals";
import { planTwoShots, previewTwoShotRecovery, twoShotStudy, type TwoShotRecoveryChoice } from "@/lib/adobe-credit-recovery";

const fmt = (value: number) => value.toLocaleString("en-US");
const { draftCost, finalCost, finalCredits, affordableDrafts } = planTwoShots(0, 0);
const options = [
  { label: "Spend both drafts on the product shot", opener: 0, product: 2 },
  { label: "Try one draft for each shot", opener: 1, product: 1 },
  { label: "Try one product draft and keep a buffer", opener: 0, product: 1 },
  { label: "Skip drafts and save a 1080p retry", opener: 0, product: 0 },
] as const;
const recoveryOptions = [
  { id: "retry-opener", label: "Retry the opener at 1080p", otherShot: "the close-up" },
  { id: "finish-close-up", label: "Try the close-up at 1080p", otherShot: "the opener" },
  { id: "pause", label: "Pause before spending more", otherShot: null },
] as const;
const buttonClass = "min-h-11 rounded-md border px-3 py-2 text-left text-sm font-semibold";
const styleFor = (active: boolean) => `${buttonClass} ${active ? "border-accent-strong bg-accent-soft text-accent-strong" : "border-border bg-surface text-foreground hover:border-accent"}`;

export function FireflyTwoShotStudy() {
  const [mode, setMode] = useState<"message" | "planner">("message");
  const [opener, setOpener] = useState(0);
  const [product, setProduct] = useState(0);
  const [afterRender, setAfterRender] = useState(false);
  const [decision, setDecision] = useState<(typeof options)[number] | null>(null);
  const [recoveryChoice, setRecoveryChoice] = useState<TwoShotRecoveryChoice | null>(null);
  const plan = planTwoShots(opener, product);
  const chosen = decision ? planTwoShots(decision.opener, decision.product) : null;
  const recovery = previewTwoShotRecovery();
  const recoveryOption = recoveryOptions.find(({ id }) => id === recoveryChoice);
  const next = recoveryOption ? previewTwoShotRecovery(recoveryOption.id) : null;

  function selectMode(next: typeof mode) {
    setMode(next);
    setOpener(0);
    setProduct(0);
    setDecision(null);
    setRecoveryChoice(null);
  }

  return (
    <section aria-labelledby="two-shot-heading" className="rounded-xl border border-border bg-surface p-4 text-base leading-7 sm:p-6">
      <h3 id="two-shot-heading" className="text-xl font-semibold text-foreground">Two shots, {fmt(twoShotStudy.balance)} credits</h3>
      <p className="mt-2">Both shots need a fresh 1080p attempt. The opener’s draft is ready to use as a reference. The product close-up still needs work: the label isn’t facing the camera. You can spend the extra credits on drafts or keep some in reserve in case a final attempt misses.</p>

      <fieldset className="mt-4">
        <legend className="font-semibold text-foreground">When are you deciding?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" aria-pressed={!afterRender} onClick={() => setAfterRender(false)} className={styleFor(!afterRender)}>Before spending</button>
          <button type="button" aria-pressed={afterRender} onClick={() => setAfterRender(true)} className={styleFor(afterRender)}>After an unusable render</button>
        </div>
      </fieldset>
      {afterRender && <p className="mt-3">Now suppose you spend {fmt(draftCost)} credits on a close-up draft, then the {fmt(finalCost)}-credit opener comes back with the wrong camera movement. The render completed and used credits, but you can’t use the clip. Both shots still need a 1080p attempt.</p>}

      <fieldset className="mt-4">
        <legend className="font-semibold text-foreground">Compare the two versions</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" aria-pressed={mode === "message"} onClick={() => selectMode("message")} className={styleFor(mode === "message")}>One-line message</button>
          <button type="button" aria-pressed={mode === "planner"} onClick={() => selectMode("planner")} className={styleFor(mode === "planner")}>Full planner</button>
        </div>
      </fieldset>
      {afterRender ? (
        <div className="mt-4 space-y-3 border-t border-border pt-3">
          {mode === "message" ? (
            <p className="font-semibold text-accent-strong">You have {fmt(recovery.balance)} credits left, {fmt(recovery.shortfall)} short of another 1080p attempt for both shots.</p>
          ) : (
            <dl className="space-y-2 rounded-md bg-surface-strong p-3 sm:p-4">
              <div><dt className="font-semibold text-foreground">Already spent: {fmt(recovery.spent)} credits</dt><dd>{fmt(draftCost)} for the close-up draft and {fmt(finalCost)} for the unusable opener.</dd></div>
              <div><dt className="font-semibold text-foreground">Still needed: {fmt(recovery.stillNeeded)} credits</dt><dd>{fmt(finalCost)} for the opener and {fmt(finalCost)} for the close-up.</dd></div>
              <div><dt className="font-semibold text-foreground">Balance: {fmt(recovery.balance)} credits</dt><dd>You’re {fmt(recovery.shortfall)} credits short of attempting both shots.</dd></div>
            </dl>
          )}
          <fieldset>
            <legend className="font-semibold text-foreground">What would you do next?</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {recoveryOptions.map(({ id, label }) => (
                <button key={id} type="button" aria-pressed={recoveryChoice === id} onClick={() => setRecoveryChoice(id)} className={styleFor(recoveryChoice === id)}>{label}</button>
              ))}
            </div>
          </fieldset>
          <div aria-live="polite" aria-atomic="true">
            {mode === "planner" && next && recoveryOption && (
              <p className="border-l-2 border-accent pl-3">
                {recoveryOption.otherShot
                  ? `If this attempt gives you a usable clip, you’d have ${fmt(next.remaining)} credits left and still need ${fmt(next.stillNeeded)} for ${recoveryOption.otherShot}. You’d still be ${fmt(next.shortfall)} short.`
                  : `Pausing leaves all ${fmt(next.remaining)} credits available. You still need ${fmt(next.stillNeeded)} to try both shots at 1080p.`}
              </p>
            )}
            {mode === "message" && recoveryOption && <p className="text-sm">Selected: {recoveryOption.label}.</p>}
          </div>
        </div>
      ) : (
        <>
          <p className="mt-4 border-t border-border pt-3"><strong className="text-foreground">{fmt(twoShotStudy.balance)} credits left.</strong> A 720p draft costs {fmt(draftCost)}; each 1080p attempt costs {fmt(finalCost)}.</p>
          {mode === "message" ? (
            <p className="mt-2 font-semibold text-accent-strong">You can afford both 1080p attempts and up to {affordableDrafts} more 720p drafts.</p>
          ) : (
            <div className="mt-3 rounded-md bg-surface-strong p-3 sm:p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex flex-wrap items-center gap-2 font-semibold text-foreground" htmlFor="study-opener-drafts">Opener drafts
                  <select id="study-opener-drafts" value={opener} onChange={(e) => setOpener(Number(e.target.value))} className="min-h-11 rounded-md border border-border bg-surface px-3">
                    {[0, 1, 2, 3].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
                <label className="flex flex-wrap items-center gap-2 font-semibold text-foreground" htmlFor="study-product-drafts">Product close-up drafts
                  <select id="study-product-drafts" value={product} onChange={(e) => setProduct(Number(e.target.value))} className="min-h-11 rounded-md border border-border bg-surface px-3">
                    {[0, 1, 2, 3].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              </div>
              <AttemptBudgetChart balance={twoShotStudy.balance} draftCredits={plan.draftCredits} finalCredits={plan.finalCredits} finalLabel="Two final attempts" />
              <p aria-live="polite" className="mt-2 text-sm leading-6 text-foreground">
                Opener drafts: {fmt(plan.opener)}. Close-up drafts: {fmt(plan.product)}. Two final attempts: {fmt(plan.finalCredits)}.{" "}
                <strong>{plan.shortfall ? `You’re ${fmt(plan.shortfall)} credits short.` : `${fmt(plan.remaining)} credits left.`}</strong>
              </p>
            </div>
          )}

          <fieldset className="mt-5">
            <legend className="font-semibold text-foreground">How would you use the draft budget?</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {options.map((option) => (
                <button key={option.label} type="button" aria-pressed={decision === option} onClick={() => setDecision(option)} className={styleFor(decision === option)}>{option.label}</button>
              ))}
            </div>
          </fieldset>
          <div aria-live="polite" aria-atomic="true">
            {decision && chosen && <p className="mt-3 border-l-2 border-accent pl-3">This choice uses {fmt(chosen.draftCredits)} for drafts and keeps {fmt(finalCredits)} for the two 1080p attempts. You’d have {fmt(chosen.remaining)} credits left afterward. That {chosen.remaining >= finalCost ? "covers one more 1080p attempt" : chosen.remaining > 0 ? "covers another 720p draft, but not another 1080p attempt" : "leaves nothing for a retry"}.</p>}
          </div>
        </>
      )}
      <p className="mt-3 text-sm">Both versions use the same scenario. This is a study preview, not a live test or an Adobe result.</p>
    </section>
  );
}
