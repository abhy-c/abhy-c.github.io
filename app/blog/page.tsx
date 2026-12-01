import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { getAllBlogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  alternates: { canonical: "/blog" },
  description: "Essays by Abhyudai Chauhan on AI, data, and product management.",
};

export default function BlogPage() {
  return (
    <div className="editorial-page">
      <h1>Writing</h1>
      <p className="reading-copy mt-4">Notes on AI, what product teams can learn from data, and what I brought with me from law.</p>
      <ul className="editorial-list mt-6">
        {getAllBlogPosts().map((post) => <li key={post.slug}><ArticleCard post={post} headingLevel="h2" /></li>)}
      </ul>
    </div>
  );
}
