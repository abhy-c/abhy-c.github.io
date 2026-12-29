export const deliveryStages = {
  "Product brief": { label: "Acceptance criteria", artifact: "Let account owners export order rows for a chosen date range.", detail: "Keep the first release to a synchronous CSV download from the existing Orders page.", status: "Ready for issue planning" },
  "Issue plan": { label: "Dependency and scope", artifact: "Validate the date range, then connect it to the CSV download.", detail: "The export depends on the date-range contract. Schedule large asynchronous exports as follow-up work.", status: "Ready for handoff" },
  "Handoff": { label: "Execution boundary", artifact: "Implement the export in the Orders view using the validated date filter.", detail: "Run the existing order tests and confirm the file matches the filter. Changes outside Orders need review.", status: "Ready for QA" },
  "QA review": { label: "Review finding", artifact: "The empty-range case downloads a header-only file without feedback.", detail: "Create a follow-up issue with the reproduction steps and an acceptance check for the empty state.", status: "Follow-up required" },
} as const;

const sampleOrders = [
  { id: "A1", date: "2026-10-01" },
  { id: "A2", date: "2026-10-02" },
  { id: "A3", date: "2026-10-03" },
];

function sampleExport(from: string, through: string, handleEmpty: boolean) {
  const rows = sampleOrders.filter(row => row.date >= from && row.date <= through);
  if (!rows.length && handleEmpty) return { file: null, message: "No orders in this date range" };
  return { file: ["id,date", ...rows.map(row => row.id + "," + row.date)].join("\n"), message: "" };
}

export function checkSampleExport(handleEmpty: boolean) {
  const empty = sampleExport("2026-10-04", "2026-10-05", handleEmpty);
  const populated = sampleExport("2026-10-01", "2026-10-02", handleEmpty);
  return [
    {
      name: "Oct 4–5 · No orders",
      pass: empty.file === null && empty.message === "No orders in this date range",
      observed: empty.file === null ? empty.message + ". No file created." : "The file contains only the header.",
    },
    {
      name: "Oct 1–2 · Two orders",
      pass: populated.file === "id,date\nA1,2026-10-01\nA2,2026-10-02" && !populated.message,
      observed: populated.file?.split("\n").slice(1).join(" · ") || "No rows exported.",
    },
  ];
}
