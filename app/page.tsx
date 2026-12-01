import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/article-card";
import { ProjectCard } from "@/components/project-card";
import { Section } from "@/components/section";
import { getAllBlogPosts, getAllProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

const credibility = ["NYU MBA (STEM)", "Ex-attorney", "B2B & fintech", "AI / SQL"];

const homeTitle = "Abhyudai Chauhan | Senior Product Manager, AI & Data";
const homeDescription = "New York product manager and NYU Stern MBA. Explore my work in AI, B2B SaaS, fintech, and product analytics, including an interactive Adobe Firefly case study.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: { title: homeTitle, description: homeDescription, url: siteConfig.siteUrl, siteName: siteConfig.title, type: "website", images: ["/og/default.svg"] },
  twitter: { card: "summary_large_image", title: homeTitle, description: homeDescription, images: ["/og/default.svg"] },
};

export default function Home() {
  const featuredPosts = getAllBlogPosts().slice(0, 3);
  const featuredProjects = getAllProjects().slice(0, 3);
  const workingProject = getAllProjects().find((project) => project.slug === "applydesk");

  return (
    <div className="space-y-8">
      <section className="shell-card overflow-hidden rounded-[2.5rem] px-6 py-8 sm:px-8 sm:py-12 lg:px-12" aria-labelledby="home-heading">
        <div className="relative grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <p className="eyebrow">Abhyudai Chauhan · New York</p>
            <h1 id="home-heading" className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.06em] text-black sm:text-6xl lg:text-7xl">
              Senior product manager for AI and data.
            </h1>
            <p className="kicker-serif mt-5 max-w-3xl text-xl leading-7 text-slate-900 sm:text-2xl sm:leading-9">
              NYU Stern MBA and former attorney.
            </p>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-900 sm:mt-6 sm:text-lg sm:leading-8">
              I’ve led product work in enterprise learning, B2B workflows, and fintech. I use customer research and SQL to decide what to build and how to tell if it worked.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="button-primary"
              >
                See my work
              </Link>
              <Link href="/resume" className="button-secondary">View résumé</Link>
            </div>
            <Link href="/adobe-ai" className="text-link mt-5 inline-flex">Try the Adobe Firefly case study</Link>
          </div>
          <div className="grid gap-4 rounded-[2rem] border border-border/80 bg-[linear-gradient(180deg,rgba(15,139,141,0.08),rgba(15,23,42,0.02))] p-6">
            <div className="stat-label rounded-[1.5rem] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                Product focus
              </p>
              <p className="mt-3 text-xl font-semibold tracking-[-0.04em] text-black">
                AI, fintech, and regulated workflows.
              </p>
            </div>
            {workingProject && (
              <div className="stat-label rounded-[1.5rem] p-5">
                <p className="eyebrow">Built and working</p>
                <h2 className="mt-3 text-xl font-semibold tracking-[-0.03em]">{workingProject.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-900">
                  A private job-search system. AI helps prepare the work; a person reviews each application.
                </p>
                <Link href={`/projects/${workingProject.slug}`} className="text-link mt-4 inline-flex">
                  Read the case study <span aria-hidden="true">→</span>
                </Link>
                {workingProject.liveUrl && (
                  <Link href={workingProject.liveUrl} className="text-link mt-3 flex w-fit">
                    Explore the demo <span aria-hidden="true">→</span>
                  </Link>
                )}
                <p className="mt-3 text-xs leading-5 text-muted">Public demo with synthetic data.</p>
              </div>
            )}
            <div className="stat-label rounded-[1.5rem] p-5">
              <div className="flex items-center gap-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[1.25rem] border border-border">
                  <Image
                    src={siteConfig.assets.headshot}
                    alt="Professional headshot of Abhyudai Chauhan"
                    width={160}
                    height={160}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[color:var(--accent-secondary)]">
                    Abhyudai Chauhan
                  </p>
                  <p className="mt-2 text-base font-semibold tracking-[-0.03em] text-black">
                    NYU MBA (STEM), ex-attorney, product manager
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative mt-10 flex flex-wrap gap-3">
          {credibility.map((item) => (
            <span
              key={item}
              className="rounded-full border px-4 py-2 text-sm font-medium text-black"
              style={{
                borderColor: "#9a8454",
                backgroundColor: "#d6efef",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="shell-card rounded-[2rem] p-6">
          <p className="eyebrow">Focus areas</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {siteConfig.focusAreas.map((item) => (
              <span
                key={item}
                className="rounded-full border px-4 py-2 text-sm font-semibold text-black"
                style={{
                  borderColor: "#9a8454",
                  backgroundColor: "#d6efef",
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="shell-card rounded-[2rem] p-6">
          <p className="eyebrow-secondary">Featured insight</p>
          <blockquote className="mt-4 kicker-serif text-2xl leading-9 text-foreground">
            “{siteConfig.featuredInsight.quote}”
          </blockquote>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.16em] text-muted">
            {siteConfig.featuredInsight.attribution}
          </p>
        </div>
      </section>

      <Section
        eyebrow="Approach"
        title="From a difficult question to a decision a team can act on."
        description="Frame the problem, test the assumptions, and give the team a practical next step."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Frame the real decision",
              body: "Start with the user need, business constraint, and risk. Agree on the question before committing to a solution.",
            },
            {
              title: "Make assumptions testable",
              body: "Use research, SQL, and operating metrics early enough to change the plan and test the assumptions behind it.",
            },
            {
              title: "Turn judgment into motion",
              body: "Translate the decision into a roadmap, clear ownership, and a next step the team can execute.",
            },
          ].map((item) => (
            <div key={item.title} className="shell-card rounded-[1.75rem] p-6">
              <h3 className="text-xl font-semibold tracking-[-0.04em] text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Selected writing"
        title="Writing that translates strategy into decisions teams can use."
        description="Essays on AI trust, legal reasoning, and using SQL to connect product questions with evidence."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {featuredPosts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/blog"
            className="text-sm font-semibold uppercase tracking-[0.16em] text-foreground underline"
          >
            Browse all writing
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Project gallery"
        title="Working products and product concepts, with the reasoning behind them."
        description="Explore the problem, the tradeoffs, and the approach. Each project is labeled as a working product or a concept case study."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <Link href="/projects" className="button-primary mt-6">See my work</Link>
      </Section>

      <Section
        eyebrow="Consulting"
        title="Bring the product question you’re working through."
        description="A focused conversation about product direction, AI opportunities, analytics, or regulated workflows."
      >
        <div className="shell-card grid gap-6 rounded-[2rem] p-6 lg:grid-cols-[1fr_0.75fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              Free consult
            </p>
            <h3 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-foreground">
              A focused intro call for product, AI, data, and fintech questions.
            </h3>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-muted">
              Use the call to talk through product direction, prioritization, stakeholder alignment,
              regulated product questions, or where analytics should shape the next decision.
            </p>
          </div>
          <div className="rounded-[1.75rem] border border-border bg-white/80 p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-accent">
              First conversation
            </p>
            <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-foreground">
              {siteConfig.consulting.activeOffer.name}
            </p>
            <p className="mt-2 text-sm text-muted">{siteConfig.consulting.activeOffer.duration}</p>
            <p className="mt-4 text-base leading-7 text-muted">
              {siteConfig.consulting.activeOffer.description}
            </p>
            <Link href="/consulting" className="button-primary mt-6">
              Explore consulting
            </Link>
            {!siteConfig.consulting.calendlyUrl && (
              <p className="mt-3 text-sm text-muted">Booking opens soon.</p>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}
