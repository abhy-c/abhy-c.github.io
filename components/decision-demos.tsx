"use client";

import { useState, type ReactNode } from "react";
import { checkSampleExport, deliveryStages } from "@/lib/delivery-stages";
import { reconcileSampleInvoice } from "@/lib/project-demo";

const muted = "text-sm leading-6 text-muted";
const label = "text-xs font-bold uppercase tracking-[0.1em] text-accent-strong";
const headline = "text-2xl font-semibold leading-tight tracking-tight";
const action = "rounded-xl bg-accent-strong px-4 py-2.5 text-sm font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50";
const choice = "rounded-xl border border-border px-3 py-2 text-sm font-semibold hover:border-accent-strong aria-pressed:bg-accent-soft aria-pressed:text-accent-strong aria-pressed:border-accent-strong";
const reset = "text-sm font-semibold underline underline-offset-4";

function Workbench({title, result, children, onReset, resetLabel = "Reset"}: {
  title: string; result: ReactNode; children: ReactNode; onReset: () => void; resetLabel?: string;
}) {
  return <div className="grid overflow-hidden rounded-2xl border border-border bg-surface text-foreground md:grid-cols-[1.2fr_1fr]">
    <div className="min-w-0 space-y-3 p-4 sm:space-y-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className={label}>{title}</h3>
        <button type="button" className={reset} onClick={onReset}>{resetLabel}</button>
      </div>
      {children}
    </div>
    <div className="flex min-w-0 flex-col justify-center gap-3 bg-[#103e3e] p-4 text-white sm:gap-4 sm:p-7" aria-live="polite">
      {result}
    </div>
  </div>;
}

const memos = [
  { id: "CM-11", issued: "2026-10-04", customer: "C-104", part: "P-7", remaining: 150, active: true },
  { id: "CM-18", issued: "2026-11-01", customer: "C-104", remaining: 140, active: true },
  { id: "CM-20", issued: "2026-11-02", customer: "C-104", part: "P-9", remaining: 250, active: true },
];
const captions = "text-xs font-bold uppercase tracking-[0.12em] text-[#a6e5dc]";

export function InvoiceDemo() {
  const [paid, setPaid] = useState(760);
  const invoice = { customer: "C-104", part: "P-7", issued: "2026-11-20", billed: 1000, paid };
  const { claim, rows, available, shortfall } = reconcileSampleInvoice(invoice, memos);
  return <Workbench title="Customer C-104 · Part P-7" onReset={() => setPaid(760)} result={<>
    <p className={captions}>{shortfall ? "Manual review" : claim ? "Covered in full" : "Paid in full"}</p>
    <p className="text-3xl font-semibold tracking-tight tabular-nums">{shortfall ? "$" + shortfall + " short" : claim ? "$" + claim + " covered" : "No deduction"}</p>
    <p className="leading-6">{shortfall ? "Hold the entire claim for a finance reviewer. No credit is allocated." : claim ? "Use the oldest eligible credit first. Finance can check this proposal before posting." : "Leave every credit balance untouched."}</p>
    <div className="space-y-2 border-t border-white/30 pt-4 text-sm tabular-nums">
      <div className="flex justify-between text-[#a6e5dc]"><span>Eligible credit</span><span>Proposed</span></div>
      {rows.map(row => <div key={row.id} className="flex justify-between gap-2"><span>{row.id} · ${row.remaining}</span><strong>${row.allocated}</strong></div>)}
    </div>
  </>}>
    <div>
      <label className={headline} htmlFor="paid">Payment of ${paid.toLocaleString("en-US")}</label>
      <p className={muted}>$1,000 billed · ${claim.toLocaleString("en-US")} deduction</p>
      <input id="paid" aria-valuetext={"$" + paid} className="mt-3 h-8 w-full cursor-pointer accent-accent-strong" type="range" min="0" max="1000" value={paid} onChange={e => setPaid(e.target.valueAsNumber)} />
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">{[760,710,709,620].map(n => <button key={n} type="button" className={choice} aria-pressed={paid === n} onClick={() => setPaid(n)}>${n}</button>)}</div>
    </div>
    <p className={muted}><strong className="text-foreground">${available} in eligible credits.</strong> Excluded CM-20 ($250) because it applies to part P-9.</p>
  </Workbench>;
}

