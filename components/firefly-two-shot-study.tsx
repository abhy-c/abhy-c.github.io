"use client";

import { useState } from "react";
import { AttemptBudgetChart } from "@/components/firefly-planner-visuals";
import { planRecoveryResolutions, planTwoShots, previewTwoShotRecovery, twoShotStudy, type VideoResolution } from "@/lib/adobe-credit-recovery";

const fmt = (value: number) => value.toLocaleString("en-US");
const { draftCost, finalCost } = planTwoShots(0, 0);
const buttonClass = "min-h-11 rounded-md border px-3 py-2 text-left text-sm font-semibold";
const styleFor = (active: boolean) => `${buttonClass} ${active ? "border-accent-strong bg-accent-soft text-accent-strong" : "border-border bg-surface text-foreground hover:border-accent"}`;
const selectClass = "min-h-11 rounded-md border border-border bg-surface px-3";

function NextAttempt({ opener, closeup, balance }: { opener: VideoResolution; closeup: VideoResolution; balance: number }) {
  const [shot, setShot] = useState<"Opener" | "Close-up">("Close-up");
  const planned = shot === "Opener" ? opener : closeup;
  const [actual, setActual] = useState<VideoResolution | null>(null);
  const [done, setDone] = useState(false);
  const cost = actual === "720p" ? draftCost : finalCost;
  return (
    <section className="mt-5 space-y-3 border-t border-border pt-4" aria-labelledby="next-attempt-heading">
      <h4 id="next-attempt-heading" className="font-semibold text-foreground">Try your next attempt</h4>
      <p className="text-sm">Choose a shot from your plan. You can change its resolution before simulating the generation. No credits are spent.</p>
      <label className="flex flex-wrap items-center gap-2">Next shot
        <select className={selectClass} value={shot} disabled={actual !== null} onChange={e => setShot(e.target.value as typeof shot)}>
          <option>Close-up</option><option>Opener</option>
        </select>
      </label>
      {actual === null ? <button type="button" className={styleFor(true)} onClick={() => setActual(planned)}>Use this plan: {shot.toLowerCase()} at {planned}</button> : <>
        <label className="flex flex-wrap items-center gap-2">Simulated generation resolution
          <select disabled={done} className={selectClass} value={actual} onChange={e => setActual(e.target.value as VideoResolution)}>
            <option>720p</option><option>1080p</option>
          </select>
        </label>
        {!done && <button type="button" className={styleFor(true)} onClick={() => setDone(true)}>Simulate generation · {fmt(cost)} credits</button>}
        <div className="rounded-xl bg-surface-strong p-3 text-sm tabular-nums">
          <p role="status">{done ? `${shot}: planned at ${planned}, simulated at ${actual}. This attempt would leave ${fmt(balance - cost)} credits.` : `Planned: ${shot.toLowerCase()} at ${planned}.`}</p>
          <div className="my-2 flex justify-between gap-2 font-semibold"><span>Simulated balance</span><span>{fmt(done ? balance - cost : balance)} credits</span></div>
          <div className="demo-track" aria-hidden="true">
            <span className="demo-fill bg-accent-strong" style={{ transform: `scaleX(${done ? (balance - cost) / balance : 1})` }} />
          </div>
        </div>
        <button type="button" className={styleFor(false)} onClick={() => { setActual(null); setDone(false); }}>Start again</button>
      </>}
    </section>
  );
}

