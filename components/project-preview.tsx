import Image from "next/image";
import { ProjectResultsPreview } from "@/components/project-results-preview";
import type { ProjectDemoSlug } from "@/lib/project-demo";

const previews: Record<ProjectDemoSlug, { summary: string; steps: { label: string; detail: string }[] }> = {
  askdoc: {
    summary: "Upload a PDF, ask a question, and retrieve document passages for a local model to use in its answer.",
    steps: [
      { label: "Upload", detail: "PDF text" },
      { label: "Retrieve", detail: "FAISS search" },
      { label: "Answer", detail: "Local Llama model" },
    ],
  },
  "feedback-agents": {
    summary: "Collect feedback through an API that tracks what the customer has already covered and checks whether the conversation is complete.",
    steps: [
      { label: "POST /turn", detail: "Customer message" },
      { label: "Coverage", detail: "Issue · impact · workaround" },
      { label: "Response", detail: "Reply · actions · done" },
    ],
  },
  "finance-research-agent": {
    summary: "Resolve a company, map financial statements, forecast 12 quarters, and export a discounted cash flow model with its assumptions.",
    steps: [
      { label: "Resolve", detail: "Company identifiers" },
      { label: "Forecast", detail: "12 quarters" },
      { label: "Export", detail: "DCF · assumptions · checks" },
    ],
  },
  "pdfxtract-arena": {
    summary: "Run different PDF extractors against the same document and compare normalized text and tables with provenance.",
    steps: [
      { label: "Input", detail: "PDF document" },
      { label: "Extract", detail: "Parser · OCR · cloud" },
      { label: "Compare", detail: "Page · method · quality" },
    ],
  },
  autopocock: {
    summary: "Move a product idea through requirements, issue planning, engineering handoff, and QA with artifacts an operator can inspect.",
    steps: [
      { label: "Plan", detail: "Context · requirements" },
      { label: "Handoff", detail: "Issues · dependencies" },
      { label: "Review", detail: "QA · follow-up" },
    ],
  },
  "invoice-reconciliation": {
    summary: "Match an invoice deduction to eligible credit memos, allocate the oldest credit first, and send shortfalls for review.",
    steps: [
      { label: "Input", detail: "Invoices · credit memos" },
      { label: "Verify", detail: "Eligibility · oldest first" },
      { label: "Output", detail: "Results · audit · review" },
    ],
  },
};

const screenshots: Record<ProjectDemoSlug, { src: string; alt: string; caption: string; width: number; height: number }> = {
  askdoc: { src: "/images/projects/pdf-interrogation-room.png", alt: "PDF app interface with a document upload and a question field", caption: "The original PDF upload and question interface.", width: 1913, height: 509 },
  "feedback-agents": { src: "/images/projects/feedback-agents.jpg", alt: "Feedback assistant API documentation showing health, turn, and session endpoints", caption: "The feedback assistant’s API documentation, showing its conversation and session endpoints.", width: 1905, height: 1108 },
  "finance-research-agent": { src: "/images/projects/finance-research-agent.jpg", alt: "Research API response listing generated valuation artifacts and processing steps", caption: "A completed research API run using a stub dataset, shown in the browser’s JSON viewer.", width: 1100, height: 850 },
  "pdfxtract-arena": { src: "/images/projects/pdfxtract-arena.jpg", alt: "PDF extraction interface showing document upload, processing options, and extraction methods", caption: "The PDF extraction interface, with upload, processing options, and available methods.", width: 1920, height: 1117 },
  autopocock: { src: "/images/projects/scope-creep-bouncer.jpg", alt: "Workflow console showing setup readiness, project structure, and onboarding checks", caption: "The workflow console’s setup view in a local workspace.", width: 1905, height: 1108 },
  "invoice-reconciliation": { src: "/images/projects/invoice-reconciliation.jpg", alt: "Sample reconciliation results showing invoices, claimed credits, and shortfalls", caption: "Sample output from the reconciliation tool, shown in the browser’s JSON viewer.", width: 1100, height: 850 },
};

export function ProjectPreview({ slug }: { slug: ProjectDemoSlug }) {
  const preview = previews[slug];
  const screenshot = screenshots[slug];
  return (
    <section aria-labelledby="product-preview-heading" className="shell-card mt-8 rounded-[2rem] p-6 sm:p-8">
      <p className="text-sm font-semibold text-accent-strong">{slug === "invoice-reconciliation" ? "Separate sample run" : "Product preview"}</p>
      <h2 id="product-preview-heading" className="mt-2 text-2xl font-semibold tracking-tight">{slug === "invoice-reconciliation" ? "Three other invoices in the review queue" : "What it does"}</h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{preview.summary}</p>
      {slug === "finance-research-agent" || slug === "invoice-reconciliation" ? (
        <ProjectResultsPreview kind={slug} />
      ) : (
      <figure className="mt-5 overflow-hidden rounded-xl border border-border bg-surface-strong">
        <Image src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} sizes="(max-width: 768px) 90vw, 900px" className="h-auto w-full" />
        <figcaption className="bg-surface px-4 py-2 text-sm text-muted">{screenshot.caption}</figcaption>
      </figure>
      )}
      <ol aria-label="Product workflow" className="mt-5 grid gap-2 sm:grid-cols-3">
        {preview.steps.map((step) => (
          <li key={step.label} className="rounded-xl border border-border bg-surface-strong px-4 py-3">
            <p className="text-sm font-semibold text-accent-strong">{step.label}</p>
            <p className="mt-1 text-sm leading-6 text-foreground">{step.detail}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
