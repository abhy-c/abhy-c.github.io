import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

export const cardSize = { width: 1600, height: 840 };

export function cardFile(path: string) {
  return path.slice(1).replaceAll("/", "-") + ".png";
}

export function projectMetadata(path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path);
  const image = {
    url: absoluteUrl(`/og/projects/${cardFile(path)}`),
    ...cardSize,
    type: "image/png",
    alt: `${title} by ${siteConfig.author.name}`,
  };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: "website", siteName: siteConfig.title,
      locale: "en_US", images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
