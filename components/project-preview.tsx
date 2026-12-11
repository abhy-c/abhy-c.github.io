import Image from "next/image";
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

export function ProjectPreview({ slug }: { slug: ProjectDemoSlug }) {
  const preview = previews[slug];
  return (
    <section aria-labelledby="product-preview-heading" className="shell-card mt-8 rounded-[2rem] p-6 sm:p-8">
      <p className="text-sm font-semibold text-accent-strong">Product preview</p>
      <h2 id="product-preview-heading" className="mt-2 text-2xl font-semibold tracking-tight">What it does</h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-muted">{preview.summary}</p>
      {slug === "askdoc" && (
        <figure className="mt-5 overflow-hidden rounded-xl border border-border bg-[#0e1117]">
          <Image src="/images/projects/pdf-interrogation-room.png" alt="The PDF app interface with a document upload and a question field" width={1913} height={509} sizes="(max-width: 768px) 90vw, 900px" className="h-auto w-full" />
          <figcaption className="bg-surface px-4 py-2 text-sm text-muted">The original PDF upload and question interface.</figcaption>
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
