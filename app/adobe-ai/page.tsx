import { ProjectIcon } from "@/components/project-icon";
import type { Metadata } from "next";
import Link from "next/link";
import { FireflyAttemptPlanner } from "@/components/firefly-attempt-planner";
import { FireflyDraftDecision } from "@/components/firefly-draft-decision";
import { pilotRevenueExample, RevenueContributionChart } from "@/components/firefly-planner-visuals";
import { FireflyTwoShotStudy } from "@/components/firefly-two-shot-study";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const creditRates = "https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-faq.html";
const creditDetails = "https://helpx.adobe.com/firefly/web/work-with-audio-and-video/work-with-video/use-video-as-composition-reference.html";
const shortfallReport = "https://community.adobe.com/questions-404/you-do-not-have-enough-credits-for-this-generative-action-should-indicate-how-many-are-missing-1479235";
const attemptsReport = "https://community.adobe.com/feature-requests-405/idea-reassessing-generative-credit-costs-for-firefly-video-to-drive-adoption-1623057";
const unwantedOutputReport = "https://community.adobe.com/questions-404/i-spent-hundreds-of-credits-trying-to-edit-the-videos-due-to-artifacts-like-wrong-faces-and-extra-words-can-you-help-me-get-some-credits-back-i-m-a-student-and-can-t-afford-to-buy-more-thank-you-1626674";
const title = "Helping Firefly creators plan around credit limits";
const description = "Two shots need 1080p. You have 1,500 credits. Compare a one-line budget message with an interactive planner.";
const shareImage = {
  url: absoluteUrl("/og/firefly-two-shot-planner.png"),
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Firefly attempt planner: 1,500 credits left, 1,000 for two 1080p attempts and 500 available for drafts or a buffer.",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/adobe-ai" },
  openGraph: {
    title,
    description,
    url: absoluteUrl("/adobe-ai"),
    siteName: siteConfig.title,
    type: "website",
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

const sectionClass = "space-y-4 border-t border-border pt-7 text-base leading-7 text-muted sm:text-lg sm:leading-8";
const headingClass = "text-2xl font-semibold tracking-tight text-foreground sm:text-3xl";
const subheadingClass = "text-lg font-semibold text-foreground sm:text-xl";
const linkClass = "text-accent-strong underline";
const pilotContribution = pilotRevenueExample.revenue - pilotRevenueExample.generationCost;
const dollars = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: Number.isInteger(value) ? 0 : 2 });
const pilotRows = [
  { label: "Net add-on revenue", value: pilotRevenueExample.revenue },
  { label: "Variable generation cost", value: pilotRevenueExample.generationCost },
  { label: "Contribution after those costs", value: pilotContribution },
];

