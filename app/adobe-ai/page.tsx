import type { Metadata } from "next";
import { AdobeCreditRecovery } from "@/components/adobe-credit-recovery";
import { FireflyBreakEvenChart, FireflyCreditCostChart, FireflyTestDiagram } from "@/components/firefly-case-study-figures";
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
        <p className="text-base font-semibold text-accent-strong">Independent case study · Prototype and proposed test</p>
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl">Adobe Firefly: running short on video credits</h1>
        <p className="text-lg leading-8 text-muted">Say you have 300 credits left and want to make one more five-second clip. At 1080p, it costs 500 credits. At 720p, it costs 250. If you’re making a draft, 720p might be fine. If you need to deliver at 1080p, you’re still 200 credits short.</p>
        <p className="text-base leading-7 text-muted sm:text-lg sm:leading-8">We’d show that choice next to Generate. You could switch to 720p without re-entering your prompt, or keep 1080p and decide whether to buy credits or wait for your balance to reset.</p>
        <p className="border-l-4 border-accent pl-4 text-base leading-7 text-muted"><strong className="text-foreground">Recommendation:</strong> Check whether creators already have an easy way to recover. If they don’t, test the shortcut before changing prices or credit allowances.</p>
      </header>

      <AdobeCreditRecovery />

      <FireflyCreditCostChart source={adobeCreditControl.rulesSource} />

      <section aria-labelledby="evidence-heading" className={sectionClass}>
        <h2 id="evidence-heading" className={headingClass}>What we know about the problem</h2>
        <p>Adobe’s guide shows where to find <a className="text-accent-strong underline" href={videoGuide}>credit details next to Generate</a>. It also explains <a className="text-accent-strong underline" href={creditGuide}>how to check your balance, wait for a reset, or buy more credits</a>. One creator on <a className="text-accent-strong underline" href={communityReport}>Adobe Community</a> said they got a message that they didn’t have enough credits and asked Firefly to show how many more they needed.</p>
        <p>What we’d need to know next is how often creators get stuck, whether they miss an existing way to recover, or whether the current screen adequately handles the same case.</p>
      </section>

      <section aria-labelledby="pilot-heading" className={sectionClass}>
        <h2 id="pilot-heading" className={headingClass}>How we’d test the change</h2>
        <p>If Firefly already shows how many credits are missing and offers a lower resolution that fits the balance, there’s no reason to build a second version. If it doesn’t, we’d measure how many people run short and leave without a clip. If most already recover, we’d hold off on the test.</p>
        <p><strong className="text-foreground">Hypothesis:</strong> Putting the lower-resolution option next to Generate would help more people use a clip from the same task within 24 hours. We’d leave the model, prices, and ways to buy credits alone.</p>
        <FireflyTestDiagram />
        <p>We’d use adding or downloading a clip as a sign it was useful. We still wouldn’t know whether the creator finished the project.</p>

        <details className="border-y border-border">
          <summary className={summaryClass}>Test size, tracking, and who might benefit more</summary>
          <div className="space-y-4 pb-5">
            <p>We’d include only accounts with access to Firefly Video on a plan that charges credits for it. Each account would keep its original assignment on later visits.</p>
            <p><strong className="text-foreground">How many accounts we’d need.</strong> That depends on how often people use clips today and how much of an improvement would be worth shipping. Before the test, we’d check that both versions let us trace what happened to the same account and task. We’d report the difference in percentage points and show how uncertain it is. We could also use regression to account for differences in prior usage, but the main result comes from comparing the two randomly assigned groups.</p>
            <p><strong className="text-foreground">Who might benefit more.</strong> Someone whose credits reset tomorrow has a better reason to wait. We’d compare the two versions separately for accounts that reset within three days and those that reset later. We’d define those groups up front and check that any apparent difference holds up before rolling out to just one of them.</p>
          </div>
        </details>
      </section>

      <section aria-labelledby="decision-heading" className={sectionClass}>
        <h2 id="decision-heading" className={headingClass}>What would make us ship</h2>
        <p>Before the test, we’d agree on how much extra clip use would justify the change and how much rework or lost contribution we’d accept.</p>
        <dl className="space-y-3 text-base leading-7">
          <div><dt className="font-semibold text-foreground">Ship</dt><dd>Enough extra accounts use a clip, and neither guardrail is breached.</dd></div>
          <div><dt className="font-semibold text-foreground">Wait</dt><dd>The result is too uncertain to say whether the change is worth shipping.</dd></div>
          <div><dt className="font-semibold text-foreground">Stop or revise</dt><dd>Clip use doesn’t improve enough, or rework or lost contribution exceeds the limit.</dd></div>
        </dl>
        <details className="border-y border-border">
          <summary className={summaryClass}>What could get worse</summary>
          <div className="space-y-4 pb-5">
            <p><strong className="text-foreground">Rework.</strong> We’d look for accounts that make a lower-resolution clip, then make a new one at 1080p for the same task within 24 hours. The first clip may not have worked, or it may have been a planned draft.</p>
            <p><strong className="text-foreground">Contribution.</strong> We’d compare 30-day add-on revenue after refunds, minus variable generation costs including retries, per assigned account. We’d track support contacts separately.</p>
          </div>
        </details>
        <FireflyBreakEvenChart />
        <p><strong className="text-foreground">A separate example: what more clip use is worth.</strong> If four more accounts use a clip and 30-day contribution falls by $20, we give up $5 for each additional account that uses a clip. We’d decide before the test how much we’d be willing to give up.</p>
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
