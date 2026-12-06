import type { Metadata } from "next";
import { ArticleCard } from "@/components/article-card";
import { linkedInPosts } from "@/content/linkedin-posts";
import { getAllBlogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  alternates: { canonical: "/blog" },
  description: "Essays and short-form writing by Abhyudai Chauhan on AI, data, and product management.",
};

const postDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export default function BlogPage() {
  return (
    <div className="editorial-page">
      <h1>Writing</h1>
      <p className="reading-copy mt-4">Notes on AI, what product teams can learn from data, and what I brought with me from law.</p>
      <ul className="editorial-list mt-6">
        {getAllBlogPosts().map((post) => <li key={post.slug}><ArticleCard post={post} headingLevel="h2" /></li>)}
      </ul>
      <section id="short-form-writing" className="editorial-section" aria-labelledby="short-form-heading">
        <h2 id="short-form-heading">Short-form writing</h2>
        <p className="reading-copy mt-4">Recent posts and reflections. Each link opens the original LinkedIn post.</p>
        <ul className="editorial-list mt-4">
          {linkedInPosts.map(([date, title, id]) => (
            <li key={id} className="editorial-entry">
              <h3>
                <a className="reading-link" href={`https://www.linkedin.com/feed/update/urn:li:activity:${id}/`}>{title}</a>
              </h3>
              <time className="text-sm text-muted" dateTime={date}>{postDate.format(new Date(date))}</time>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
