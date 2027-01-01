"use client";

import { useState } from "react";
import { examples, reconcileBatch } from "@/lib/invoice-batch";
import { csvReport, download } from "@/lib/report";

const usd = (cents: number) => (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
const inputs = [
  ["invoices", "Invoices"],
  ["credits", "Credit memos"],
  ["usage", "Prior usage (optional)"],
] as const;
type Batch = ReturnType<typeof reconcileBatch>;

function Results({ batch }: { batch: Batch }) {
  const [review, setReview] = useState(false);
  const rows = batch.results.filter((r) => !review || r.shortfall);
  const holds = batch.results.filter((r) => r.shortfall).length;
  const sum = (held: boolean) =>
    usd(batch.results.reduce((n, r) => n + (!!r.shortfall === held ? r.claim : 0), 0));
  function exportRows() {
    download(
      review ? "manual-review.csv" : "reconciliation.csv",
      csvReport([
        [
          "invoice_id",
          "customer_id",
          "date_issued",
          "decision",
          "billed_usd",
          "paid_usd",
          "claim_usd",
          "eligible_usd",
          "shortfall_usd",
          "proposals_usd",
        ],
        ...rows.map((r) => [
          r.invoice,
          r.customer,
          r.issued,
          r.decision,
          ...[r.billed, r.paid, r.claim, r.available, r.shortfall].map((n) => (n / 100).toFixed(2)),
          r.allocations.map((a) => a.memo + " " + (a.applied / 100).toFixed(2)).join(" | "),
        ]),
      ]),
    );
  }
  return (
    <div className="demo-enter space-y-4">
      <div role="status" className="grid grid-cols-2 gap-2 rounded-xl bg-[#103e3e] p-4 text-white">
        {["Proposed credits", "Claims on hold"].map((title, i) => (
          <div key={title}>
            <p className="text-xs text-white/80">{title}</p>
            <strong className="wrap-anywhere text-lg tabular-nums sm:text-2xl">{sum(!!i)}</strong>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-semibold">
          {rows.length} of {batch.results.length} invoices
        </h3>
        <label className="flex items-center gap-2 text-sm">
          <input
            className="size-4 accent-accent-strong"
            type="checkbox"
            checked={review}
            onChange={(e) => setReview(e.target.checked)}
          />
          Manual review only ({holds})
        </label>
      </div>
      <div className="max-h-96 divide-y divide-border overflow-auto rounded-xl border border-border">
        {!rows.length && <p className="p-4">No invoices need review.</p>}
        {rows.map((r) => (
          <details key={r.invoice} className="p-3 text-sm">
            <summary className="cursor-pointer wrap-anywhere">
              <strong>{r.invoice}</strong> · {usd(r.claim)}{" "}
              <span className={r.shortfall ? "font-semibold text-amber-900" : "font-semibold text-accent-strong"}>
                {r.shortfall ? "Manual review · " + usd(r.shortfall) + " short" : r.decision}
              </span>
            </summary>
            <div className="mt-2 space-y-1 wrap-anywhere border-l-2 border-border pl-3">
              <p>
                {r.customer} · {r.issued} · {usd(r.billed)} billed · {usd(r.paid)} paid
              </p>
              <p>{usd(r.available)} eligible at review</p>
              {r.shortfall > 0 && <p>Entire claim held. No credits applied.</p>}
              {r.allocations.map((a) => (
                <p key={a.memo}>
                  {a.memo} · {usd(a.applied)} proposed · {usd(a.remaining)} left
                </p>
              ))}
            </div>
          </details>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="button-primary disabled:opacity-50"
          disabled={!rows.length}
          onClick={exportRows}
        >
          Download {review ? "review" : "results"} CSV
        </button>
        <button
          type="button"
          className="button-secondary"
          onClick={() => download("audit.json", JSON.stringify(batch, null, 2))}
        >
          Full audit JSON
        </button>
      </div>
    </div>
  );
}

export function InvoiceBatch() {
  const [batch, setBatch] = useState<Batch | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="space-y-4"
      onChange={(e) => {
        if (e.target instanceof HTMLInputElement && e.target.type === "file") {
          setBatch(null);
          setError("");
        }
      }}
      onReset={() => {
        setBatch(null);
        setError("");
      }}
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        setBusy(true);
        setBatch(null);
        setError("");
        try {
          const values = { ...examples };
          for (const [key, label] of inputs) {
            const file = data.get(key) as File;
            if (file.size > 2_000_000) throw Error(label + " exceeds 2 MB.");
            values[key] = file.name ? await file.text() : "";
            if (file.name && !values[key].trim()) throw Error(label + " is empty.");
          }
          setBatch(reconcileBatch(values));
        } catch (e) {
          setError(e instanceof Error ? e.message : "Unable to read CSV files.");
        } finally {
          setBusy(false);
        }
      }}
    >
      <p className="text-sm text-muted">
        Files stay in this browser. Use USD, YYYY-MM-DD dates and up to 2,000 rows per file. Download the examples
        for column names.
      </p>
      <fieldset disabled={busy} className="grid min-w-0 gap-3 lg:grid-cols-3">
        {inputs.map(([key, label]) => (
          <div
            key={key}
            className="min-w-0 space-y-3 rounded-xl border border-border bg-surface-strong p-4 text-sm"
          >
            <label className="block font-semibold">
              {label}
              <input
                name={key}
                type="file"
                accept=".csv,text/csv"
                required={key !== "usage"}
                className="mt-3 block w-full cursor-pointer truncate text-xs file:mr-2 file:rounded-md file:border file:border-border file:bg-white file:px-2 file:py-2"
              />
            </label>
            <button type="button" className="reading-link" onClick={() => download(key + ".csv", examples[key])}>
              Example {key}.csv ↓
            </button>
          </div>
        ))}
      </fieldset>
      <p className="text-sm leading-6 text-muted">
        Use open invoices and active credits. Verified prior usage reduces the original credit. If you supply
        remaining_credit too, both balances must agree. We check invoices by date, reserve the oldest eligible
        credit first and hold uncovered claims in full. Nothing posts to a ledger.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <button className="button-primary" disabled={busy}>
          Reconcile files
        </button>
        <button
          type="button"
          disabled={busy}
          className="button-secondary"
          onClick={(e) => {
            e.currentTarget.form?.reset();
            setBatch(reconcileBatch(examples));
          }}
        >
          Run example batch
        </button>
        <button type="reset" disabled={busy} className="text-sm underline">
          Clear
        </button>
      </div>
      {error && (
        <p role="alert" className="wrap-anywhere text-sm text-red-800">
          {error}
        </p>
      )}
      {batch && <Results batch={batch} />}
    </form>
  );
}
