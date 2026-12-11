import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { ProjectIcon } from "@/components/project-icon";
import { EdxBioLink } from "@/components/edx-bio-link";
import { ArticleCard } from "@/components/article-card";
import { ProjectCard } from "@/components/project-card";
import { getAllBlogPosts, getAllProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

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
  const projects = getAllProjects();
  const ibmLearning = projects.find((project) => project.slug === "ibm-enterprise-learning");
  const applyDesk = projects.find((project) => project.slug === "applydesk");
  const pipeline = projects.find((project) => project.slug === "pipeline-ai-growth");
  const blackbird = projects.find((project) => project.slug === "blackbird-check-in");
  const independentBuilds = projects.filter((project) => project.showcase);

  return (
    <div className="editorial-page">
      <section aria-labelledby="home-heading">
        <div className="flex items-start justify-between gap-3 sm:gap-6">
          <div>
            <h1 id="home-heading">Abhyudai Chauhan</h1>
            <p className="mt-3 text-xl font-medium leading-snug">Senior product manager, AI and data</p>
          </div>
          <Image
            src={siteConfig.assets.headshot}
            alt=""
            width={104}
            height={104}
            priority
            className="h-18 w-18 shrink-0 rounded-lg object-cover object-top sm:h-26 sm:w-26"
          />
        </div>
        <p className="reading-copy mt-5">
          At IBM, I owned the roadmap and delivery for an AI-enabled learning portfolio serving more than 40,000 users. I built the SQL-backed business case for the Coursera and <EdxBioLink /> launches, which supported $2.5 million in multiyear contract value.
        </p>
        <p className="reading-copy mt-3">
          I’m based in New York, earned my MBA at NYU Stern, and <Link href="/about#about-background" className="reading-link">practiced law before moving into product</Link>.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          {ibmLearning && (
            <Link href={`/projects/${ibmLearning.slug}`} className="button-primary">Read the IBM case study</Link>
          )}
          <Link href="/resume" className="button-secondary">View my résumé</Link>
        </div>
      </section>

      <section className="editorial-section" aria-labelledby="work-heading">
        <h2 id="work-heading">Selected work</h2>
        <ul className="editorial-list">
          {pipeline && <li><ProjectCard project={pipeline} /></li>}
          {ibmLearning && <li><ProjectCard project={ibmLearning} /></li>}
          {blackbird && <li><ProjectCard project={blackbird} /></li>}
          <li>
            <article className="editorial-entry project-entry">
              <ProjectIcon slug="adobe-ai" />
              <div className="min-w-0 space-y-1.5">
              <h3><Link href="/adobe-ai" className="reading-link">Helping Firefly creators plan around credit limits</Link></h3>
              <p className="reading-copy">An independent prototype for budgeting video drafts and a final attempt before spending credits.</p>
              </div>
            </article>
          </li>
          {applyDesk && <li><ProjectCard project={applyDesk} /></li>}
        </ul>
        <Link href="/projects" className="button-secondary mt-5">All projects</Link>
      </section>

      {independentBuilds.length > 0 && (
        <section className="editorial-section" aria-labelledby="independent-builds-heading">
          <h2 id="independent-builds-heading">Independent builds</h2>
          <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
            {independentBuilds.map((project) => (
              <li key={project.slug} className="min-w-0 border-t border-border">
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="editorial-section" aria-labelledby="writing-heading">
        <h2 id="writing-heading">Writing</h2>
        <ul className="editorial-list">
          {getAllBlogPosts().slice(0, 3).map((post) => <li key={post.slug}><ArticleCard post={post} /></li>)}
        </ul>
      </section>

      <section className="editorial-section" aria-labelledby="consulting-heading">
        <h2 id="consulting-heading">Consulting</h2>
        <p className="reading-copy mt-3">I help founders and product teams work through questions about what to build, where AI fits, and how to measure whether a change helped.</p>
        <Link href="/consulting" className="button-secondary mt-4">What I can help with and how to book</Link>
      </section>
    </div>
  );
}
