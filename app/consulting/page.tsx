import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Consulting",
  alternates: { canonical: "/consulting" },
  description: "Product consulting for founders and teams working through decisions about AI, data, or fintech. Book a free introductory call.",
};

export default function ConsultingPage() {
  return (
    <div className="editorial-page">
      <h1>Product consulting</h1>
      <p className="reading-copy mt-5">
        I help founders and product teams decide what to build and what to test first. My background is in enterprise software, AI, data, and fintech, and I practiced law before moving into product.
      </p>
      <div className="mt-6">
        <a href={siteConfig.consulting.calendlyUrl} className="editorial-action">Book a free intro call</a>
      </div>

      <section className="editorial-section" aria-labelledby="questions-heading">
        <h2 id="questions-heading">Questions we can work through</h2>
        <ul className="reading-copy mt-4 list-disc space-y-2 ps-6">
          <li>Which customer problem should we tackle first?</li>
          <li>Which parts of this workflow could AI handle, and where do we still need someone to review the work?</li>
          <li>What would we measure in a pilot before we commit to a wider launch?</li>
        </ul>
      </section>

      <section className="editorial-section" aria-labelledby="call-heading">
        <h2 id="call-heading">What to bring</h2>
        <p className="reading-copy mt-3">
          Bring one decision you’re working through. We’ll talk about the options, what you already know, and what would help you make the call. There’s no need to prepare a deck.
        </p>
      </section>
    </div>
  );
}
