import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const socialEntries = [
  { label: "Email", href: siteConfig.footerLinks.email },
  { label: "LinkedIn", href: siteConfig.footerLinks.linkedin },
  { label: "GitHub", href: siteConfig.footerLinks.github },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8">
      <div className="flex flex-col gap-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-semibold text-foreground">{siteConfig.author.name}</span>
          <span className="mx-2 text-border" aria-hidden="true">·</span>
          Product manager
        </p>
        <div className="flex flex-wrap items-center gap-5">
          {socialEntries.filter((entry) => entry.href).map((entry) => (
            <a key={entry.label} href={entry.href} className="hover:text-foreground">
              {entry.label}
            </a>
          ))}
          <Link href="/resume" className="hover:text-foreground">Resume</Link>
          <Link href="/consulting" className="hover:text-foreground">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
