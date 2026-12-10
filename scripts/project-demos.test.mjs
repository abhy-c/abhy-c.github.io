import assert from "node:assert/strict";
import test from "node:test";
import { forecastCashFlow, getProjectDemo, reconcileSampleInvoice } from "../lib/project-demo.ts";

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

test("higher growth raises and higher discounting lowers the present value", () => {
  const total = (growth, discount) => forecastCashFlow(100, growth, discount)
    .reduce((sum, year) => sum + year.presentValue, 0);
  assert.equal(total(0.1, 0.1), 300);
  assert.ok(total(0.15, 0.1) > 300);
  assert.ok(total(0.1, 0.15) < 300);
});

test("a covered claim uses the oldest eligible memo first", () => {
  const result = reconcileSampleInvoice(invoice, memos);
  assert.equal(result.available, 290);
  assert.equal(result.shortfall, 0);
  assert.deepEqual(result.rows.map(({ id, allocated }) => [id, allocated]), [
    ["older", 150], ["newer", 90],
  ]);
});

test("a shortfall produces no partial allocation", () => {
  const result = reconcileSampleInvoice({ ...invoice, paid: 620 }, memos);
  assert.equal(result.claim, 380);
  assert.equal(result.shortfall, 90);
  assert.deepEqual(result.rows.map((memo) => memo.allocated), [0, 0]);
});
