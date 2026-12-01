import { clipSeconds, creditsPerSecond, type VideoResolution } from "@/lib/adobe-credit-recovery";

const figureClass = "rounded-2xl border border-border bg-surface px-4 py-5 text-base leading-6 sm:px-6";
const figureHeading = "text-lg font-semibold text-foreground sm:text-xl";
const formats = ["540p", "720p", "1080p"] as const satisfies readonly VideoResolution[];
const exampleBalance = 300;
const maxCredits = creditsPerSecond["1080p"] * clipSeconds;

export function FireflyCreditCostChart({ source }: { source: string }) {
  return (
    <figure className={figureClass} aria-labelledby="credits-figure-title">
      <figcaption id="credits-figure-title" className={figureHeading}>Credits for a five-second clip</figcaption>
      <p className="mt-1 text-muted">Firefly Video at 24 frames per second, on a plan that charges credits for video.</p>
      <div aria-hidden="true" className="mt-5 grid grid-cols-[3.5rem_minmax(0,1fr)_2.5rem] items-end gap-2 text-right text-sm sm:gap-3">
        <span />
        <span className="relative h-6 font-semibold text-accent-strong"><span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${exampleBalance / maxCredits * 100}%` }}>300-credit balance</span></span>
        <span />
      </div>
      <dl className="space-y-3">
        {formats.map((resolution) => {
          const cost = creditsPerSecond[resolution] * clipSeconds;
          return (
            <div key={resolution} className="grid grid-cols-[3.5rem_minmax(0,1fr)_2.5rem] items-center gap-2 sm:gap-3">
              <dt className="font-semibold text-foreground">{resolution}</dt>
              <dd className="relative h-4 rounded-sm bg-accent-soft/40" aria-hidden="true">
                <span className={`absolute inset-y-0 left-0 rounded-sm ${cost > exampleBalance ? "bg-[#9c402c]" : "bg-accent-strong"}`} style={{ width: `${cost / maxCredits * 100}%` }} />
                <span className="absolute -inset-y-1 border-l-2 border-dashed border-foreground" style={{ left: `${exampleBalance / maxCredits * 100}%` }} />
              </dd>
              <dd className="text-right font-semibold tabular-nums text-foreground">{cost}<span className="sr-only"> credits</span></dd>
            </div>
          );
        })}
      </dl>
      <p className="mt-5 text-muted">The dashed line is the example balance, not an actual account. <a href={source} className="text-accent-strong underline">Adobe’s published credit rates</a>.</p>
    </figure>
  );
}

export function FireflyTestDiagram() {
  return (
    <figure className={figureClass} aria-labelledby="experiment-figure-title">
      <figcaption id="experiment-figure-title" className={figureHeading}>How accounts move through the test</figcaption>
      <ol className="mt-4 space-y-3 text-muted">
        <li className="rounded-lg bg-surface-strong px-4 py-3">
          <strong className="block text-foreground">1. First qualifying shortfall</strong>
          The account can’t afford 1080p, but a lower resolution fits its balance.
        </li>
        <li className="rounded-lg border border-border px-4 py-3">
          <strong className="block text-foreground">2. Randomly assign accounts 50/50</strong>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            <p className="border-l-2 border-border pl-3"><strong className="text-foreground">A · Control:</strong> Keep the current Firefly screen.</p>
            <p className="border-l-2 border-accent pl-3"><strong className="text-foreground">B · Treatment:</strong> Show the lower-resolution option next to Generate.</p>
          </div>
        </li>
        <li className="rounded-lg bg-surface-strong px-4 py-3">
          <strong className="block text-foreground">3. Compare both groups after 24 hours</strong>
          Count accounts that added or downloaded a clip from the same task. Include everyone assigned, even if they didn’t generate a clip.
        </li>
      </ol>
    </figure>
  );
}

const revenueChange = -120;
const generationSavings = 80;
const netChange = revenueChange + generationSavings;
const debtFloor = Math.min(0, revenueChange, netChange);
const cashSteps = [
  { label: "Add-on revenue lost after refunds", from: 0, to: revenueChange, amount: revenueChange, color: "bg-[#9c402c]" },
  { label: "Generation costs saved", from: revenueChange, to: netChange, amount: generationSavings, color: "bg-accent-strong" },
  { label: "Net change", from: 0, to: netChange, amount: netChange, color: "bg-[#314348]" },
];

export function FireflyBreakEvenChart() {
  return (
    <figure className={figureClass} aria-labelledby="break-even-title">
      <figcaption id="break-even-title" className={figureHeading}>What it would take to break even</figcaption>
      <p className="mt-1 text-muted">Illustrative 30-day comparison for the same number of accounts. These are not Adobe results.</p>
      <dl className="mt-4 space-y-3">
        {cashSteps.map(({ label, from, to, amount, color }) => (
          <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1.5">
            <dt className="text-muted">{label}</dt>
            <dd className="text-right font-semibold tabular-nums text-foreground">{amount < 0 ? "−" : "+"}${Math.abs(amount)}</dd>
            <dd aria-hidden="true" className="relative col-span-2 h-3 rounded-sm bg-accent-soft/40">
              <span className={`absolute inset-y-0 rounded-sm ${color}`} style={{ left: `${(Math.min(from, to) - debtFloor) / -debtFloor * 100}%`, width: `${Math.abs(to - from) / -debtFloor * 100}%` }} />
            </dd>
          </div>
        ))}
      </dl>
      <div aria-hidden="true" className="mt-2 flex justify-between text-sm tabular-nums text-muted"><span>−$120</span><span>−$80</span><span>−$40</span><span>$0</span></div>
      <p className="mt-4 text-muted">We’d need another $40 in savings to break even. This excludes the one-time cost of building the feature.</p>
    </figure>
  );
}
