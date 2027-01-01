"use client";

import { useState } from "react";

const question = "Should we offer a one-time credit pack to Firefly editors who hit their limit? I want to know whether we’d earn more or just move sales away from existing plans.";

const example = [
  ["Decision", "Expand the pack offer, change the price or drop it."],
  ["Method", "Randomly assign eligible accounts when they first run out of credits. Half see the existing options. The other half also see a one-time pack. Keep each account in its assigned group."],
  ["What to measure", "Compare 90-day contribution per assigned account. Count revenue from all plans and packs, then subtract refunds and usage costs. Include accounts that never buy."],
  ["What could go wrong", "Look for fewer renewals, more billing disputes or editors spending more without finishing more projects. Track repeat purchases separately."],
  ["Decision rule", "Expand only if the lift covers rollout costs and customer outcomes stay within agreed limits. If annual renewals are still unknown, keep the pilot small."],
  ["Still open", "Agree on the smallest worthwhile lift and acceptable changes in renewals and disputes. Use baseline variation to size the pilot."],
];

export function ExperimentBrief({ instructions }: { instructions: string }) {
  const [showSkill, setShowSkill] = useState(false);
  const [message, setMessage] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(instructions);
      setMessage("Instructions copied");
    } catch {
      setShowSkill(true);
      setMessage("Select and copy the instructions below.");
    }
  }

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a className="button-primary gap-2" href="/downloads/pm-experiment-brief.zip" download>
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></svg>
          Download skill (.zip)
        </a>
        <button type="button" className="button-secondary cursor-pointer gap-2" onClick={copy}>
          <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 5V3H3v13h2" /></svg>
          Copy instructions
        </button>
        <span role="status" className="text-sm text-accent-strong">{message}</span>
      </div>

      <section id="example" className="shell-card mt-8 scroll-mt-6 overflow-hidden rounded-3xl" aria-label="Skill preview">
        <div role="group" aria-label="Preview content" className="flex flex-wrap gap-2 border-b border-border p-3 sm:px-6">
          {["Example brief", "Skill instructions"].map((tab, i) => (
            <button key={tab} type="button" aria-pressed={showSkill === Boolean(i)}
              onClick={() => { setShowSkill(i === 1); setMessage(""); }}
              className="cursor-pointer rounded-full px-3 py-2.5 text-sm font-semibold text-muted hover:bg-surface-strong aria-pressed:bg-accent-soft aria-pressed:text-accent-strong">
              {tab}
            </button>
          ))}
        </div>
        {showSkill ? (
          <div className="p-5 sm:p-8">
            <a className="reading-link text-sm font-semibold" href="/downloads/pm-experiment-brief.md" download="SKILL.md">Download SKILL.md</a>
            <pre className="mt-5 whitespace-pre-wrap wrap-anywhere font-mono text-sm leading-6">{instructions}</pre>
          </div>
        ) : (
          <>
            <div className="bg-surface-strong p-5 sm:px-8 sm:py-6">
              <h2 className="eyebrow">Sample prompt</h2>
              <p className="mt-3 text-lg leading-relaxed font-medium sm:text-xl">“{question}”</p>
            </div>
            <div className="px-5 py-6 sm:px-8">
              <h2 className="eyebrow">Proposed pilot</h2>
              <dl className="mt-1 divide-y divide-border">
                {example.map(([label, detail]) => (
                  <div key={label} className="grid gap-1 py-4 text-base leading-7 sm:grid-cols-[11rem_1fr] sm:gap-6">
                    <dt className="font-semibold">{label}</dt>
                    <dd className="text-muted">{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </>
        )}
      </section>
    </>
  );
}
