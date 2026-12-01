import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Consulting",
  alternates: { canonical: "/consulting" },
  description:
    "Free introductory consulting conversations around product strategy, AI opportunities, SQL-backed decision making, and fintech execution.",
};

const fitPoints = [
  "You need a sharper framing of a product decision, not just more brainstorming.",
  "You are evaluating where AI meaningfully belongs in a workflow or roadmap.",
  "You want to tie qualitative judgment to metrics, SQL analysis, or clearer operating rhythms.",
  "You are working in B2B, fintech, or another high-context environment where risk and execution need equal weight.",
];

export default function ConsultingPage() {
  const calendlyUrl = siteConfig.consulting.calendlyUrl;

  return (
    <div>
      <section className="max-w-4xl border-b border-border pb-16 pt-12 sm:pb-20 sm:pt-20">
        <p className="eyebrow">Consulting</p>
        <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-foreground sm:text-7xl">
          Good product advice should leave you with a decision, not a deck.
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
          I help teams bring structure to product questions across AI, data, fintech, and
          regulated workflows—especially when the tradeoffs are real and the path forward is not.
        </p>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-3xl">
          <p className="eyebrow">What this is for</p>
          <h2 className="section-title mt-3 font-semibold text-foreground">
            A short working session to clarify where to focus next.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            This is a practical conversation, not a generic networking call. The best fit is a team
            or founder with a real product question that needs better structure.
          </p>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_0.95fr]">
          <div className="rounded-2xl bg-foreground p-7 text-white sm:p-9">
            <p className="eyebrow eyebrow-on-dark">Free intro session</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white">
              {siteConfig.consulting.activeOffer.name}
            </h3>
            <p className="mt-2 text-sm text-white/60">{siteConfig.consulting.activeOffer.duration}</p>
            <p className="mt-5 text-base leading-7 text-white/72">
              {siteConfig.consulting.activeOffer.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {calendlyUrl ? (
                <a
                  href={calendlyUrl}
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground"
                >
                  {siteConfig.consulting.primaryCtaLabel}
                </a>
              ) : (
                <span className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white/72">
                  Booking opens soon
                </span>
              )}
              <Link
                href="/blog"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white"
              >
                Read the writing first
              </Link>
            </div>
          </div>
          <div className="grid gap-4">
            {fitPoints.map((point) => (
              <div key={point} className="rounded-2xl border border-border bg-surface p-5">
                <p className="text-base leading-7 text-foreground">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
