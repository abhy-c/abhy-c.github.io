import type { Metadata } from "next";
import "./globals.css";
import { AnalyticsSlot } from "@/components/analytics/analytics-slot";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
    shortcut: "/icon.png",
  },
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  authors: [{ name: siteConfig.author.name }],
  creator: siteConfig.author.name,
  description: siteConfig.description,
  keywords: [
    "Abhyudai Chauhan",
    "product manager",
    "NYU MBA",
    "AI strategy",
    "fintech product",
    "B2B product",
    "SQL analytics",
  ],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.siteUrl,
    siteName: siteConfig.title,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og/default.svg",
        width: 1200,
        height: 630,
        alt: "Abhyudai Chauhan portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/og/default.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        <div className="min-h-full">
          <div className="mx-auto flex min-h-full max-w-[1180px] flex-col px-5 sm:px-8 lg:px-10">
            <SiteHeader />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
        </div>
        <AnalyticsSlot />
      </body>
    </html>
  );
}
