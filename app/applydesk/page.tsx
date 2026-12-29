import { projectMetadata } from "@/lib/project-metadata";
import { ProjectIcon } from "@/components/project-icon";
import Link from "next/link";
import { ApplyDeskDemo } from "@/components/applydesk-demo";

export const metadata = projectMetadata(
  "/applydesk",
  "Apply Desk Demo",
  "A privacy-safe, interactive demonstration of Apply Desk, a human-controlled operating system for job-search decisions.",
);

export default function ApplyDeskPage() {
  return (
    <div>
      <section className="max-w-4xl py-7">
        <p className="eyebrow">Interactive case study</p>
        <div className="mt-5"><ProjectIcon slug="applydesk" /></div>
        <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-foreground sm:text-7xl">
          Apply Desk
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
          I built Apply Desk to compare job requirements with my experience. Compare a prewritten sample draft with the candidate record, then decide whether to approve the revision.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#demo" className="button-primary">Open the demo</a>
          <Link href="/projects/applydesk" className="button-secondary">Read the case study</Link>
        </div>
      </section>

      <section id="demo" className="scroll-mt-6 pb-10">
        <ApplyDeskDemo />
      </section>

      <section className="grid gap-10 border-t border-border py-16 sm:py-24 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div>
          <p className="eyebrow">The public/private boundary</p>
          <h2 className="section-title mt-3 font-semibold text-foreground">How I keep the demo separate</h2>
        </div>
        <div className="space-y-5 text-lg leading-8 text-muted">
          <p>
            The sample roles and drafts live in this page. You can change roles and review wording without connecting to my private application. Reloading clears your changes.
          </p>
          <p>
            It contains no candidate profile, contacts, application history, resume files, role
            URLs, tokens, or live backend connection. The private service remains bound to
            localhost, and every record shown above is invented for demonstration.
          </p>
          <p>
            I wrote more about <Link href="/blog/designing-ai-features-that-earn-trust" className="reading-link">where AI products should keep people in control</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
