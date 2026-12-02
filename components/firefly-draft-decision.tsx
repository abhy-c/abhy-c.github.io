"use client";

import { useState } from "react";
import { AttemptBudgetChart } from "@/components/firefly-planner-visuals";
import { draftStudy, planVideoAttempts, previewDraftStudyChoice, type DraftStudyChoice } from "@/lib/adobe-credit-recovery";

const variants = [
  { id: "control", label: "Current information" },
  { id: "message", label: "One-line message" },
  { id: "planner", label: "Full planner" },
] as const;
type Variant = (typeof variants)[number]["id"];

const options: { id: DraftStudyChoice; label: string }[] = [
  { id: "another-draft", label: "Try another draft" },
  { id: "final-attempt", label: "Try 1080p now" },
  { id: "pause", label: "Pause this shot" },
];

const fmt = (value: number) => value.toLocaleString("en-US");
const { balanceAfterFirstDraft, draftCost, finalCost } = previewDraftStudyChoice("pause");
const note = planVideoAttempts(balanceAfterFirstDraft, 0, draftStudy.finalResolution);
const buttonClass = "min-h-11 rounded-md border px-3 py-2 text-left text-sm font-semibold";
const selectedClass = "border-accent-strong bg-accent-soft text-accent-strong";
const unselectedClass = "border-border bg-surface text-foreground hover:border-accent";

export function FireflyDraftDecision() {
  const [variant, setVariant] = useState<Variant>("control");
  const [choice, setChoice] = useState<DraftStudyChoice | null>(null);
  const [plannedDrafts, setPlannedDrafts] = useState(1);
  const plan = planVideoAttempts(balanceAfterFirstDraft, plannedDrafts, draftStudy.finalResolution);
  const outcome = choice ? previewDraftStudyChoice(choice) : null;

  return (
    <div className="rounded-xl border border-border bg-surface p-4 text-base leading-7 sm:p-6">
      <p className="font-semibold text-foreground">Try the decision: the first draft missed the brief</p>
      <p className="mt-2">You started with {fmt(draftStudy.startingBalance)} credits. The first 720p draft cost {fmt(draftCost)} and got the framing right, but the camera moved too fast. You need a 1080p clip for a client today. What would you do next?</p>

      <fieldset className="mt-4">
        <legend className="font-semibold text-foreground">Choose a study version</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {variants.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={variant === id} onClick={() => { setVariant(id); setChoice(null); setPlannedDrafts(1); }} className={`${buttonClass} ${variant === id ? selectedClass : unselectedClass}`}>{label}</button>
          ))}
        </div>
      </fieldset>
      <p className="mt-4 border-t border-border pt-3"><strong className="text-foreground">{fmt(balanceAfterFirstDraft)} credits left.</strong> Another 720p draft costs {fmt(draftCost)}; a 1080p attempt costs {fmt(finalCost)}.</p>
      {variant === "control" && <p className="mt-1 text-sm">Reconstruction of the cost and balance information, not a screenshot of Firefly.</p>}
      {variant === "message" && <p className="mt-2 font-semibold text-accent-strong">You can afford {note.affordableDrafts === 1 ? "one 720p draft" : `${note.affordableDrafts} drafts at 720p`} and one 1080p attempt.</p>}
      {variant === "planner" && (
        <div className="mt-3 rounded-md bg-surface-strong p-3 sm:p-4">
          <label htmlFor="study-planned-drafts" className="font-semibold text-foreground">Additional drafts to budget</label>
          <select id="study-planned-drafts" value={plannedDrafts} onChange={(e) => setPlannedDrafts(Number(e.target.value))} className="ml-3 min-h-11 rounded-md border border-border bg-surface px-3">
            {[0, 1, 2, 3].map((n) => <option value={n} key={n}>{n}</option>)}
          </select>
          <AttemptBudgetChart balance={balanceAfterFirstDraft} draftCredits={plan.draftTotal} finalCredits={plan.finalCost} />
          <p aria-live="polite" className="mt-2 font-semibold text-foreground">Total: {fmt(plan.total)} credits. {plan.shortfall ? `${fmt(plan.shortfall)} short.` : `${fmt(plan.remaining)} left.`}</p>
        </div>
      )}

      <fieldset className="mt-5">
        <legend className="font-semibold text-foreground">What would you do next?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {options.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={choice === id} onClick={() => setChoice(id)} className={`${buttonClass} ${choice === id ? selectedClass : unselectedClass}`}>{label}</button>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" aria-atomic="true">
        {outcome && (
          <p className="mt-3 border-l-2 border-accent pl-3">
            {choice === "another-draft" && `You’d spend ${fmt(outcome.cost)} credits and have ${fmt(outcome.remaining)} left. One 1080p attempt would still fit, with nothing left for a retry.`}
            {choice === "final-attempt" && `You’d spend ${fmt(outcome.cost)} credits and have ${fmt(outcome.remaining)} left. That’s not enough for a second 1080p attempt if the issue persists.`}
            {choice === "pause" && `You’d keep all ${fmt(outcome.remaining)} credits. You haven’t solved the shot, but you can decide whether to revise the prompt or use another approach before spending more.`}
          </p>
        )}
      </div>
      <p className="mt-3 text-sm">This preview doesn’t generate clips, collect study responses, or show research results.</p>
    </div>
  );
}
