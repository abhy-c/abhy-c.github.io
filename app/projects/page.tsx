import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { getAllProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
  description:
    "A curated gallery of selected independent projects and concept builds focused on product strategy, analytics, and fintech workflows.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <div>
      <section className="max-w-4xl border-b border-border pb-16 pt-12 sm:pb-20 sm:pt-20">
        <p className="eyebrow">Projects</p>
        <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-foreground sm:text-7xl">
          Product thinking, made tangible.
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
          Independent case studies exploring how clearer framing, better evidence, and thoughtful
          system design can improve product decisions.
        </p>
      </section>

      <Section
        eyebrow="Selected case studies"
        title="From ambiguity to an executable product shape."
        description="Each project starts with a messy operating problem and works toward a clearer decision, workflow, or team ritual."
      >
        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
          <article className="rounded-2xl border border-border bg-surface p-6">
            <p className="eyebrow">Interactive case study</p>
            <h3 className="mt-3 text-xl font-semibold text-foreground">Adobe Firefly credit recovery</h3>
            <p className="mt-3 text-sm leading-6 text-muted">A prototype and pilot plan for helping creators finish a clip when they run short of credits.</p>
            <Link href="/adobe-ai" className="text-link mt-5 inline-flex">Try the Firefly prototype <span aria-hidden="true"> →</span></Link>
          </article>
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>
    </div>
  );
}
