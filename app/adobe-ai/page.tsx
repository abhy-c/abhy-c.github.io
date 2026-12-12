import { ProjectIcon } from "@/components/project-icon";
import type { Metadata } from "next";
import { pilotRevenueExample } from "@/components/firefly-planner-visuals";
import { FireflyTwoShotStudy } from "@/components/firefly-two-shot-study";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const creditRates = "https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-faq.html";
const creditDetails = "https://helpx.adobe.com/firefly/web/work-with-audio-and-video/work-with-video/use-video-as-composition-reference.html";
const attemptsReport = "https://community.adobe.com/feature-requests-405/idea-reassessing-generative-credit-costs-for-firefly-video-to-drive-adoption-1623057";
const unwantedOutputReport = "https://community.adobe.com/questions-404/i-spent-hundreds-of-credits-trying-to-edit-the-videos-due-to-artifacts-like-wrong-faces-and-extra-words-can-you-help-me-get-some-credits-back-i-m-a-student-and-can-t-afford-to-buy-more-thank-you-1626674";
const title = "Budgeting for video drafts in Adobe Firefly";
const description = "Two shots need 1080p. You have 1,500 credits. See a quick budget check and explore an optional planner.";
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
        <p className="text-base font-semibold text-accent-strong">Independent product case study · Prototype and proposed pilot</p>
        <ProjectIcon slug="adobe-ai" />
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">{title}</h1>
        <p className="text-lg leading-8 text-muted">An editor has 1,500 credits and needs two five-second videos at 1080p. One attempt at each costs 1,000 credits. The opening shot looks fine in draft, but the product label faces the wrong way in the close-up. The remaining 500 credits can pay for two 720p drafts or one more 1080p take.</p>
        <p className="text-lg leading-8 text-muted">I built a planner for editors who budget across several shots. The summary tells them whether their plan fits. They can open the planner before spending anything to decide which shot gets another try.</p>
        <nav aria-label="Case study sections" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold"><a className="reading-link" href="#demo-heading">Try the planner</a><a className="reading-link" href="#editor-study">Study design</a><a className="reading-link" href="#revenue-heading">Unit economics</a></nav>
      </header>

      <section aria-labelledby="demo-heading" className={sectionClass}>
        <h2 id="demo-heading" className={headingClass}>Try the two-shot budget</h2>
        <FireflyTwoShotStudy />
        <p className="text-sm">Estimates use <a className={linkClass} href={creditRates}>Adobe’s published Firefly Video rates</a> for five-second clips at 24 fps on a credit-metered plan. They cover the selected attempts, not a guaranteed usable clip.</p>
      </section>

      <section aria-labelledby="discovery-heading" className={sectionClass}>
        <h2 id="discovery-heading" className={headingClass}>Is budgeting the problem?</h2>
        <p>Adobe already shows <a className={linkClass} href={creditDetails}>the cost of an individual generation</a>. Creators have described <a className={linkClass} href={attemptsReport}>spending their balance on retries</a> and <a className={linkClass} href={unwantedOutputReport}>paying to fix unwanted changes</a>. Both can look like a budgeting problem in usage data.</p>
        <p>I’d ask high-volume editors to walk me through a recent project, including people who finished, bought more credits, or stopped. Where did actual spend depart from their plan? If they understood the cost but couldn’t afford the work, I’d investigate pricing. If they kept paying to correct the same defect, I’d prioritize editing controls. The planner is for editors who could finish on their balance but would allocate it differently.</p>
      </section>

      <section aria-labelledby="editor-study" className={sectionClass}>
        <h2 id="editor-study" className={headingClass}>Does the planner change the next attempt?</h2>
        <p><strong>Hypothesis:</strong> Editors working on several shots can use a shared credit budget more effectively when they compare draft options before generating. I’d start with a brief where both final attempts fit. Starting everyone at a shortfall would only test recovery.</p>
        <p><strong>Study design:</strong> Before showing the tool, ask which shot the editor would generate first, at what resolution, and how many retries they’d budget. Randomly assign editors to the current Firefly flow, the summary alone, or the summary with the optional planner. Give each group the same brief, rates, balance, and opportunity to revise. Confirm the current signed-in flow before running the study.</p>
        <p><strong>Instrumentation:</strong> In a consented study, link the original plan, options explored, and confirmed next attempt by session and shot. A switch to 720p and back is exploration. In a Firefly pilot, link the confirmed choice to the next generation on that shot to see what the editor actually ran. The public demo collects no study data.</p>
        <p><strong>Primary metric:</strong> Share of assigned accounts that use both requested 1080p clips within seven days on the original credit budget. Count the first eligible project per account, including editors who never open the planner. Validate clip use with editors when work finishes outside Firefly. Track decision time, unplanned purchases, and accepted lower-resolution deliveries separately.</p>
        <p><strong>Ship decision:</strong> Set the minimum worthwhile lift over the summary and size the pilot against baseline completion before launch. Keep the summary alone if it performs as well within that margin. If the estimate is too imprecise, collect more data before deciding.</p>
        <p><strong>Next experiment:</strong> If editors repeatedly trim drafts to leave room for final takes, test an upfront draft budget. Warn before the next attempt crosses the editor’s target and let them proceed. No credits would be locked.</p>
      </section>

      <section aria-labelledby="revenue-heading" className={sectionClass}>
        <h2 id="revenue-heading" className={headingClass}>What would justify a rollout?</h2>
        <p>I’d start with whether more editors finish both shots within their original budget. An editor buying extra credits to rescue an unfinished project counts as revenue, but it misses the outcome we built the planner for.</p>
        <p>To estimate the cost or return per account, compare the planner group with the summary-only group over 30 days. Count net add-on revenue across all assigned accounts, including nonbuyers, and subtract the difference in generation costs. Check again at 60 days in case the planner just moved purchases forward.</p>
        <figure className="rounded-xl border border-border bg-surface p-4 text-sm leading-6 sm:p-6 sm:text-base">
          <figcaption id="revenue-example" className={subheadingClass}>Worked example: {pilotRevenueExample.accounts.toLocaleString("en-US")} accounts per group</figcaption>
          <p className="mt-2">Illustrative 30-day lift over the summary alone. These are not Adobe results or a pilot sample-size recommendation.</p>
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
        </figure>

        <p>At the illustrative $0.04 per account, every $1,000 in rollout costs would take 25,000 account-months to recover from add-ons alone, assuming the lift holds.</p>
        <p>I’d pilot with editors who regularly juggle several projects. If more of them deliver both shots on budget, I’d use the observed contribution and the size of that cohort to price a rollout. If add-ons don’t cover the cost, I’d follow the cohort through renewal to see whether more editors stay subscribed before expanding.</p>
      </section>
    </article>
  );
}
