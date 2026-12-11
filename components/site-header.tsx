"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const navigation = [
    { href: "/", label: "Home" },
    ...siteConfig.nav.filter(({ href }) => href !== "/"),
    { href: "/resume", label: "Résumé" },
  ];

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-border py-4">
      <Link href="/" className="site-identity" aria-label="Abhyudai Chauhan, home">
        <span className="site-identity__mark" aria-hidden="true">AC</span>
        <span className="site-identity__name">{siteConfig.author.name}</span>
      </Link>
      <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-1">
        {navigation.map(({ href, label }) => {
          const current = pathname === href || pathname.startsWith(href + "/") || (href === "/projects" && (pathname === "/adobe-ai" || pathname === "/applydesk"));
          return (
            <Link key={href} href={href} aria-current={current ? (pathname === href ? "page" : "location") : undefined} className="site-nav-link">
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
