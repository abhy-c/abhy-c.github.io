import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { Section } from "@/components/section";
import { getAllBlogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  alternates: { canonical: "/blog" },
  description:
    "Essays and notes on product strategy, AI, data-informed execution, regulated systems, and fintech decision making.",
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <div>
      <section className="max-w-4xl border-b border-border pb-16 pt-12 sm:pb-20 sm:pt-20">
        <p className="eyebrow">Writing</p>
        <h1 className="mt-5 text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-foreground sm:text-7xl">
          Thinking in public about better product decisions.
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">
          Essays on product strategy, AI, analytics, regulated systems, and the operating
          discipline that turns evidence into action.
        </p>
      </section>

      <Section
        eyebrow="Archive"
        title="Recent posts"
        description="Practical notes on how teams frame problems, earn trust, and make decisions under constraint."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      </Section>
    </div>
  );
}