export function FireflyTwoShotStudy() {
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [openerDrafts, setOpenerDrafts] = useState(0);
  const [productDrafts, setProductDrafts] = useState(0);
  const [afterRender, setAfterRender] = useState(false);
  const [openerResolution, setOpenerResolution] = useState<VideoResolution>("1080p");
  const [productResolution, setProductResolution] = useState<VideoResolution>("1080p");
  const initial = planTwoShots(openerDrafts, productDrafts);
  const recovery = previewTwoShotRecovery();
  const revised = planRecoveryResolutions(openerResolution, productResolution);
  const current = afterRender ? revised : initial;
  const balance = afterRender ? revised.balance : twoShotStudy.balance;
  const loweredResolution = afterRender && (openerResolution !== "1080p" || productResolution !== "1080p");

  return (
    <section aria-labelledby="two-shot-heading" className="demo-interactive rounded-xl border border-border bg-surface p-4 text-base leading-7 sm:p-6">
      <h3 id="two-shot-heading" className="text-xl font-semibold text-foreground">Two shots, {fmt(twoShotStudy.balance)} credits</h3>
      <p className="mt-2">Both shots need a fresh 1080p attempt. The opener’s draft is ready to use as a reference. The product close-up still needs work: the label isn’t facing the camera.</p>

      <fieldset className="mt-4">
        <legend className="font-semibold text-foreground">When are you deciding?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" aria-pressed={!afterRender} onClick={() => setAfterRender(false)} className={styleFor(!afterRender)}>Before spending</button>
          <button type="button" aria-pressed={afterRender} onClick={() => setAfterRender(true)} className={styleFor(afterRender)}>After an unusable render</button>
        </div>
      </fieldset>
      {afterRender && <p className="mt-3">In this separate scenario, a {fmt(draftCost)}-credit close-up draft and a {fmt(finalCost)}-credit opener have been generated. The opener completed but isn’t usable. Both shots still need a final attempt. This example doesn’t carry over the draft choices above.</p>}

      <div className="mt-4 border-t border-border pt-3" aria-live="polite">
        <p className="font-semibold text-accent-strong">
          {current.shortfall
            ? `Your plan needs ${fmt(current.total)} credits. With ${fmt(balance)} available, you’re ${fmt(current.shortfall)} short.`
            : `Your plan needs ${fmt(current.total)} credits. With ${fmt(balance)} available, you’d have ${fmt(current.remaining)} left.`}
        </p>
        <p className="mt-2 text-sm">This covers only the attempts selected here. It can’t predict how many tries will produce usable clips.</p>
      </div>

      <AttemptBudgetChart balance={balance} draftCredits={afterRender ? 0 : initial.draftCredits}
        finalCredits={afterRender ? revised.total : initial.finalCredits} finalLabel={afterRender ? "Next two attempts" : "Two 1080p attempts"} />
      <button type="button" aria-expanded={plannerOpen} aria-controls="two-shot-planner" onClick={() => setPlannerOpen(!plannerOpen)} className={`${buttonClass} mt-4 inline-flex items-center gap-2 border-border bg-surface text-foreground hover:border-accent`}>
        {plannerOpen ? "Hide planning options" : "Explore planning options"}
        <svg aria-hidden="true" className={`size-4 transition-transform ${plannerOpen ? "rotate-180" : ""}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 6 5 5 5-5" /></svg>
      </button>
      <div id="two-shot-planner" inert={!plannerOpen} className="demo-disclosure">
        <div className="overflow-hidden">
          <div className="mt-4 space-y-4 border-t border-border pt-4 pb-2">
            {afterRender ? (
              <>
                <p>Already spent: {fmt(recovery.spent)} credits. Compare one new attempt for each shot at the resolutions below.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex flex-wrap items-center gap-2 font-semibold text-foreground" htmlFor="opener-final-resolution">Opener resolution
                    <select id="opener-final-resolution" value={openerResolution} onChange={(e) => setOpenerResolution(e.target.value as VideoResolution)} className={selectClass}>
                      <option value="1080p">1080p</option><option value="720p">720p</option>
                    </select>
                  </label>
                  <label className="flex flex-wrap items-center gap-2 font-semibold text-foreground" htmlFor="product-final-resolution">Close-up resolution
                    <select id="product-final-resolution" value={productResolution} onChange={(e) => setProductResolution(e.target.value as VideoResolution)} className={selectClass}>
                      <option value="1080p">1080p</option><option value="720p">720p</option>
                    </select>
                  </label>
                </div>
                <p aria-live="polite">Opener: {fmt(revised.openerCost)} credits. Close-up: {fmt(revised.productCost)} credits.</p>
                {loweredResolution && <p className="border-l-2 border-accent pl-3">A 720p clip may not meet the original 1080p requirement. Each attempt creates a new clip and may still miss the brief.</p>}
                <p>If 1080p is required for both, waiting for a credit reset may be an option. The reset date and available credits depend on the account; this demo doesn’t assume either or change the balance.</p>
              </>
            ) : (
              <>
                <p>Choose how many additional 720p drafts to try for each shot. The plan includes one 1080p attempt per shot.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex flex-wrap items-center gap-2 font-semibold text-foreground" htmlFor="study-opener-drafts">Opener drafts
                    <select id="study-opener-drafts" value={openerDrafts} onChange={(e) => setOpenerDrafts(Number(e.target.value))} className={selectClass}>
                      {[0, 1, 2, 3].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </label>
                  <label className="flex flex-wrap items-center gap-2 font-semibold text-foreground" htmlFor="study-product-drafts">Close-up drafts
                    <select id="study-product-drafts" value={productDrafts} onChange={(e) => setProductDrafts(Number(e.target.value))} className={selectClass}>
                      {[0, 1, 2, 3].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </label>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
      <NextAttempt key={JSON.stringify([afterRender, openerDrafts, productDrafts, openerResolution, productResolution])}
        opener={afterRender ? openerResolution : openerDrafts ? "720p" : "1080p"}
        closeup={afterRender ? productResolution : productDrafts ? "720p" : "1080p"} balance={balance} />
      <p className="mt-3 text-sm">This is an independent study preview. It doesn’t generate clips, spend credits, or claim to reproduce Adobe’s current screen.</p>
    </section>
  );
}
