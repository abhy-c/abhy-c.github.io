import Link from "next/link";
import { TextWithEdxBioLink } from "@/components/edx-bio-link";
import type { ProjectListItem } from "@/lib/content";

export function ProjectCard({ project, headingLevel = "h3" }: { project: ProjectListItem; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;

  return (
    <article className="editorial-entry">
      <Heading><Link href={`/projects/${project.slug}`} className="reading-link">{project.title}</Link></Heading>
      <p className="text-sm text-muted">{project.status}</p>
      <p className="reading-copy"><TextWithEdxBioLink text={project.summary} /></p>
    </article>
  );
}
