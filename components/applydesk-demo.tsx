"use client";

import { useMemo, useState } from "react";

type DemoRole = {
  id: string;
  company: string;
  title: string;
  location: string;
  score: number;
  lane: string;
  freshness: string;
  status: string;
  rationale: string;
  nextStep: string;
};

const demoRoles: DemoRole[] = [
  {
    id: "northstar-ai",
    company: "Northstar Labs",
    title: "Senior Product Manager, AI Workflow",
    location: "New York · Hybrid",
    score: 92,
    lane: "Enterprise AI",
    freshness: "Posted 2 days ago",
    status: "Shortlisted",
    rationale: "Strong match for workflow design, AI product judgment, and cross-functional platform work.",
    nextStep: "Review the evaluation strategy and tailor the product leadership examples.",
  },
  {
    id: "cedarpay-risk",
    company: "CedarPay",
    title: "Product Manager, Risk Platform",
    location: "Remote · United States",
    score: 88,
    lane: "Fintech",
    freshness: "Posted 5 days ago",
    status: "Materials prepared",
    rationale: "Clear overlap with regulated systems, policy-aware journeys, and data-informed prioritization.",
    nextStep: "Verify the sponsorship language and complete the final resume review.",
  },
  {
    id: "orbit-strategy",
    company: "Orbit Systems",
    title: "Product Strategy Lead",
    location: "New York · On-site",
    score: 84,
    lane: "B2B SaaS",
    freshness: "Posted 8 days ago",
    status: "Discovered",
    rationale: "Good strategy fit, with a weaker match on the role's commercial ownership requirement.",
    nextStep: "Research the team structure before deciding whether to invest in an application.",
  },
];

const tabs = ["Focus", "Roles", "Resume", "Safety"] as const;
type DemoTab = (typeof tabs)[number];

