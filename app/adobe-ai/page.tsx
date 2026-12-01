import type { Metadata } from "next";
import { AdobeCreditRecovery } from "@/components/adobe-credit-recovery";
import { adobeCreditControl } from "@/lib/adobe-top-up";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const videoGuide = "https://helpx.adobe.com/firefly/web/work-with-audio-and-video/work-with-video/use-video-as-composition-reference.html";
const creditGuide = "https://helpx.adobe.com/creative-cloud/apps/generative-ai/generative-credits-access-and-use.html";
const communityReport = "https://community.adobe.com/questions-404/you-do-not-have-enough-credits-for-this-generative-action-should-indicate-how-many-are-missing-1479235";
const shareTitle = "Adobe Firefly case study: 300 credits left";
const shareDescription = "A five-second clip costs 500 credits at 1080p or 250 at 720p. Try the prototype and see how I’d test whether it helps creators finish a clip.";
const shareImage = {
  url: absoluteUrl("/og/firefly-300-credits-card.png"),
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "300 credits left: switch to 720p or keep 1080p. The Firefly prototype screenshot shows a 200-credit shortfall at 1080p.",
};

export const metadata: Metadata = {
  title: "Adobe Firefly Credit Recovery",
  description: "What could Adobe Firefly show a creator who doesn’t have enough credits for their next video?",
  alternates: { canonical: "/adobe-ai" },
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    url: absoluteUrl("/adobe-ai"),
    siteName: siteConfig.title,
    type: "website",
    images: [shareImage],
  },
  twitter: { card: "summary_large_image", title: shareTitle, description: shareDescription, images: [shareImage] },
};

const sectionClass = "space-y-4 border-t border-border pt-7 text-base leading-7 text-muted sm:text-lg sm:leading-8";
const headingClass = "text-2xl font-semibold tracking-tight text-foreground sm:text-3xl";
const summaryClass = "min-h-11 cursor-pointer py-2 font-semibold text-foreground";

