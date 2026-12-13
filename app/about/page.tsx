import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EdxBioLink } from "@/components/edx-bio-link";
import { ProjectCard } from "@/components/project-card";
import { getAllProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description: "Abhyudai Chauhan’s path from law to product management, his enterprise learning work at IBM, and his independent projects in AI, finance, and engineering workflows.",
};

export default function AboutPage() {
  const independentBuilds = getAllProjects().filter((project) => project.showcase);

  return (
    <div className="editorial-page">
      <h1>About me</h1>
      <div className="mt-5 grid items-start gap-5 sm:grid-cols-[minmax(0,1fr)_9.5rem] sm:gap-8">
        <Image
          src={siteConfig.assets.headshot}
          alt="Portrait of Abhyudai Chauhan"
          width={797}
          height={1200}
          className="h-auto w-28 rounded-md sm:col-start-2 sm:row-start-1 sm:w-full"
        />
        <div className="sm:col-start-1 sm:row-start-1">
          <p className="reading-copy">
            I’m a senior product manager based in New York. I started in law, moved into business development, and then took on product work at IBM. I earned my MBA at NYU Stern.
          </p>
          <p className="reading-copy mt-4">
            I’m most useful when a team has a real decision to make and the evidence doesn’t all point in the same direction.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/resume" className="button-secondary">View my résumé</Link>
            <Link href="#about-building" className="button-secondary">See what I build</Link>
          </div>
        </div>
      </div>

      <section className="editorial-section" aria-labelledby="about-background">
        <h2 id="about-background">From law to product</h2>
        <p className="reading-copy mt-4">
          As a lawyer, I helped teams understand what a contract allowed, where the risks were, and what options they had. In business development, I learned what it takes to get a customer or partner to say yes. In product, I had to bring those perspectives together and help the team decide what to ship.
        </p>
        <p className="reading-copy mt-4">
          At IBM, I owned the roadmap and delivery for an AI-enabled learning portfolio serving more than 40,000 users. I built the business case in SQL for launches with Coursera and <EdxBioLink /> that supported $2.5 million in multiyear contract value. A signed deal was one part of the work. We also had to think about how employees would find training relevant to their jobs and why they’d come back.
        </p>
        <p className="reading-copy mt-4">
          <Link href="/projects/ibm-enterprise-learning" className="reading-link">Read the IBM case study</Link>
        </p>
      </section>

      <section className="editorial-section" aria-labelledby="about-working-style">
        <h2 id="about-working-style">How I work</h2>
        <p className="reading-copy mt-4">
          At Blackbird Labs, funnel data showed where people stopped checking in. Interviews and support tickets helped us understand why. We used those signals to redesign the flow and shipped an initial version in six weeks. Drop-off fell 20% and related support tickets fell 45%.
        </p>
        <p className="reading-copy mt-3"><Link href="/projects/blackbird-check-in" className="reading-link">Read the Blackbird case study</Link></p>
        <p className="reading-copy mt-4">
          I still like to start by getting clear on the decision: what are we choosing, what are we giving up, and what would change our minds? I <Link href="/blog/when-sql-becomes-a-product-skill" className="reading-link">use SQL to see how widespread a problem is</Link> and customer research to understand what people are trying to do. Before we ship, I want the team to agree on what we’ll look for afterward.
        </p>
      </section>

      <section className="editorial-section" aria-labelledby="about-building">
        <h2 id="about-building" className="scroll-mt-6">AI Doodles, Real Problems</h2>
        <p className="reading-copy mt-4">
          I built Apply Desk to find jobs, prepare applications, and keep track of what I’ve sent. AI helps with drafts, but nothing goes out without my review. <Link href="/applydesk" className="reading-link">Try the Apply Desk demo</Link>. I also built an <Link href="/adobe-ai" className="reading-link">independent Firefly prototype</Link> to explore how creators might budget credits for drafts and a final video.
        </p>
        <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
          {independentBuilds.map((project) => (
            <li key={project.slug} className="min-w-0 border-t border-border">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section className="editorial-section" aria-labelledby="about-outside-work">
        <h2 id="about-outside-work">Outside work</h2>
        <p className="reading-copy mt-4">
          I love playing golf, and I’m a bit of a Middle-earth historian. For me, the history behind <em>The Lord of the Rings</em> is half the fun.
        </p>
      </section>
    </div>
  );
}