export function ApplyDeskDemo() {
  const [activeTab, setActiveTab] = useState<DemoTab>("Focus");
  const [selectedRoleId, setSelectedRoleId] = useState(demoRoles[0].id);
  const [completedActions, setCompletedActions] = useState<string[]>([]);

  const selectedRole = useMemo(
    () => demoRoles.find((role) => role.id === selectedRoleId) ?? demoRoles[0],
    [selectedRoleId],
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-[#d8dedb] bg-[#f4f2ec] shadow-[0_28px_70px_-52px_rgba(17,17,22,0.45)]">
      <div className="border-b border-[#d8dedb] bg-white px-4 py-3 sm:px-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#1f6f5b]" />
            <p className="text-sm font-semibold text-[#17211d]">Apply Desk</p>
            <span className="rounded-full bg-[#edf7f2] px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-[#1f6f5b]">
              Public demo
            </span>
          </div>
          <p className="text-xs text-[#60706a]">Synthetic data · browser-only interactions</p>
        </div>
      </div>

      <div className="grid min-h-[660px] lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="bg-[#19231f] p-4 text-[#f5f1e7] sm:p-5">
          <div className="mb-7">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-white/48">Workspace</p>
            <p className="mt-2 text-xl font-semibold tracking-[-0.035em]">Job search, with judgment.</p>
          </div>
          <nav aria-label="Apply Desk demo views" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-md px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                  activeTab === tab ? "bg-white/12 text-white" : "text-white/68 hover:bg-white/8 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
          <div className="mt-8 border-t border-white/12 pt-5 lg:mt-64">
            <p className="text-xs leading-5 text-white/54">
              The production system remains local, private, and human-controlled.
            </p>
          </div>
        </aside>

        <div className="min-w-0 p-4 sm:p-6 lg:p-7">
          {activeTab === "Focus" ? (
            <FocusView
              completedActions={completedActions}
              onComplete={(id) => setCompletedActions((items) => [...items, id])}
              onOpenRoles={() => setActiveTab("Roles")}
            />
          ) : null}
          {activeTab === "Roles" ? (
            <RolesView
              selectedRole={selectedRole}
              onSelect={setSelectedRoleId}
              onOpenResume={() => setActiveTab("Resume")}
            />
          ) : null}
          {activeTab === "Resume" ? <ResumeView role={selectedRole} /> : null}
          {activeTab === "Safety" ? <SafetyView /> : null}
        </div>
      </div>
    </div>
  );
}

function FocusView({
  completedActions,
  onComplete,
  onOpenRoles,
}: {
  completedActions: string[];
  onComplete: (id: string) => void;
  onOpenRoles: () => void;
}) {
  const actions = [
    { id: "review", title: "Review CedarPay resume", meta: "High priority · due today" },
    { id: "research", title: "Research Orbit Systems team", meta: "Normal priority · due tomorrow" },
    { id: "followup", title: "Prepare Northstar interview questions", meta: "High priority · due Friday" },
  ].filter((action) => !completedActions.includes(action.id));

  return (
    <div>
      <DemoHeading eyebrow="Today" title="A small queue of decisions that matter." />
      <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          ["12", "Eligible roles"],
          ["4", "High fit"],
          ["2", "Materials ready"],
          [String(actions.length), "Open actions"],
        ].map(([value, label]) => (
          <div key={label} className="rounded-lg border border-[#d8dedb] bg-white p-4">
            <p className="text-2xl font-bold tracking-[-0.04em] text-[#17211d]">{value}</p>
            <p className="mt-1 text-xs text-[#60706a]">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <section className="rounded-lg border border-[#d8dedb] bg-white p-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-semibold text-[#17211d]">Best next applications</h3>
            <button type="button" onClick={onOpenRoles} className="text-xs font-bold text-[#1f6f5b]">View roles</button>
          </div>
          <div className="mt-4 divide-y divide-[#e7ebe8]">
            {demoRoles.slice(0, 2).map((role) => (
              <div key={role.id} className="grid grid-cols-[1fr_auto] gap-4 py-4">
                <div>
                  <p className="text-sm font-semibold text-[#17211d]">{role.title}</p>
                  <p className="mt-1 text-xs text-[#60706a]">{role.company} · {role.freshness}</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#edf7f2] text-sm font-bold text-[#1f6f5b]">
                  {role.score}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-[#d8dedb] bg-white p-5">
          <h3 className="font-semibold text-[#17211d]">Personal actions</h3>
          <div className="mt-4 space-y-3">
            {actions.length ? actions.map((action) => (
              <div key={action.id} className="flex items-center justify-between gap-4 rounded-md bg-[#f7f8f7] p-3">
                <div>
                  <p className="text-sm font-semibold text-[#17211d]">{action.title}</p>
                  <p className="mt-1 text-xs text-[#60706a]">{action.meta}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onComplete(action.id)}
                  className="rounded-md border border-[#d8dedb] bg-white px-3 py-2 text-xs font-bold text-[#17211d]"
                >
                  Done
                </button>
              </div>
            )) : (
              <p className="rounded-md bg-[#edf7f2] p-4 text-sm text-[#1f6f5b]">Queue cleared. Nothing else is due today.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function RolesView({
  selectedRole,
  onSelect,
  onOpenResume,
}: {
  selectedRole: DemoRole;
  onSelect: (id: string) => void;
  onOpenResume: () => void;
}) {
  return (
    <div>
      <DemoHeading eyebrow="Ranked role queue" title="Fresh roles, scored before effort is spent." />
      <div className="mt-6 grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="space-y-3">
          {demoRoles.map((role) => (
            <button
              key={role.id}
              type="button"
              onClick={() => onSelect(role.id)}
              className={`w-full rounded-lg border p-4 text-left transition-colors ${
                selectedRole.id === role.id
                  ? "border-[#1f6f5b] bg-[#edf7f2]"
                  : "border-[#d8dedb] bg-white hover:border-[#aebbb5]"
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#17211d]">{role.title}</p>
                  <p className="mt-1 text-xs text-[#60706a]">{role.company} · {role.location}</p>
                </div>
                <span className="text-lg font-bold text-[#1f6f5b]">{role.score}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-[0.66rem] font-bold uppercase tracking-[0.07em] text-[#60706a]">
                <span>{role.lane}</span><span>·</span><span>{role.freshness}</span>
              </div>
            </button>
          ))}
        </div>

        <section className="rounded-lg border border-[#d8dedb] bg-white p-5 sm:p-6">
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1f6f5b]">{selectedRole.status}</p>
              <h3 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.04em] text-[#17211d]">{selectedRole.title}</h3>
              <p className="mt-2 text-sm text-[#60706a]">{selectedRole.company} · {selectedRole.location}</p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#edf7f2] text-xl font-bold text-[#1f6f5b]">
              {selectedRole.score}
            </span>
          </div>
          <div className="mt-6 border-t border-[#e7ebe8] pt-5">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#60706a]">Why it ranks</p>
            <p className="mt-2 text-sm leading-6 text-[#17211d]">{selectedRole.rationale}</p>
          </div>
          <div className="mt-5 rounded-md bg-[#f7f8f7] p-4">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#60706a]">Next human decision</p>
            <p className="mt-2 text-sm leading-6 text-[#17211d]">{selectedRole.nextStep}</p>
          </div>
          <button type="button" onClick={onOpenResume} className="mt-6 rounded-md bg-[#1f6f5b] px-4 py-2.5 text-sm font-bold text-white">
            Open workspace
          </button>
        </section>
      </div>
    </div>
  );
}

function ResumeView({ role }: { role: DemoRole }) {
  const [selected, setSelected] = useState("Evidence-led product leadership");
  const [approved, setApproved] = useState(false);
  const choices = [
    "Evidence-led product leadership",
    "Regulated workflow design",
    "Cross-functional AI delivery",
  ];

  return (
    <div>
      <DemoHeading eyebrow="Resume workspace" title="Tailor evidence without rewriting the facts." />
      <div className="mt-6 grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <section className="rounded-lg border border-[#d8dedb] bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#1f6f5b]">Selected role</p>
          <h3 className="mt-2 text-lg font-semibold text-[#17211d]">{role.title}</h3>
          <p className="mt-1 text-sm text-[#60706a]">{role.company}</p>
          <div className="mt-6 space-y-2">
            {choices.map((choice) => (
              <button
                key={choice}
                type="button"
                onClick={() => {
                  setSelected(choice);
                  setApproved(false);
                }}
                className={`w-full rounded-md border p-3 text-left text-sm font-semibold ${
                  selected === choice ? "border-[#1f6f5b] bg-[#edf7f2] text-[#1f6f5b]" : "border-[#d8dedb] text-[#17211d]"
                }`}
              >
                {choice}
              </button>
            ))}
          </div>
        </section>
        <section className="rounded-lg border border-[#d8dedb] bg-white p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-[#e7ebe8] pb-4">
            <p className="text-sm font-semibold text-[#17211d]">Bullet recommendation</p>
            <span className="rounded-full bg-[#edf7f2] px-2.5 py-1 text-xs font-bold text-[#1f6f5b]">Fact-bank backed</span>
          </div>
          <p className="mt-5 text-sm leading-7 text-[#17211d]">
            Led cross-functional product work by translating complex requirements into a prioritized delivery plan, measurable decision points, and a clear stakeholder operating rhythm.
          </p>
          <div className="mt-5 rounded-md bg-[#f7f8f7] p-4 text-xs leading-5 text-[#60706a]">
            Selected angle: <strong className="text-[#17211d]">{selected}</strong>. The production system preserves the original Word template and records provenance for every replacement.
          </div>
          <button
            type="button"
            onClick={() => setApproved(true)}
            className="mt-6 rounded-md bg-[#1f6f5b] px-4 py-2.5 text-sm font-bold text-white"
          >
            {approved ? "Selection approved" : "Approve selection"}
          </button>
        </section>
      </div>
    </div>
  );
}

function SafetyView() {
  const controls = [
    ["Local by default", "The working application binds to localhost and reads private files only from its local runtime."],
    ["Human-controlled actions", "It prepares decisions and materials but does not submit applications, send outreach, or bypass CAPTCHAs."],
    ["Evidence over invention", "Resume changes are limited to approved, fact-backed material with a provenance record."],
    ["Public demo boundary", "This portfolio version contains hard-coded synthetic fixtures and has no connection to the private service."],
  ];

  return (
    <div>
      <DemoHeading eyebrow="Privacy architecture" title="The public artifact shows the system, not the person inside it." />
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {controls.map(([title, body], index) => (
          <section key={title} className="rounded-lg border border-[#d8dedb] bg-white p-5">
            <p className="text-xs font-bold text-[#1f6f5b]">0{index + 1}</p>
            <h3 className="mt-5 font-semibold text-[#17211d]">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-[#60706a]">{body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}

function DemoHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-[0.68rem] font-bold uppercase tracking-[0.11em] text-[#1f6f5b]">{eyebrow}</p>
      <h2 className="mt-2 max-w-3xl text-2xl font-semibold leading-tight tracking-[-0.045em] text-[#17211d] sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