export default function AdobeAiPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-9 py-8 font-sans sm:space-y-12 sm:py-14">
      <header className="space-y-4">
        <p className="text-base font-semibold text-accent-strong">Independent product case study</p>
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">Adobe Firefly: running short on video credits</h1>
        <p className="text-lg leading-8 text-muted">Say you have 300 credits left and want to make one more five-second clip. At 1080p, it costs 500 credits. At 720p, it costs 250. If you’re making a draft, 720p might be fine. If you need to deliver at 1080p, you’re still 200 credits short.</p>
        <p className="text-base leading-7 text-muted sm:text-lg sm:leading-8">We’d show that choice next to Generate. You could switch to 720p without re-entering your prompt, or keep 1080p and decide whether to buy credits or wait for your balance to reset.</p>
      </header>

      <AdobeCreditRecovery />

      <section aria-labelledby="evidence-heading" className={sectionClass}>
        <h2 id="evidence-heading" className={headingClass}>What Firefly already shows</h2>
        <p>Adobe’s guide shows where to find <a className="text-accent-strong underline" href={videoGuide}>credit details next to Generate</a>. It also explains <a className="text-accent-strong underline" href={creditGuide}>how to check your balance, wait for a reset, or buy more credits</a>. One creator on <a className="text-accent-strong underline" href={communityReport}>Adobe Community</a> said they got a message that they didn’t have enough credits and asked Firefly to show how many more they needed.</p>
        <p>What we’d need to know next is how often creators get stuck, whether they miss an existing way to recover, or whether the current screen adequately handles the same case.</p>
        <p>We picked 300 credits for the example. The clip costs come from <a className="text-accent-strong underline" href={adobeCreditControl.rulesSource}>Adobe’s rates for Firefly Video</a> at 24 frames per second. This example only applies when the plan charges credits for these clips.</p>
      </section>

      <section aria-labelledby="pilot-heading" className={sectionClass}>
        <h2 id="pilot-heading" className={headingClass}>What we’d test</h2>
        <p>We’d try the current flow on a plan that charges credits for video. If Firefly already shows how many credits are missing and offers a lower resolution that fits the balance, there’s no reason to build this. If it doesn’t, we’d check how many people run short and leave without a clip before deciding whether to run a test.</p>
        <p>Our guess is that putting the lower-resolution option next to Generate would help more people use a clip from the same task within 24 hours. We’d also want to know whether people end up making the clip again at 1080p, and what the change costs.</p>
        <p>In the A/B test, half the accounts would see the current screen and half would see the new option. We’d leave the model, prices, and ways to buy credits alone. We’d count an account as having used a clip if it added or downloaded one from the same task. That’s something we can measure, even if we can’t tell whether the whole project got finished.</p>

        <details className="border-y border-border">
          <summary className={summaryClass}>How we’d run the test and decide what to ship</summary>
          <div className="space-y-4 pb-5">
            <p><strong className="text-foreground">Who’s in the test.</strong> An account enters the first time it has access to Firefly Video, can’t afford 1080p, and can afford a lower resolution. We randomly assign it to one screen and keep it there on later visits. We count every assigned account, even if it never makes a clip.</p>
            <p><strong className="text-foreground">How many accounts we’d need.</strong> That depends on how often people use clips today and how much of an improvement would be worth shipping. Before the test, we’d check that both versions let us trace what happened to the same account and task. We’d report the difference in percentage points and show how uncertain it is. We could also use regression to account for differences in prior usage, but the main result comes from comparing the two randomly assigned groups.</p>
            <p><strong className="text-foreground">Who might benefit more.</strong> Someone whose credits reset tomorrow has a better reason to wait. We’d compare the two versions separately for accounts that reset within three days and those that reset later. We’d define those groups up front and check that any apparent difference holds up before rolling out to just one of them.</p>
            <p><strong className="text-foreground">What might get worse.</strong> We’d look for accounts that make a lower-resolution clip, then make a new one at 1080p for the same task within 24 hours. That could mean the first clip didn’t work, or it could be a draft they planned all along. We’d also compare 30-day contribution per assigned account: add-on revenue after refunds, minus variable generation costs, including retries. We’d track support contacts separately.</p>
            <p><strong className="text-foreground">When we’d ship.</strong> Before the test, we’d agree on how much extra clip use would justify the change and how much rework or lost contribution we’d accept. We’d expand only if the result meets those conditions. If it’s unclear, we wait. If it exceeds either limit, we stop or change the design.</p>
            <p><strong className="text-foreground">What we’d give up for more clip use.</strong> Say four more accounts use a clip, but we earn $20 less in contribution over 30 days. That’s $5 in lost contribution for each additional account that uses a clip. We’d use that number to decide whether the improvement is worth the cost. The numbers here are just an example.</p>
            <p><strong className="text-foreground">What it would take to break even.</strong> In a separate example, say the new screen brings in $120 less in add-on revenue after refunds over 30 days, but saves $80 in generation costs for the same number of accounts. We’d still be $40 short. To break even, generation costs would need to fall by $120 instead of $80. This uses sample numbers and leaves out the one-time cost to build the feature.</p>
          </div>
        </details>
      </section>

      <section aria-labelledby="reference-heading" className={sectionClass}>
        <h2 id="reference-heading" className={headingClass}>Pricing and glossary</h2>
        <p><a className="text-accent-strong underline" href={adobeCreditControl.priceSource}>Adobe’s credit add-on pricing</a></p>
        <details className="border-y border-border">
          <summary className={summaryClass}>Glossary</summary>
          <dl className="space-y-3 pb-5">
            <div><dt className="font-semibold text-foreground">Cohort</dt><dd>A group we look at separately, such as accounts whose credits reset within three days.</dd></div>
            <div><dt className="font-semibold text-foreground">Control and treatment</dt><dd>The control group sees the current screen. The treatment group sees the one we want to test.</dd></div>
            <div><dt className="font-semibold text-foreground">Lift and confidence interval</dt><dd>If clip use goes from 20% to 24%, that’s a lift of four percentage points. A confidence interval shows how uncertain that estimate is.</dd></div>
            <div><dt className="font-semibold text-foreground">Guardrail and rework proxy</dt><dd>A guardrail limits how much we’re willing to let something get worse. Making a second clip can be a sign of rework, but we’d still need to find out why it happened.</dd></div>
            <div><dt className="font-semibold text-foreground">Contribution margin</dt><dd>What’s left after subtracting variable costs from revenue. Here we look only at the revenue and costs the test could change, in dollars per account.</dd></div>
          </dl>
        </details>
        <p>This is an independent prototype and a proposed test, not a report on Adobe’s results.</p>
      </section>
    </article>
  );
}
