import Link from "next/link";
import { TextWithEdxBioLink } from "@/components/edx-bio-link";
import type { ProjectListItem } from "@/lib/content";
import { getProjectDemo } from "@/lib/project-demo";

export function ProjectCard({ project, headingLevel = "h3" }: { project: ProjectListItem; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;

  return (
    <article className="editorial-entry">
      <Heading><Link href={`/projects/${project.slug}`} className="reading-link">{project.title}</Link></Heading>
      <p className="text-sm text-muted">{project.status}</p>
      <p className="reading-copy"><TextWithEdxBioLink text={project.summary} /></p>
      {getProjectDemo(project.slug) && (
        <Link
          href={`/projects/${project.slug}#demo`}
          aria-label={`Try the ${project.title} demo`}
          className="reading-link w-fit text-sm text-accent-strong"
        >
          Try the demo
        </Link>
      )}
    </article>
  );
}
