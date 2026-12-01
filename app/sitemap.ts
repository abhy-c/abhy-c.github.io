import type { MetadataRoute } from "next";
import { getAllBlogPosts, getAllProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/about", "/adobe-ai", "/applydesk", "/blog", "/consulting", "/projects", "/resume"].map(
    (route) => ({
      url: absoluteUrl(route),
    }),
  );

  const posts = getAllBlogPosts().filter((post) => !post.canonicalUrl || new URL(post.canonicalUrl, absoluteUrl()).href === absoluteUrl(`/blog/${post.slug}`)).map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
  }));

  const projects = getAllProjects().map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    lastModified: new Date(project.date),
  }));

  return [...staticRoutes, ...posts, ...projects];
}
