import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/section";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Background, working style, and operating principles behind the portfolio and consulting practice.",
};

const timeline = [
  {
    title: "Product strategy in complex environments",
    body: "Bringing structure to B2B, fintech, and high-context product work where tradeoffs matter as much as features.",
  },
  {
    title: "Legal training translated into product judgment",
    body: "An ex-attorney perspective means sharper framing, stronger assumptions, and better handling of risk, ambiguity, and stakeholder pressure.",
  },
  {
    title: "Data-informed execution",
    body: "Using SQL, operational metrics, and evidence-led prioritization to make decisions more durable and less personality-driven.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-border py-12 sm:py-20">
        <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-white">
            <Image
              src={siteConfig.assets.headshot}
              alt="Professional headshot of Abhyudai Chauhan"
              width={900}
              height={1350}
              priority
              className="h-auto w-full object-cover object-center"
              sizes="(min-width: 1024px) 24rem, 100vw"
            />
          </div>
          <div>
            <p className="eyebrow">About</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-foreground sm:text-7xl">
              Legal rigor. Product judgment. Data close at hand.
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
              {siteConfig.author.bio}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={siteConfig.assets.resume}
                className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
              >
                Download resume
              </a>
              <a
                href={siteConfig.consulting.calendlyUrl}
                className="button-secondary"
              >
                {siteConfig.consulting.primaryCtaLabel}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="Background"
        title="A cross-disciplinary profile built for high-context teams."
        description="The through-line is translating ambiguity into practical decisions. Legal training sharpened reasoning. Product work sharpened prioritization. Data work keeps the operating model honest."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {timeline.map((entry) => (
            <div key={entry.title} className="shell-card rounded-[1.75rem] p-6">
              <h2 className="text-2xl font-semibold tracking-[-0.04em] text-foreground">
                {entry.title}
              </h2>
              <p className="mt-3 text-base leading-7 text-muted">{entry.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Operating style"
        title="How the work gets done."
        description="The goal is not just to recommend a strategy. It is to create a decision path, align stakeholders, and make the next move feel obvious enough to execute."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {[
            "Work backwards from the decision that matters, not from the volume of ideas available.",
            "Use user context and business constraints together rather than treating them as competing narratives.",
            "Treat SQL and analytics as shared product tools, not specialist-only territory.",
            "Prefer clear scopes, explicit assumptions, and measurable next steps over performative complexity.",
          ].map((principle) => (
            <div key={principle} className="shell-card rounded-[1.75rem] p-6">
              <p className="text-lg leading-8 text-foreground">{principle}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Next step"
        title="If the fit looks promising, the first step is a free consult."
        description="Bring a real product question. We can use the first conversation to clarify the decision, the evidence that matters, and whether I can help."
      >
        <div className="flex flex-wrap gap-3">
          <Link
            href="/consulting"
            className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
          >
            Book the free consult
          </Link>
          <a
            href={siteConfig.assets.resume}
            className="rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background"
          >
            Download resume
          </a>
        </div>
      </Section>
    </div>
  );
}
