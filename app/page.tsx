import Link from "next/link";
import { getAllBlogPosts, getAllProjects } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

const operatingPrinciples = [
  {
    number: "01",
    title: "Frame the real decision",
    body: "Separate the product question from the noise around it: user need, business constraint, risk, and evidence.",
  },
  {
    number: "02",
    title: "Make assumptions testable",
    body: "Use research, SQL, and operating metrics early enough to change the plan—not merely justify it later.",
  },
  {
    number: "03",
    title: "Turn judgment into motion",
    body: "Translate the decision into a roadmap, clear ownership, and a next step the team can actually execute.",
  },
];

export default function Home() {
  const featuredPosts = getAllBlogPosts().slice(0, 3);
  const featuredProjects = getAllProjects().slice(0, 3);

  return (
    <div>
      <section className="max-w-4xl pb-20 pt-10 sm:pb-28 sm:pt-20">
        <p className="eyebrow">Product manager · NYU MBA (STEM) · Ex-attorney</p>
        <h1 className="mt-6 text-[3.25rem] font-semibold leading-[0.98] tracking-[-0.065em] text-foreground sm:text-7xl lg:text-[5.6rem]">
          Complex products need clear decisions.
        </h1>
        <div className="mt-8 max-w-3xl space-y-4 text-lg leading-8 text-muted sm:text-xl sm:leading-9">
          <p>
            Products in AI, fintech, and regulated systems rarely suffer from a lack of ideas. They
            suffer from unclear tradeoffs.
          </p>
          <p>
            I turn ambiguous problems into decision paths teams can explain, measure, and execute—
            combining product strategy, legal reasoning, and hands-on analytics.
          </p>
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/projects" className="button-primary">
            See my work
          </Link>
          <a href={siteConfig.assets.resume} className="button-secondary">
            Download resume
          </a>
        </div>
      </section>

      <section className="border-t border-border py-16 sm:py-20" aria-labelledby="selected-work">
        <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="selected-work" className="section-title mt-3 font-semibold text-foreground">
              Case studies in clearer product judgment.
            </h2>
          </div>
          <Link href="/projects" className="text-link shrink-0">
            See all projects <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <article key={project.slug} className="case-card group">
              <Link href={`/projects/${project.slug}`} className="flex h-full flex-col">
                <p className="eyebrow">{project.category}</p>
                <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.045em] text-foreground">
                  {project.title}
                </h3>
                <p className="mt-4 flex-1 text-base leading-7 text-muted">{project.outcome}</p>
                <div className="mt-8 flex items-center justify-between border-t border-border pt-4 text-sm font-semibold text-foreground">
                  <span>{project.status}</span>
                  <span
                    aria-hidden="true"
                    className="text-accent transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-10 border-t border-border py-16 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="eyebrow">Why this perspective</p>
          <h2 className="section-title mt-3 font-semibold text-foreground">
            Built from both sides of the decision.
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-8 text-muted">
          <p>
            Legal training taught me to isolate the real question, work within constraints, and
            make assumptions explicit. Product work taught me to prioritize, learn quickly, and
            move a team from debate to delivery.
          </p>
          <p>
            SQL and analytics keep both disciplines honest. Together, they create a practical way
            to lead high-context work without mistaking complexity for rigor.
          </p>
          <Link href="/about" className="text-link inline-flex">
            More about my background <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="border-t border-border py-16 sm:py-24" aria-labelledby="working-style">
        <div className="max-w-3xl">
          <p className="eyebrow">How I work</p>
          <h2 id="working-style" className="section-title mt-3 font-semibold text-foreground">
            Clarity before velocity.
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            Speed matters after the team agrees on what it is trying to learn, change, or decide.
          </p>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {operatingPrinciples.map((principle) => (
            <div key={principle.number} className="bg-surface p-6 sm:p-8">
              <p className="text-sm font-semibold text-accent">{principle.number}</p>
              <h3 className="mt-8 text-xl font-semibold tracking-[-0.035em] text-foreground">
                {principle.title}
              </h3>
              <p className="mt-3 text-base leading-7 text-muted">{principle.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border py-16 sm:py-24" aria-labelledby="selected-writing">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="eyebrow">Selected writing</p>
            <h2 id="selected-writing" className="section-title mt-3 font-semibold text-foreground">
              Notes on product, evidence, and trust.
            </h2>
            <Link href="/blog" className="text-link mt-6 inline-flex">
              Browse all writing <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {featuredPosts.map((post) => (
              <article key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:items-center"
                >
                  <div>
                    <h3 className="text-xl font-semibold tracking-[-0.035em] text-foreground transition-colors group-hover:text-accent">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{post.excerpt}</p>
                  </div>
                  <span className="text-accent transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16 sm:py-24">
        <div className="rounded-3xl bg-foreground px-6 py-10 text-white sm:px-10 sm:py-14 lg:flex lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-3xl">
            <p className="eyebrow eyebrow-on-dark">Start a conversation</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-5xl">
              Bring the messy product question.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
              I’m interested in the point where product strategy, AI, data, and regulated systems
              meet—and where better framing can unlock the next move.
            </p>
          </div>
          <Link href="/consulting" className="mt-8 inline-flex shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground lg:mt-0">
            Get in touch
          </Link>
        </div>
      </section>
    </div>
  );
}
