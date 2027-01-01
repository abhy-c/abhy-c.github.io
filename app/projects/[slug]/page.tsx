import type { Metadata } from "next";
import { readFile } from "node:fs/promises";
import { FireflyPricing } from "@/components/firefly-pricing";
import { AdobeMonetizationDemo } from "@/components/adobe-monetization-demo";
import { ExperimentBrief } from "@/components/pm-experiment-brief";
import Link from "next/link";
import { ProjectDemo } from "@/components/project-demo";
import { ProjectPreview } from "@/components/project-preview";
import { ProjectIcon } from "@/components/project-icon";
import { notFound } from "next/navigation";
import { getAllProjects, getProject, formatDate } from "@/lib/content";
import { projectMetadata } from "@/lib/project-metadata";
import { getProjectDemo } from "@/lib/project-demo";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getAllProjects().find((entry) => entry.slug === slug);

  if (!project) {
    return {};
  }

  return projectMetadata(`/projects/${slug}`, project.title, project.summary);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const exists = getAllProjects().some((project) => project.slug === slug);

  if (!exists) {
    notFound();
  }

  const project = await getProject(slug);
  const demo = getProjectDemo(slug);

  if (slug === "adobe-monetization" || slug === "pm-experiment-brief") {
    const pricing = slug === "adobe-monetization";
    return (
      <article className={`mx-auto py-4 sm:py-7 ${pricing ? "max-w-5xl" : "max-w-3xl"}`}>
        <Link href="/projects#independent-builds" className="reading-link text-sm">Back to projects</Link>
        <header className="mt-6 max-w-3xl">
          <div className="flex items-center gap-3">
            <ProjectIcon slug={slug} />
            <p className="eyebrow">{pricing ? "Independent pricing case study" : "Product management skill"}</p>
          </div>
          <h1 className="mt-4 text-4xl leading-[1.1] font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
          <p className="mt-4 text-lg leading-8 text-muted">{project.summary}</p>
        </header>
        {pricing ? (
          <>
            <p className="mt-3 max-w-3xl text-lg leading-8 text-muted">I’d test a one-time pack first. In my model, the upgrade earns more at the expected demand, but the pack costs less to launch and holds up better if fewer people buy.</p>
            <FireflyPricing />
          </>
        ) : (
          <ExperimentBrief instructions={await readFile("public/downloads/pm-experiment-brief.md", "utf8")} />
        )}
        <div className="article max-w-3xl">{project.content}</div>
        {pricing && (
          <details className="mt-8 border-t border-border pt-5">
            <summary className="cursor-pointer text-lg font-semibold text-accent-strong">Explore the annual upgrade’s break-even point</summary>
            <p className="my-4 max-w-3xl leading-7 text-muted">This separate calculator starts from the base case. Change the price, conversion rate or cost of serving each account to see when the upgrade covers its annual costs.</p>
            <AdobeMonetizationDemo />
          </details>
        )}
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-5xl">
      <Link
        href={project.showcase || slug === "applydesk" ? "/projects#independent-builds" : "/projects"}
        className="reading-link mb-4 inline-block text-sm"
      >
        Back to projects
      </Link>
      <div className="shell-card rounded-[2.5rem] px-6 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
          <span>{project.category}</span>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span>{project.status}</span>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span>{formatDate(project.date)}</span>
        </div>
        <div className="mt-5 flex items-start gap-4">
          <ProjectIcon slug={slug} />
          <h1 className="min-w-0 text-5xl font-semibold tracking-[-0.06em] text-foreground sm:text-6xl">
            {project.title}
          </h1>
        </div>
        <p className="mt-6 max-w-3xl text-xl leading-9 text-muted">{project.summary}</p>
        {project.stack.length > 0 && (
          <p className="mt-4 text-sm leading-6 text-muted">Tools and methods: {project.stack.join(", ")}</p>
        )}
        {demo && <a href="#demo" className="button-primary mt-5">Explore the example</a>}
        {slug === "applydesk" && <Link className="button-primary mt-5" href="/applydesk#demo">Try the draft review</Link>}
      </div>

      {demo && demo !== "autopocock" && demo !== "invoice-reconciliation" && <ProjectPreview slug={demo} />}
      {demo && <ProjectDemo slug={demo} />}
      {(demo === "autopocock" || demo === "invoice-reconciliation") && <ProjectPreview slug={demo} />}

      <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="space-y-4">
          {[
            { label: "Role", value: project.role },
            { label: "Problem", value: project.problem },
            { label: "Approach", value: project.approach },
            { label: "Outcome", value: project.outcome },
          ].map((item) => (
            <div key={item.label} className="shell-card rounded-[1.5rem] p-5">
              <p className="eyebrow">{item.label}</p>
              <p className="mt-3 text-base leading-7 text-foreground">{item.value}</p>
            </div>
          ))}
          <div className="flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                className="rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background"
              >
                {project.liveUrl.startsWith("/") ? "Open interactive demo" : "Live link"}
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                className="button-secondary"
              >
                Repository
              </a>
            ) : null}
            <Link
              href="/consulting"
              className="button-secondary"
            >
              Discuss the work
            </Link>
          </div>
        </aside>
        <div className="article shell-card rounded-[2rem] p-6 sm:p-8">{project.content}</div>
      </div>
    </article>
  );
}
