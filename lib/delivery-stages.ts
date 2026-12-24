export const deliveryStages = {
  "Product brief": { label: "Acceptance criteria", artifact: "Let account owners export order rows for a chosen date range.", detail: "Keep the first release to a synchronous CSV download from the existing Orders page.", status: "Ready for issue planning" },
  "Issue plan": { label: "Dependency and scope", artifact: "Validate the date range, then connect it to the CSV download.", detail: "The export depends on the date-range contract. Schedule large asynchronous exports as follow-up work.", status: "Ready for handoff" },
  "Handoff": { label: "Execution boundary", artifact: "Implement the export in the Orders view using the validated date filter.", detail: "Run the existing order tests and confirm the file matches the filter. Changes outside Orders need review.", status: "Ready for QA" },
  "QA review": { label: "Review finding", artifact: "The empty-range case downloads a header-only file without feedback.", detail: "Create a follow-up issue with the reproduction steps and an acceptance check for the empty state.", status: "Follow-up required" },
} as const;