export default function AdobeAiPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-9 py-8 font-sans sm:space-y-12 sm:py-14">
      <header className="space-y-4">
        <p className="text-base font-semibold text-accent-strong">Independent case study · Prototype and research plan</p>
        <ProjectIcon slug="adobe-ai" />
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">{title}</h1>
        <p className="text-lg leading-8 text-muted">Creators can run out of credits while working toward a usable video. This independent study explores whether better planning would help, or whether pricing and output quality are the real problems.</p>
        <p className="text-sm leading-6 text-muted"><strong className="text-foreground">My work:</strong> prototype and research plan. This is not an Adobe experiment or a report of Adobe results.</p>
        <nav aria-label="Case study sections" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold"><a className="reading-link" href="#demo-heading">Try the example</a><a className="reading-link" href="#discovery-heading">Research plan</a><a className="reading-link" href="#revenue-heading">Business case</a></nav>
        <p className="text-lg leading-8 text-muted">
          You have 1,500 credits left to generate video in Adobe Firefly. You need two five-second shots at 1080p. The opener looks good in the draft, but the product close-up still needs work: the label isn’t facing the camera.
        </p>
        <p className="text-base leading-7 text-muted sm:text-lg sm:leading-8">
          One attempt at 1080p for each shot costs 1,000 credits. That leaves 500: enough for two lower-resolution drafts, one more 1080p attempt if you need it, or one draft with 250 credits left over.
        </p>
      </header>

      <section aria-labelledby="product-decision-heading" className={sectionClass}>
        <h2 id="product-decision-heading" className={headingClass}>What should we fix?</h2>
        <p>When creators run out of credits before they have a usable clip, what we’d want to know is why. Did they spend more than they meant to, know the cost but have too few credits, or keep paying to fix the same issue with the output? Each answer points to a different change: show what fits before they spend, revisit pricing or credit allowances, or improve generation and editing.</p>
        <p>If budgeting turns out to be the problem, we’d test whether a line that updates as credits are spent is enough. The planner has more to offer when a render comes back unusable and the original budget no longer works. We’d only build it if more creators finish both shots with clips they actually use, without slowing down routine decisions.</p>
      </section>

      <section aria-labelledby="demo-heading" className={sectionClass}>
        <h2 id="demo-heading" className={headingClass}>Try the one-line message and the planner</h2>
        <FireflyTwoShotStudy />
      </section>

      <section aria-labelledby="evidence-heading" className={sectionClass}>
        <h2 id="evidence-heading" className={headingClass}>Why test this?</h2>
        <p>
          Adobe already shows <a className={linkClass} href={creditDetails}>credit details next to Generate</a>. In Adobe’s community, <a className={linkClass} href={shortfallReport}>one creator asked to see the shortfall</a>. Others described <a className={linkClass} href={attemptsReport}>how quickly multiple attempts ate into their budget</a> or <a className={linkClass} href={unwantedOutputReport}>spending more credits to fix unwanted changes</a>. What would help us decide what to build is knowing how often creators spend more than they planned, what they do next, and whether seeing the cost of the whole plan earlier would change their choice.
        </p>
        <p>
          The demo uses <a className={linkClass} href={creditRates}>Adobe’s published rates for Firefly Video at 24 fps</a>. It covers one model, one clip duration, and accounts that use credits for video. It doesn’t price partner models or estimate how many tries it takes to get a usable result.
        </p>
      </section>

      <section aria-labelledby="discovery-heading" className={sectionClass}>
        <h2 id="discovery-heading" className={headingClass}>How we’d find out what creators need</h2>
        <div className="space-y-2">
          <h3 className={subheadingClass}>Reconstruct a real shot before showing the prototype</h3>
          <p>We’d recruit creators on credit-metered plans who recently made a video. We’d talk to people who finished on their balance, people who ran low and changed settings or bought credits, and people who stopped. That gives us a comparison group rather than a sample made up entirely of complaints.</p>
          <p>With consent, we’d ask them to walk us through their last shot using generation history or a screen share. We’d ask what they needed to deliver, how many attempts they expected, when they checked the balance, and what made them stop or try again. For example: “What did you expect this attempt to cost?” and “What changed after you saw the result?” We’d save reactions to the prototype for the end.</p>
        </div>
        <div className="space-y-2">
          <h3 className={subheadingClass}>Measure the baseline by shot, not by click</h3>
          <p>With product access, we’d link attempts by a shot ID where available. For each credit-metered shot, we’d log the starting balance, quoted cost, model and settings, whether each generation completed or failed, and what the creator did next: changed settings, generated again, added or downloaded a clip, or bought credits. We wouldn’t need to store prompts or videos. Without a reliable shot ID, we’d use observed sessions to validate the grouping before reporting shot-level rates.</p>
          <p>We’d compare new and repeat video creators, and accounts that started with room for a final attempt but little room to iterate. We’d measure how often those shots ran out of credits before a clip was used and what happened next. Failed jobs stay separate from completed clips a creator didn’t want. When there’s no download, we’d look for later activity or ask the creator what happened to the shot.</p>
        </div>
        <dl className="space-y-3 text-base leading-7">
          <div><dt className="font-semibold text-foreground">Planning problem</dt><dd>Creators intended to save credits for a final attempt, could have done so, and were surprised when their drafts used up that budget. Test whether showing what fits changes their choices.</dd></div>
          <div><dt className="font-semibold text-foreground">Pricing problem</dt><dd>Creators correctly understood the spend but still couldn’t afford enough tries. Investigate the cost or credit allowance before adding more UI.</dd></div>
          <div><dt className="font-semibold text-foreground">Output-quality problem</dt><dd>Creators could afford to generate but kept trying to fix the same issue. Look at prompt adherence or editing controls. A budget display won’t fix the clip.</dd></div>
        </dl>
      </section>

      <section aria-labelledby="comparison-heading" className={sectionClass}>
        <h2 id="comparison-heading" className={headingClass}>What we’d test against the current screen</h2>
        <p><strong className="text-foreground">Hypothesis:</strong> The one-line message may be enough when the budget still covers the plan. After an unusable render, showing what’s already spent, which shots are still open, and what each next move costs may help more creators finish both shots.</p>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="border-t border-border pt-3 text-base leading-7">
            <h3 className={subheadingClass}>Current flow</h3>
            <p className="mt-1">Use the existing per-generation cost and account balance as they appear today. Verify the signed-in flow on an eligible plan before the study; we’re not assuming what the low-credit warning shows.</p>
          </div>
          <div className="border-t border-border pt-3 text-base leading-7">
            <h3 className={subheadingClass}>One-line message</h3>
            <p className="mt-1">Show what fits across the required shots in one line. Update it at the same point as the planner, so it shows the new balance and shortfall after the opener comes back unusable.</p>
          </div>
          <div className="border-t border-border pt-3 text-base leading-7">
            <h3 className={subheadingClass}>Full planner</h3>
            <p className="mt-1">Show what each shot has cost so far, what still needs an attempt, and what each next move would leave. Keep the starting balance, model, pricing, and available actions the same in each version.</p>
          </div>
        </div>
        <p><strong className="text-foreground">Prototype study:</strong> We’d randomly assign each participant to the current flow, the updated line, or the planner. All three groups would receive the same scenario and see only their assigned version, not this comparison page. After the opener returns unusable, we’d ask what they would do next, whether they could afford both shots, and how many credits would remain. We’d record their answers before showing any outcome or providing feedback, then compare accuracy, time to decide, and requests for help across groups. The line and planner intentionally show the shortfall; the question is whether people can use the information to make their next decision.</p>
        <p><strong className="text-foreground">Pilot outcome:</strong> We’d compare the share of assigned accounts that finish both planned shots at 1080p and actually use both clips within seven days, counting the first eligible project per account. First, we’d need to establish how to identify each planned shot and validate whether clips added to a project or used in an export are reliable signs of use. We’d check a sample with creators, including work finished outside Firefly, and report unobservable outcomes separately. Generating or downloading a clip alone wouldn’t count. We’d also track unplanned credit purchases and time to decide.</p>
        <p><strong className="text-foreground">Decision:</strong> Before the pilot, we’d agree on how much improvement in two-shot completion would justify the extra work. If the current screen is enough, leave it alone. If the updated line helps and the planner doesn’t improve completion enough to justify the cost, ship the line.</p>
      </section>

      <details className="rounded-xl border border-border bg-surface p-5 text-base leading-7 text-muted sm:p-7">
        <summary className="cursor-pointer font-semibold text-foreground">Explore the earlier one-shot examples</summary>
        <div className="mt-5 space-y-7">
          <FireflyDraftDecision />
          <FireflyAttemptPlanner />
        </div>
      </details>

      <section aria-labelledby="revenue-heading" className={sectionClass}>
        <h2 id="revenue-heading" className={headingClass}>How this could move revenue</h2>
        <p>Some creators may buy credits when they can see what the extra attempts would cost. Others may stick with the credits they have because they can plan around the balance. We’d count both. The planner could be useful even if it reduces add-on sales.</p>
        <p>For the decision to build a full planner, we’d randomize eligible accounts between the planner and the one-line message before they see either. We’d compare <strong className="text-foreground">net credit add-on revenue per assigned account</strong> over 30 days, including accounts that buy nothing. We’d leave prices and purchase options unchanged, subtract refunds, and check the difference again at 60 days to see whether the planner brought purchases forward rather than increasing revenue. We’d also monitor plan renewals and variable generation costs.</p>

        <figure className="rounded-xl border border-border bg-surface p-4 text-sm leading-6 sm:p-6 sm:text-base">
          <figcaption id="revenue-example" className={subheadingClass}>Worked example: {pilotRevenueExample.accounts.toLocaleString("en-US")} accounts per group</figcaption>
          <p className="mt-2">Illustrative 30-day differences between the full planner and the one-line message. These are not Adobe results.</p>
          <table aria-labelledby="revenue-example" className="mt-3 w-full table-fixed text-left tabular-nums">
            <thead className="border-b border-border text-foreground">
              <tr>
                <th scope="col" className="w-1/2 py-2 pr-2">Incremental impact</th>
                <th scope="col" className="py-2 pl-2 text-right">Per account</th>
                <th scope="col" className="py-2 pl-2 text-right">Group total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pilotRows.map(({ label, value }, i) => (
                <tr key={label} className={i === pilotRows.length - 1 ? "font-semibold text-foreground" : undefined}>
                  <th scope="row" className={i === pilotRows.length - 1 ? "py-2 pr-2" : "py-2 pr-2 font-normal"}>{label}</th>
                  <td className="py-2 pl-2 text-right">+{dollars(value / pilotRevenueExample.accounts)}</td>
                  <td className="py-2 pl-2 text-right">+{dollars(value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <RevenueContributionChart revenue={pilotRevenueExample.revenue} generationCost={pilotRevenueExample.generationCost} />
        </figure>

        <p>Per-account impact is how we compare the groups. Cumulative impact is how we decide whether the investment is worth it. If the same lift held across 25,000 eligible accounts over a comparable 30-day window, that would be $3,000 in additional revenue and $1,000 in additional contribution before build and maintenance costs. We wouldn’t extrapolate until we knew the eligible audience size and how uncertain the lift was.</p>
        <p>We’d read the revenue result alongside two-shot completion. An increase in credit sales is hard to call a win if creators are still paying for more attempts without getting clips they can use.</p>
        <p>I wrote more about <Link href="/blog/designing-ai-features-that-earn-trust" className={linkClass}>designing AI tools so users can make an informed choice</Link> before they commit to an action.</p>
      </section>
    </article>
  );
}
