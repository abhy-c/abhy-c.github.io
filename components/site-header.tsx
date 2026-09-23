"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="border-b border-border py-5 sm:py-6">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <Link href="/" className="shrink-0 text-base font-semibold tracking-[-0.03em] text-foreground sm:text-lg">
          {siteConfig.author.name}
        </Link>
        <nav aria-label="Primary" className="flex w-full items-center justify-between gap-0 sm:w-auto sm:justify-start sm:gap-2">
            {siteConfig.nav.filter((item) => item.href !== "/").map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors sm:px-4 ${
                  item.href === "/consulting"
                    ? "ml-1 bg-accent text-white hover:bg-accent-strong"
                    : isActive(item.href)
                      ? "text-accent"
                      : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
        </nav>
      </div>
    </header>
  );
}
