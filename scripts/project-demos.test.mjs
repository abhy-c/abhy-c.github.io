import assert from "node:assert/strict";
import test from "node:test";
import { valueSampleForecast, getProjectDemo, reconcileSampleInvoice } from "../lib/project-demo.ts";

const invoice = { customer: "C-1", part: "P-1", issued: "2026-11-20", billed: 1000, paid: 760 };
const memos = [
  { id: "newer", customer: "C-1", issued: "2026-11-01", remaining: 140, active: true },
  { id: "wrong-part", customer: "C-1", part: "P-2", issued: "2026-10-01", remaining: 500, active: true },
  { id: "older", customer: "C-1", part: "P-1", issued: "2026-10-02", remaining: 150, active: true },
  { id: "inactive", customer: "C-1", issued: "2026-10-01", remaining: 500, active: false },
  { id: "other-customer", customer: "C-2", issued: "2026-10-01", remaining: 500, active: true },
  { id: "newer-than-invoice", customer: "C-1", issued: "2026-11-21", remaining: 500, active: true },
];

test("only projects with a configured example get a demo", () => {
  assert.equal(getProjectDemo("askdoc"), "askdoc");
  assert.equal(getProjectDemo("applydesk"), undefined);
});

test("recorded DCF matches the Python export and responds to both assumptions", () => {
  const base = valueSampleForecast();
  assert.ok(Math.abs(base.equity - 2289.123414511679) < 1e-8);
  assert.ok(Math.abs(base.discountedTerminal - 1639.891595093025) < 1e-8);
  assert.ok(valueSampleForecast(8, 3).equity < base.equity);
  assert.ok(valueSampleForecast(7.15, 4).equity > base.equity);
});

test("the valuation chart stays proportional at the limits of both sliders", () => {
  for (const discount of [5, 7.15, 15]) {
    for (const growth of [0, 3, 4]) {
      const { forecastValue, discountedTerminal, equity } = valueSampleForecast(discount, growth);
      const first = forecastValue / equity;
      const later = discountedTerminal / equity;
      assert.ok(first > 0 && later > 0);
      assert.ok(Math.abs(first + later - 1) < 1e-12);
    }
  }
});

test("a covered claim uses the oldest eligible memo first", () => {
  const result = reconcileSampleInvoice(invoice, memos);
  assert.equal(result.available, 290);
  assert.equal(result.shortfall, 0);
  assert.deepEqual(result.rows.map(({ id, allocated }) => [id, allocated]), [
    ["older", 150], ["newer", 90],
  ]);
});

test("the exact credit limit clears, one dollar over holds the entire claim", () => {
  for (const [paid, shortfall, allocations] of [[710, 0, [150, 140]], [709, 1, [0, 0]], [1000, 0, [0, 0]]]) {
    const result = reconcileSampleInvoice({ ...invoice, paid }, memos);
    assert.equal(result.shortfall, shortfall);
    assert.deepEqual(result.rows.map(row => row.allocated), allocations);
  }
});

test("a shortfall produces no partial allocation", () => {
  const result = reconcileSampleInvoice({ ...invoice, paid: 620 }, memos);
  assert.equal(result.claim, 380);
  assert.equal(result.shortfall, 90);
  assert.deepEqual(result.rows.map((memo) => memo.allocated), [0, 0]);
});

test("the export fix changes only the empty case and cannot approve a release", async () => {
  const { checkSampleExport } = await import("../lib/delivery-stages.ts");
  const before = checkSampleExport(false);
  const after = checkSampleExport(true);
  assert.deepEqual(before.map(item => item.pass), [false, true]);
  assert.deepEqual(after.map(item => item.pass), [true, true]);
  assert.deepEqual(before[1], after[1]);
  assert.deepEqual(checkSampleExport(false), before);
});

test("all 1,001 slider positions preserve credit limits and oldest-first allocation", () => {
  for (let paid = 0; paid <= 1000; paid++) {
    const result = reconcileSampleInvoice({ ...invoice, paid }, memos);
    const claim = 1000 - paid;
    assert.equal(result.claim, claim);
    assert.equal(result.available, 290);
    assert.equal(result.shortfall, Math.max(0, claim - 290));
    assert.deepEqual(result.rows.map(row => row.allocated),
      claim > 290 ? [0, 0] : [Math.min(claim, 150), Math.max(0, claim - 150)]);
  }
});
