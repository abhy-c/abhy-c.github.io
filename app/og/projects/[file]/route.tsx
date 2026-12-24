import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import { icons } from "@/components/project-icon";
import { getAllProjects } from "@/lib/content";
import { deliveryStages } from "@/lib/delivery-stages";
import { cardFile, cardSize } from "@/lib/project-metadata";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

function cards() {
  return [
    ...getAllProjects().map(({ slug, title, category }) => ({
      file: cardFile(`/projects/${slug}`), slug, title, category,
    })),
    { file: "projects.png", slug: "projects", title: "Product projects", category: "Case studies & demos" },
    { file: "applydesk.png", slug: "applydesk", title: "Apply Desk", category: "Interactive demo" },
    { file: "adobe-ai.png", slug: "adobe-ai", title: "Adobe Firefly", category: "Interactive case study" },
  ];
}

export function generateStaticParams() {
  return cards().map(({ file }) => ({ file }));
}

function PixelIcon({ slug }: { slug: string }) {
  const pixels = icons[slug] ?? ["11100111", "11100111", "11100111", "00000000", "00000000", "11100111", "11100111", "11100111"];
  return (
    <svg width="360" height="360" viewBox="0 0 8 8">
      {pixels.flatMap((row, y) => [...row].map((cell, x) =>
        cell === "1" ? <rect key={8 * y + x} x={x} y={y} width="1" height="1" fill="#785617" /> : null,
      ))}
    </svg>
  );
}

function ScopePreview() {
  const brief = deliveryStages["Product brief"];
  return (
    <div style={{ display: "flex", flexDirection: "column", width: 680, background: "#fff", borderRadius: 36, padding: 42, color: "#152326", boxShadow: "0 20px 48px #075c5c22" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 23, alignItems: "center", color: "#3b4b50" }}>
        {Object.keys(deliveryStages).map((stage, i) =>
          <span key={stage} style={{ whiteSpace: "nowrap", ...(i === 0 && { background: "#d9efec", padding: "12px 14px", borderRadius: 12, color: "#075c5c" }) }}>{stage}</span>
        )}
      </div>
      <div style={{ marginTop: 40, color: "#075c5c", fontSize: 28 }}>{brief.label}</div>
      <div style={{ fontSize: 40, lineHeight: 1.18, marginTop: 12 }}>{brief.artifact}</div>
      <div style={{ fontSize: 31, lineHeight: 1.32, marginTop: 22, color: "#3b4b50" }}>{brief.detail}</div>
    </div>
  );
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const card = cards().find((entry) => entry.file === file);
  if (!card) return new Response(null, { status: 404 });

  const { slug, title, category } = card;
  if (slug === "adobe-ai") {
    // Keep the existing planner artwork at the same aspect ratio.
    const art = await readFile("public/og/firefly-two-shot-planner.png", "base64");
    return new ImageResponse(
      // eslint-disable-next-line @next/next/no-img-element
      <img alt={title} src={`data:image/png;base64,${art}`} {...cardSize} />, cardSize,
    );
  }

  const scope = slug === "autopocock";
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#075c5c", color: "#faf8f4" }}>
      <div style={{ display: "flex", flexDirection: "column", padding: "100px 76px", justifyContent: "space-between", width: scope ? 826 : 1020 }}>
        <div style={{ fontSize: 32, letterSpacing: 3, color: "#bceae1", textTransform: "uppercase" }}>{category}</div>
        <div style={{ fontSize: title.length > 30 ? 82 : 112, lineHeight: 1.04, letterSpacing: -4, fontWeight: 700 }}>{title}</div>
        <div style={{ fontSize: 38 }}>{siteConfig.author.name}</div>
      </div>
      <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center", background: scope ? "#d9efec" : "#f7e9c5" }}>
        {scope ? <ScopePreview /> : <PixelIcon slug={slug} />}
      </div>
    </div>, cardSize,
  );
}
