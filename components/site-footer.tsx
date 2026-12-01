import { siteConfig } from "@/lib/site-config";

const socialEntries = [
  { label: "Email", href: siteConfig.footerLinks.email },
  { label: "LinkedIn", href: siteConfig.footerLinks.linkedin },
  { label: "GitHub", href: siteConfig.footerLinks.github },
];

export function SiteFooter() {
  return (
    <footer className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border py-6 text-sm text-muted">
      <p>{siteConfig.author.name}</p>
      {socialEntries.filter(({ href }) => href).map(({ label, href }) => (
        <a key={label} href={href} className="reading-link">{label}</a>
      ))}
    </footer>
  );
}
