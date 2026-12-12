// Adobe Generative Credits FAQ, Firefly Generate Video, 24 fps.
export const creditsPerSecond = { "1080p": 100, "720p": 50, "540p": 20 } as const;
export type VideoResolution = keyof typeof creditsPerSecond;
export const clipSeconds = 5;
export const draftResolution = "720p";
export const startingAttemptPlan = { balance: 750, drafts: 2, finalResolution: "1080p" } as const;
export const attemptPlanLimits = { balance: 1_000_000, drafts: 99 } as const;

export function planVideoAttempts(balance: number, drafts: number, finalResolution: VideoResolution) {
  if (!Number.isSafeInteger(balance) || balance < 0 || balance > attemptPlanLimits.balance) {
    throw new RangeError("Invalid credit balance");
  }
  if (!Number.isSafeInteger(drafts) || drafts < 0 || drafts > attemptPlanLimits.drafts) {
    throw new RangeError("Invalid draft count");
  }
  if (!Object.hasOwn(creditsPerSecond, finalResolution)) throw new RangeError("Invalid final resolution");

  const draftCost = creditsPerSecond[draftResolution] * clipSeconds;
  const finalCost = creditsPerSecond[finalResolution] * clipSeconds;
  const draftTotal = drafts * draftCost;
  const total = draftTotal + finalCost;
  const finalShortfall = Math.max(0, finalCost - balance);

  return {
    draftCost,
    finalCost,
    draftTotal,
    total,
    shortfall: Math.max(0, total - balance),
    remaining: Math.max(0, balance - total),
    finalShortfall,
    affordableDrafts: Math.max(0, Math.floor((balance - finalCost) / draftCost)),
  };
}

export const draftStudy = { startingBalance: 1_000, finalResolution: "1080p" } as const;
export const twoShotStudy = { balance: 1_500, finalResolution: "1080p" } as const;
export type DraftStudyChoice = "another-draft" | "final-attempt" | "pause";

export function planTwoShots(openerDrafts: number, productDrafts: number) {
  const { draftCost, finalCost } = planVideoAttempts(twoShotStudy.balance, 0, twoShotStudy.finalResolution);
  const opener = planVideoAttempts(twoShotStudy.balance, openerDrafts, twoShotStudy.finalResolution).draftTotal;
  const product = planVideoAttempts(twoShotStudy.balance, productDrafts, twoShotStudy.finalResolution).draftTotal;
  const finalCredits = 2 * finalCost;
  const draftCredits = opener + product;
  const total = finalCredits + draftCredits;
  return {
    opener, product, draftCost, finalCost, finalCredits, draftCredits, total,
    affordableDrafts: Math.floor((twoShotStudy.balance - finalCredits) / draftCost),
    shortfall: Math.max(0, total - twoShotStudy.balance),
    remaining: Math.max(0, twoShotStudy.balance - total),
  };
}

export type TwoShotRecoveryChoice = "retry-opener" | "finish-close-up" | "pause";

export function previewTwoShotRecovery(choice: TwoShotRecoveryChoice = "pause") {
  const { draftCost, finalCost, finalCredits } = planTwoShots(0, 0);
  const spent = draftCost + finalCost;
  const balance = twoShotStudy.balance - spent;
  const attemptMade = choice !== "pause";
  const remaining = balance - (attemptMade ? finalCost : 0);
  const stillNeeded = finalCredits - (attemptMade ? finalCost : 0);
  return { draftCost, finalCost, spent, balance, remaining, stillNeeded, shortfall: Math.max(0, stillNeeded - remaining) };
}

export function planRecoveryResolutions(openerResolution: VideoResolution, productResolution: VideoResolution) {
  if (!Object.hasOwn(creditsPerSecond, openerResolution) || !Object.hasOwn(creditsPerSecond, productResolution)) {
    throw new RangeError("Invalid resolution");
  }
  const balance = previewTwoShotRecovery().balance;
  const openerCost = creditsPerSecond[openerResolution] * clipSeconds;
  const productCost = creditsPerSecond[productResolution] * clipSeconds;
  const total = openerCost + productCost;
  return { balance, openerCost, productCost, total, shortfall: Math.max(0, total - balance), remaining: Math.max(0, balance - total) };
}

export function previewDraftStudyChoice(choice: DraftStudyChoice) {
  const { draftCost, finalCost } = planVideoAttempts(0, 0, draftStudy.finalResolution);
  const balanceAfterFirstDraft = draftStudy.startingBalance - draftCost;
  const cost = choice === "another-draft" ? draftCost : choice === "final-attempt" ? finalCost : 0;
  const remaining = balanceAfterFirstDraft - cost;
  const canStillAffordFinal = remaining >= finalCost;
  return { balanceAfterFirstDraft, draftCost, finalCost, cost, remaining, canStillAffordFinal };
}

export function creditRecovery(balance: number, resolution: VideoResolution) {
  if (!Number.isSafeInteger(balance) || balance < 0) throw new RangeError("Invalid credit balance");
  const cost = creditsPerSecond[resolution] * clipSeconds;
  const shortfall = Math.max(0, cost - balance);
  const affordableAlternative = shortfall > 0
    ? (Object.keys(creditsPerSecond) as VideoResolution[]).find(
      (option) => creditsPerSecond[option] < creditsPerSecond[resolution] && creditsPerSecond[option] * clipSeconds <= balance,
    ) ?? null
    : null;
  return { cost, shortfall, affordableAlternative, balanceAfter: shortfall === 0 ? balance - cost : null };
}
