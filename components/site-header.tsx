"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const navigation = [
    ...siteConfig.nav.filter(({ href }) => href !== "/"),
    { href: "/resume", label: "Résumé" },
  ];

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-border py-4">
      <Link href="/" className="reading-link py-2 font-semibold" aria-current={pathname === "/" ? "page" : undefined}>
        {siteConfig.author.name}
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
