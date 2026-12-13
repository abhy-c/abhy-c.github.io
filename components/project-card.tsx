import Link from "next/link";
import { ProjectIcon } from "@/components/project-icon";
import { TextWithEdxBioLink } from "@/components/edx-bio-link";
import type { ProjectListItem } from "@/lib/content";

export function ProjectCard({ project, headingLevel = "h3" }: { project: ProjectListItem; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;

  return (
    <article className="editorial-entry project-entry">
      <ProjectIcon slug={project.slug} />
      <div className="min-w-0 space-y-1.5">
      <Heading><Link href={`/projects/${project.slug}`} className="reading-link">{project.slug === "applydesk" ? "Apply Desk case study" : project.title}</Link></Heading>
      <p className="text-sm text-muted">{project.status}</p>
      <p className="reading-copy"><TextWithEdxBioLink text={project.summary} /></p>
      </div>
    </article>
  );
}
