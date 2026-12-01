// Adobe Generative Credits FAQ, Firefly Generate Video, 24 fps.
export const creditsPerSecond = { "1080p": 100, "720p": 50, "540p": 20 } as const;
export type VideoResolution = keyof typeof creditsPerSecond;
export const clipSeconds = 5;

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