const reviewExamples = {
  "northstar-ai": ["Northstar Labs", "Evaluate AI workflows", "I reviewed 40 sample AI responses and documented errors for the product team.", "I trained the model on 40 examples and improved accuracy by 30%.", "I reviewed 40 sample responses and documented the errors for the product team.", "The record supports a review. It says nothing about training or an accuracy gain."],
  "cedarpay-risk": ["CedarPay", "Improve risk reviews", "I mapped the escalation path with two compliance analysts.", "I approved the new risk policy for the company.", "I worked with two compliance analysts to map how cases reach a reviewer.", "Mapping the process does not establish authority to approve policy."],
  "orbit-strategy": ["Orbit Systems", "Research customer needs", "I interviewed eight customers about onboarding and shared a summary with sales.", "I increased conversion by 18% through customer interviews.", "I interviewed eight customers about onboarding and shared my findings with sales.", "The record supports the interviews. There is no conversion measurement."],
} as const;
export type SampleRole = keyof typeof reviewExamples;
export type Reviews = Partial<Record<SampleRole, "revised" | "approved">>;

export function DraftReview({role, changeRole, reviews, update}: {
  role: SampleRole; changeRole: (role: SampleRole) => void; reviews: Reviews; update: (next: Reviews) => void;
}) {
  const [,requirement,evidence,original,revision,reason] = reviewExamples[role];
  const status = reviews[role];
  return <Workbench title="Sample application" resetLabel="Reset role" onReset={() => update({...reviews, [role]: undefined})} result={<>
    <p className={captions}>{status === "approved" ? "Approved for this draft" : status ? "Revised draft" : "Unverified sample draft"}</p>
    <p className="text-xl font-medium leading-snug">“{status ? revision : original}”</p>
    <p className="text-sm leading-6 text-[#cff1ed]">{status === "approved" ? "Saved for this role until you reset or reload. Nothing was submitted." : status ? "Compare the revision with the source before approving it." : reason}</p>
    <button className="self-start rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-accent-strong" type="button" onClick={() => update({...reviews,[role]:status === "approved" ? undefined : status ? "approved" : "revised"})}>
      {status === "approved" ? "Reopen original draft" : status ? "Approve wording" : "Replace unsupported claim"}
    </button>
  </>}>
    <div className="flex flex-wrap gap-2">{(Object.keys(reviewExamples) as SampleRole[]).map(key => <button key={key} className={choice} type="button" aria-pressed={role === key} onClick={() => changeRole(key)}>{reviewExamples[key][0]}</button>)}</div>
    <div><p className={muted}>Role requirement</p><p className={headline}>{requirement}</p></div>
    <div><p className={label}>Candidate record</p><p className="mt-2 leading-6">{evidence}</p></div>
  </Workbench>;
}

export function DeliveryDemo() {
  const [stage, setStage] = useState<keyof typeof deliveryStages>("QA review");
  const [fixed, setFixed] = useState(false);
  const [checks, setChecks] = useState<ReturnType<typeof checkSampleExport> | null>(null);
  const current = deliveryStages[stage];
  const qa = stage === "QA review";
  const passed = checks?.every(check => check.pass);
  const resetIssue = () => { setFixed(false); setChecks(null); };
  const status = passed ? "Ready for product review" : fixed ? "QA retest required" : "Follow-up required";

  return <Workbench title="Orders · CSV export" onReset={() => { setStage("QA review"); resetIssue(); }} result={<>
    <p className={captions}>{qa ? status : current.status}</p>
    {qa ? <>
      <p className={headline}>{passed ? "Both export checks passed." : fixed ? "Does the fix work for both ranges?" : "An empty file looks like a broken export."}</p>
      {checks && <ul className="space-y-2 border-t border-white/30 pt-3 text-sm">
        {checks.map(check => <li key={check.name}><b>{check.pass ? "Pass" : "Fail"} · {check.name}</b><br/>{check.observed}</li>)}
      </ul>}
      <p className="leading-6">{passed ? "The product owner can now decide whether to release." : fixed ? "Check that a range with orders still exports the right rows." : "When no orders match, show a message and skip the download."}</p>
    </> : <><p className={headline}>{current.label}</p><p className="leading-6">{current.detail}</p></>}
  </>}>
    <div className="flex flex-wrap gap-2">{(Object.keys(deliveryStages) as (keyof typeof deliveryStages)[]).map(s =>
      <button key={s} type="button" className={choice} aria-pressed={s === stage} onClick={() => setStage(s)}>{s}</button>
    )}</div>
    <p className="text-lg font-semibold leading-snug">{qa && fixed ? "The sample now handles a range with no orders." : current.artifact}</p>
    {qa && <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {!passed && <button className={action} type="button" onClick={() => setChecks(checkSampleExport(fixed))}>Run both checks</button>}
        {fixed ? <button className={choice} type="button" onClick={resetIssue}>Reopen issue</button> :
          <button className={choice} type="button" onClick={() => { setFixed(true); setChecks(null); }}>Simulate the fix</button>}
      </div>
      <p className={muted}>Checks run on sample orders in your browser. No files are saved.</p>
    </div>}
  </Workbench>;
}
