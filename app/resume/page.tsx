import type { Metadata } from "next";
import Link from "next/link";
import { EdxBioLink } from "@/components/edx-bio-link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Senior Product Manager Résumé",
  alternates: { canonical: "/resume" },
  description: "Abhyudai Chauhan’s product management experience across AI, B2B workflows, and fintech, with highlights from IBM and Blackbird Labs and a downloadable résumé.",
};

export default function ResumePage() {
  return (
    <div className="max-w-3xl py-12 sm:py-20">
      <p className="eyebrow">Résumé · New York, NY</p>
      <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-foreground sm:text-7xl">
        Abhyudai Chauhan
      </h1>
      <p className="mt-6 text-lg leading-8 text-muted">
        Senior product manager with experience in AI, B2B workflows, and fintech. I earned my MBA at NYU Stern and practiced law before moving into product.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={siteConfig.assets.resume}
          className="button-primary"
        >
          Download PDF
        </a>
        <Link href="/projects" className="button-secondary">See product case studies</Link>
      </div>
      <section aria-labelledby="resume-highlights" className="mt-12 border-t border-border pt-7 sm:mt-16">
        <h2 id="resume-highlights" className="text-2xl font-semibold tracking-tight sm:text-3xl">Selected work</h2>
        <div className="mt-5 space-y-6 text-base leading-7 text-muted sm:text-lg sm:leading-8">
          <div><h3 className="font-semibold text-foreground"><Link href="/projects/pipeline-ai-growth" className="reading-link">Pipeline AI · Activation and pricing</Link></h3><p className="mt-1">I improved the prospect-list to sequence handoff. Seven-day first-sequence launches rose from 24% to 36% in a workspace-level multivariate test.</p></div>
          <div>
            <h3 className="font-semibold text-foreground"><Link href="/projects/ibm-enterprise-learning" className="reading-link">IBM · Enterprise learning</Link></h3>
            <p className="mt-1">I owned the roadmap and delivery for an AI-enabled learning portfolio serving more than 40,000 users. I built the SQL-backed business case that secured CFO approval for Coursera and <EdxBioLink /> launches, supporting $2.5 million in multiyear contract value.</p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground"><Link href="/projects/blackbird-check-in" className="reading-link">Blackbird Labs · Check-in experience</Link></h3>
            <p className="mt-1">I used funnel data, user interviews, and support tickets to understand why people stopped during check-in. The team redesigned the flow and shipped an MVP in six weeks, reducing drop-off by 20% and related support tickets by 45%.</p>
          </div>
        </div>
      </section>
      <section aria-labelledby="resume-independent-work" className="mt-10 border-t border-border pt-7">
        <h2 id="resume-independent-work" className="text-2xl font-semibold tracking-tight sm:text-3xl">Independent work</h2>
        <p className="reading-copy mt-3">
          My <Link href="/projects#independent-builds" className="reading-link">independent builds</Link> include interactive case studies in document AI, customer feedback, financial modeling, and engineering workflows.
        </p>
      </section>
    </div>
  );
}
