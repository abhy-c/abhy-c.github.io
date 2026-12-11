import type { Metadata } from "next";
import Link from "next/link";
import { ProjectIcon } from "@/components/project-icon";
import { ProjectCard } from "@/components/project-card";
import { getAllProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
  description: "Independent product case studies and working demos by Abhyudai Chauhan.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();
  const independentBuilds = projects.filter((project) => project.showcase || project.slug === "applydesk");
  const professionalSlugs = ["pipeline-ai-growth", "ibm-enterprise-learning", "blackbird-check-in"];
  const professional = professionalSlugs.flatMap((slug) => projects.filter((project) => project.slug === slug));
  const concepts = projects.filter((project) => !project.showcase && project.slug !== "applydesk" && !professionalSlugs.includes(project.slug));

  return (
    <div className="editorial-page">
      <h1>Projects</h1>
      <p className="reading-copy mt-4">Products I’ve built and case studies that show how I approach product decisions.</p>

      <section className="editorial-section" aria-labelledby="professional-work">
        <h2 id="professional-work">Professional product work</h2>
        <p className="reading-copy mt-3">Shipped work across activation, enterprise learning, and customer experience.</p>
        <ul className="editorial-list mt-2">
          {professional.map((project) => <li key={project.slug}><ProjectCard project={project} /></li>)}
        </ul>
      </section>

      <section className="editorial-section" aria-labelledby="independent-builds">
        <h2 id="independent-builds">Independent builds</h2>
        <ul className="editorial-list mt-2">
          <li>
            <article className="editorial-entry project-entry">
              <ProjectIcon slug="adobe-ai" />
              <div className="min-w-0 space-y-1.5">
              <h3><Link href="/adobe-ai" className="reading-link">Helping Firefly creators plan around credit limits</Link></h3>
              <p className="text-sm text-muted">Interactive case study</p>
              <p className="reading-copy">A prototype and research plan for helping creators budget video drafts and a final attempt before spending credits.</p>
              </div>
            </article>
          </li>
          {independentBuilds.map((project) => <li key={project.slug}><ProjectCard project={project} /></li>)}
        </ul>
      </section>

      <section className="editorial-section" aria-labelledby="case-studies-and-concepts">
        <h2 id="case-studies-and-concepts">Product concepts</h2>
        <ul className="editorial-list mt-2">
          {concepts.map((project) => <li key={project.slug}><ProjectCard project={project} /></li>)}
        </ul>
      </section>
    </div>
  );
}
