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
    <header className="py-4 sm:py-8">
      <div className="shell-card rounded-[2rem] px-5 py-4 sm:px-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="min-w-0 max-w-xl lg:flex-1">
            <p className="hidden text-sm font-semibold uppercase tracking-[0.2em] text-accent sm:block">
              Portfolio
            </p>
            <p className="mt-1 text-lg font-semibold tracking-[-0.03em] text-foreground">
              {siteConfig.author.name}
            </p>
            <p className="mt-1 hidden text-sm text-muted sm:block">{siteConfig.author.role}</p>
          </Link>
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-2 lg:shrink-0 lg:flex-nowrap">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="rounded-full border px-3 py-2 text-sm font-medium text-black transition-transform hover:-translate-y-0.5 sm:px-4"
                style={
                  isActive(item.href)
                    ? {
                        borderColor: "#7f6b45",
                        backgroundColor: "#c6e7e7",
                        boxShadow: "inset 0 0 0 1px rgba(127, 107, 69, 0.2)",
                      }
                    : {
                        borderColor: "#9a8454",
                        backgroundColor: "#d6efef",
                      }
                }
              >
                <span className={isActive(item.href) ? "underline underline-offset-4" : undefined}>{item.label}</span>
              </Link>
            ))}
            <Link
              href="/projects"
              className="button-primary"
            >
              See my work
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
