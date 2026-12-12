import assert from "node:assert/strict";
import test from "node:test";
import { planRecoveryResolutions, planTwoShots, planVideoAttempts, previewDraftStudyChoice, previewTwoShotRecovery, startingAttemptPlan } from "../lib/adobe-credit-recovery.ts";

test("the default budget is 250 credits short for two drafts and one 1080p attempt", () => {
  const { balance, drafts, finalResolution } = startingAttemptPlan;
  assert.deepEqual(planVideoAttempts(balance, drafts, finalResolution), {
    draftCost: 250, finalCost: 500, draftTotal: 500, total: 1000,
    shortfall: 250, remaining: 0, finalShortfall: 0, affordableDrafts: 1,
  });
});

test("reducing drafts to one or increasing the balance to 1,000 fits exactly", () => {
  for (const plan of [planVideoAttempts(750, 1, "1080p"), planVideoAttempts(1000, 2, "1080p")]) {
    assert.equal(plan.shortfall, 0);
    assert.equal(plan.remaining, 0);
  }
});

test("changing final resolution does not change the draft price", () => {
  assert.equal(planVideoAttempts(750, 2, "720p").total, 750);
  const lower = planVideoAttempts(750, 2, "540p");
  assert.equal(lower.total, 600);
  assert.equal(lower.remaining, 150);
  assert.equal(lower.draftCost, 250);
});

test("if the balance cannot cover a final attempt, distinguish that from the full plan", () => {
  const plan = planVideoAttempts(125, 2, "1080p");
  assert.equal(plan.shortfall, 875);
  assert.equal(plan.finalShortfall, 375);
  assert.equal(plan.affordableDrafts, 0);
  assert.equal(planVideoAttempts(0, 0, "1080p").shortfall, 500);
});

test("zero drafts is valid and the calculation counts only whole affordable attempts", () => {
  const plan = planVideoAttempts(999, 0, "1080p");
  assert.equal(plan.total, 500);
  assert.equal(plan.remaining, 499);
  assert.equal(plan.affordableDrafts, 1);
});

test("invalid inputs are rejected instead of calculating a misleading plan", () => {
  assert.throws(() => planVideoAttempts(-1, 2, "1080p"), RangeError);
  assert.throws(() => planVideoAttempts(1_000_001, 2, "1080p"), RangeError);
  assert.throws(() => planVideoAttempts(750, 2.5, "1080p"), RangeError);
  assert.throws(() => planVideoAttempts(750, 100, "1080p"), RangeError);
  assert.throws(() => planVideoAttempts(750, 2, "4K"), RangeError);
});

test("after the first draft, another draft still leaves exactly enough for one final attempt", () => {
  assert.deepEqual(previewDraftStudyChoice("another-draft"), {
    balanceAfterFirstDraft: 750, draftCost: 250, finalCost: 500,
    cost: 250, remaining: 500, canStillAffordFinal: true,
  });
});

test("attempting the final render now leaves too little to try it again; pausing spends nothing", () => {
  const render = previewDraftStudyChoice("final-attempt");
  assert.equal(render.cost, 500);
  assert.equal(render.remaining, 250);
  assert.equal(render.canStillAffordFinal, false);
  const pause = previewDraftStudyChoice("pause");
  assert.equal(pause.cost, 0);
  assert.equal(pause.remaining, 750);
});

test("two 1080p attempts reserve 1,000 and exactly two more 720p drafts fit", () => {
  assert.deepEqual(planTwoShots(0, 2), {
    opener: 0, product: 500, draftCost: 250, finalCost: 500, finalCredits: 1000,
    draftCredits: 500, total: 1500, affordableDrafts: 2, shortfall: 0, remaining: 0,
  });
  assert.equal(planTwoShots(1, 1).remaining, 0);
});

test("three drafts put the two-shot plan 250 short; no drafts leave funds for a final retry", () => {
  assert.equal(planTwoShots(1, 2).shortfall, 250);
  assert.equal(planTwoShots(0, 1).remaining, 250);
  const noDrafts = planTwoShots(0, 0);
  assert.equal(noDrafts.remaining, noDrafts.finalCost);
  assert.throws(() => planTwoShots(-1, 2), RangeError);
});

test("a charged draft and an unusable opener leave 750 credits and both shots open", () => {
  assert.deepEqual(previewTwoShotRecovery(), {
    draftCost: 250, finalCost: 500, spent: 750, balance: 750,
    remaining: 750, stillNeeded: 1000, shortfall: 250,
  });
});

test("either next render leaves 250 for the other shot even if the new clip is usable", () => {
  for (const choice of ["retry-opener", "finish-close-up"]) {
    const { remaining, stillNeeded, shortfall } = previewTwoShotRecovery(choice);
    assert.deepEqual({ remaining, stillNeeded, shortfall }, { remaining: 250, stillNeeded: 500, shortfall: 250 });
  }
});

test("recovery compares two full-resolution attempts with a lower-resolution option", () => {
  assert.deepEqual(planRecoveryResolutions("1080p", "1080p"), {
    balance: 750, openerCost: 500, productCost: 500, total: 1000, shortfall: 250, remaining: 0,
  });
  assert.deepEqual(planRecoveryResolutions("1080p", "720p"), {
    balance: 750, openerCost: 500, productCost: 250, total: 750, shortfall: 0, remaining: 0,
  });
  assert.equal(planRecoveryResolutions("720p", "720p").remaining, 250);
  assert.throws(() => planRecoveryResolutions("4K", "720p"), RangeError);
});
