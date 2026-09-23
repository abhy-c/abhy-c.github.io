import Link from "next/link";
import type { ProjectListItem } from "@/lib/content";

type ProjectCardProps = {
  project: ProjectListItem;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="case-card group h-full">
      <Link href={`/projects/${project.slug}`} className="flex h-full flex-col">
        <p className="eyebrow">{project.category}</p>
        <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.045em] text-foreground">
          {project.title}
        </h3>
        <p className="mt-4 flex-1 text-base leading-7 text-muted">{project.summary}</p>
        <p className="mt-6 border-t border-border pt-5 text-sm leading-6 text-foreground">
          {project.outcome}
        </p>
        <div className="mt-5 flex items-center justify-between text-sm font-semibold text-foreground">
          <span>{project.status}</span>
          <span className="text-accent transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
        </div>
      </Link>
    </article>
  );
}
