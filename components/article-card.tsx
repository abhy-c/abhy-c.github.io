import Link from "next/link";
import { formatDate, type BlogListItem } from "@/lib/content";

export function ArticleCard({ post, headingLevel = "h3" }: { post: BlogListItem; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;

  return (
    <article className="editorial-entry">
      <Heading><Link href={`/blog/${post.slug}`} className="reading-link">{post.title}</Link></Heading>
      <p className="text-sm text-muted">{formatDate(post.date)} · {post.readingTime}</p>
      <p className="reading-copy">{post.excerpt}</p>
    </article>
  );
}
