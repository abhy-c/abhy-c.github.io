import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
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
  const applyDesk = getAllProjects().find((project) => project.slug === "applydesk");

  return (
    <div className="editorial-page">
      <section aria-labelledby="home-heading">
        <div className="flex items-start justify-between gap-6">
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
            className="hidden h-26 w-26 shrink-0 rounded-lg object-cover object-top sm:block"
          />
        </div>
        <p className="reading-copy mt-5">
          I’ve led product work in enterprise learning, B2B workflows, and fintech. I use customer research and SQL to decide what to build and measure whether it helped. I’m based in New York, earned my MBA at NYU Stern, and practiced law before moving into product.
        </p>
        <Link href="/resume" className="reading-link mt-4 inline-block">View my résumé</Link>
      </section>

      <section className="editorial-section" aria-labelledby="work-heading">
        <h2 id="work-heading">Selected work</h2>
        <ul className="editorial-list">
          <li>
            <article className="editorial-entry">
              <h3><Link href="/adobe-ai" className="reading-link">Adobe Firefly: running short on video credits</Link></h3>
              <p className="reading-copy">An independent prototype and experiment plan for helping creators finish a clip when they run short of credits.</p>
            </article>
          </li>
          {applyDesk && <li><ProjectCard project={applyDesk} /></li>}
        </ul>
        <Link href="/projects" className="reading-link mt-5 inline-block">All projects</Link>
      </section>

      <section className="editorial-section" aria-labelledby="writing-heading">
        <h2 id="writing-heading">Writing</h2>
        <ul className="editorial-list">
          {getAllBlogPosts().slice(0, 3).map((post) => <li key={post.slug}><ArticleCard post={post} /></li>)}
        </ul>
      </section>

      <section className="editorial-section" aria-labelledby="consulting-heading">
        <h2 id="consulting-heading">Consulting</h2>
        <p className="reading-copy mt-3">I help founders and product teams work through questions about what to build, where AI fits, and how to measure whether a change helped.</p>
        <Link href="/consulting" className="reading-link mt-4 inline-block">What I can help with and how to book</Link>
      </section>
    </div>
  );
}
