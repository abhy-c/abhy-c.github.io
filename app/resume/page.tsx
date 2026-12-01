import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Resume",
  alternates: { canonical: "/resume" },
  description: "Resume download and profile summary for Abhyudai Chauhan.",
};

export default function ResumePage() {
  return (
    <div className="max-w-3xl py-12 sm:py-20">
      <p className="eyebrow">Resume</p>
      <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-foreground sm:text-7xl">
        The short version of the work behind the work.
      </h1>
      <p className="mt-6 text-lg leading-8 text-muted">
        Download my current resume for the concise version of my background across product,
        regulated systems, legal work, and data-informed execution.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={siteConfig.assets.resume}
          className="button-primary"
        >
          Download PDF
        </a>
        <a
          href={siteConfig.assets.resume}
          target="_blank"
          rel="noreferrer"
          className="button-secondary"
        >
          Open in new tab
        </a>
      </div>
    </div>
  );
}
