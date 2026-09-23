import Link from "next/link";
import type { BlogListItem } from "@/lib/content";
import { formatDate } from "@/lib/content";

type ArticleCardProps = {
  post: BlogListItem;
};

export function ArticleCard({ post }: ArticleCardProps) {
  return (
    <article className="case-card group h-full">
      <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
          <span>{formatDate(post.date)}</span>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span>{post.readingTime}</span>
        </div>
        <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.045em] text-foreground transition-colors group-hover:text-accent">
          {post.title}
        </h3>
        <p className="mt-4 flex-1 text-base leading-7 text-muted">{post.excerpt}</p>
        <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
          <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
            {post.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          <span className="text-accent transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
        </div>
      </Link>
    </article>
  );
}
