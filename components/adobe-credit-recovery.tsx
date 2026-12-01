"use client";

import { useState } from "react";
import { creditRecovery, creditsPerSecond, clipSeconds, type VideoResolution } from "@/lib/adobe-credit-recovery";
import { adobeCreditControl } from "@/lib/adobe-top-up";

const choiceClass = "min-h-12 rounded-lg border border-accent-strong px-4 py-2.5 text-left text-base font-semibold leading-6 text-accent-strong hover:bg-accent-soft";

export function AdobeCreditRecovery() {
  const [balance, setBalance] = useState(300);
  const [choice, setChoice] = useState<VideoResolution | null>(null);
  const resolution = choice ?? "1080p";
  const { cost, shortfall, affordableAlternative, balanceAfter } = creditRecovery(balance, resolution);
  const switched = resolution !== "1080p";

  return (
    <section aria-labelledby="recovery-title" className="rounded-2xl border border-border bg-surface p-5 text-foreground sm:p-8">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-border pb-5">
        <div>
          <h2 id="recovery-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Try it with a sample balance</h2>
          <p className="mt-1 text-base leading-7 text-muted">Firefly Video · {clipSeconds} seconds · 24 fps</p>
        </div>
        <div>
          <label htmlFor="recovery-balance" className="block text-base font-semibold">Sample credit balance</label>
          <select id="recovery-balance" value={balance} onChange={(e) => { setBalance(Number(e.target.value)); setChoice(null); }} className="mt-1 min-h-12 w-full rounded-lg border border-border bg-surface px-3 text-base text-foreground">
            <option value={300}>300 credits</option>
            <option value={100}>100 credits</option>
            <option value={0}>0 credits</option>
            <option value={500}>500 credits</option>
          </select>
        </div>
      </div>

      <div role="status" aria-atomic="true" className="mt-5 space-y-1">
        <p className="text-xl font-semibold leading-7 sm:text-2xl">{shortfall ? `${shortfall} credits short for ${resolution}` : `${resolution} fits your balance`}</p>
        <p className="text-base leading-7 text-muted">{resolution} costs {cost} credits. You have {balance}.</p>
        {balanceAfter !== null && <p className="text-base leading-7 text-muted">{balanceAfter} credits would remain after generating.</p>}
        {choice === "1080p" && shortfall > 0 && <p className="text-base leading-7 text-muted">1080p stays selected. Your prompt and other settings are unchanged.</p>}
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {(switched || affordableAlternative) && (
          <button type="button" onClick={() => setChoice(switched ? null : affordableAlternative)} className={choiceClass}>
            {switched ? "Restore 1080p" : affordableAlternative && `Switch to ${affordableAlternative} · ${creditsPerSecond[affordableAlternative] * clipSeconds} credits`}
          </button>
        )}
        {shortfall > 0 && (
          <button type="button" onClick={() => setChoice("1080p")} className={choiceClass}>
            Keep 1080p
          </button>
        )}
      </div>
      {shortfall > 0 && (
        <p className="mt-3 text-base leading-7 text-muted">
          {!affordableAlternative && "No resolution fits this balance. "}
          To generate at 1080p, <a className="text-accent-strong underline" href={adobeCreditControl.priceSource}>view credit options</a> or wait for the next reset.
        </p>
      )}
      <p className="mt-5 border-t border-border pt-4 text-base leading-7 text-muted">You can change the resolution here without making a clip or spending credits.</p>
    </section>
  );
}
