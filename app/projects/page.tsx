import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { getAllProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  alternates: { canonical: "/projects" },
  description: "Independent product case studies and working demos by Abhyudai Chauhan.",
};

export default function ProjectsPage() {
  return (
    <div className="editorial-page">
      <h1>Projects</h1>
      <p className="reading-copy mt-4">Products I’ve built and case studies that show how I’d approach a decision.</p>
      <ul className="editorial-list mt-6">
        <li>
          <article className="editorial-entry">
            <h2><Link href="/adobe-ai" className="reading-link">Adobe Firefly: video attempt planner</Link></h2>
            <p className="text-sm text-muted">Interactive case study</p>
            <p className="reading-copy">A prototype and research plan for helping creators budget video drafts and a final attempt before spending credits.</p>
          </article>
        </li>
        {getAllProjects().map((project) => <li key={project.slug}><ProjectCard project={project} headingLevel="h2" /></li>)}
      </ul>
    </div>
  );
}
