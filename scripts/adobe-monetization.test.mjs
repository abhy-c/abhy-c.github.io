import assert from "node:assert/strict";
import test from "node:test";
import { base, evaluateScenario, presets } from "../lib/adobe-monetization.ts";

test("base case compares revenue, paid and unpaid serving, and displaced sales with bundle-only", () => {
  const result = evaluateScenario(base);
  assert.equal(result.paid, 200_000);
  assert.equal(result.unpaid, 800_000);
  assert.equal(result.grossRevenue, 24_000_000);
  assert.equal(result.lostRevenue, 2_000_000);
  assert.equal(result.tierServing, 20_000_000);
  assert.equal(result.baselineServing, 10_000_000);
  assert.equal(result.contribution, 4_000_000);
  assert.equal(result.breakEven.accounts, 142_858);
  assert.equal(evaluateScenario(presets["Lower conversion"]).contribution, -3_000_000);
  assert.equal(evaluateScenario(presets["Higher AI costs"]).contribution, -2_000_000);
});

test("break-even rounds to the first whole account that covers costs", () => {
  const required = evaluateScenario(base).breakEven.accounts;
  assert.equal(evaluateScenario(base, required - 1).contribution, -10);
  assert.equal(evaluateScenario(base, required).contribution, 60);
});

test("unreachable, no-cost and exact break-even cases are explicit", () => {
  assert.equal(evaluateScenario({ ...base, revenue: 0 }).breakEven, null);
  assert.equal(evaluateScenario({ ...base, revenue: 59 }).breakEven, null);
  assert.deepEqual(evaluateScenario({ ...base, conversion: 0, bundleServing: 12, fixed: 0 }).breakEven, { accounts: 0, rate: 0 });
  assert.equal(evaluateScenario({ ...base, conversion: 20, revenue: 100 }).contribution, 0);
  const ceiling = { ...base, bundleServing: 22, revenue: 40 };
  assert.equal(evaluateScenario(ceiling).maxViable.accounts, 200_000);
  assert.equal(evaluateScenario(ceiling, 200_001).contribution, -10);
});

test("zero conversions still incur serving and fixed costs", () => {
  const result = evaluateScenario({ ...base, conversion: 0 });
  assert.equal(result.revenue, 0);
  assert.equal(result.contribution, -10_000_000);
});

test("rejects invalid model inputs and paid account overrides", () => {
  for (const invalid of [{ eligible: 0 }, { fixed: Infinity }, { paidServing: -1 }, { revenue: NaN }, { conversion: 101 }]) {
    assert.throws(() => evaluateScenario({ ...base, ...invalid }), RangeError);
  }
  assert.throws(() => evaluateScenario(base, base.eligible + 1), RangeError);
});
