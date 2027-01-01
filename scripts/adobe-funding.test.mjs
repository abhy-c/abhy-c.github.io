import assert from "node:assert/strict";
import test from "node:test";
import { fundingCase, offers } from "../lib/adobe-funding.ts";
import { base, evaluateScenario } from "../lib/adobe-monetization.ts";

test("full-scale add-on matches the existing scenario; credits use pack spend", () => {
  assert.equal(fundingCase("addon", 100, 1).annualContribution, evaluateScenario(base).contribution);
  const credits = fundingCase("credits", 100, 1);
  assert.equal(credits.buyers, 250_000);
  assert.equal(credits.annualContribution, 3_000_000);
  assert.equal(fundingCase("addon", 75, 1).annualContribution, 500_000);
  assert.equal(fundingCase("credits", 75, 1).annualContribution, 750_000);
});

test("pilot, conditional launch and each month's cash reconcile", () => {
  for (const id of Object.keys(offers)) {
    const result = fundingCase(id, 100, 1);
    assert.equal(result.months.length, 15);
    assert.equal(result.months[2].balance, -offers[id].pilotBudget);
    assert.equal(result.months[3].collected, 0);
    assert.ok(result.months[3].outflow > offers[id].launchSpend);
    for (let i = 1; i < result.months.length; i++) {
      const row = result.months[i];
      assert.equal(row.balance, result.months[i - 1].balance + row.collected - row.outflow);
    }
    assert.equal(result.peakCash, -Math.min(...result.months.map((row) => row.balance)));
    assert.equal(result.beyondPilot, result.peakCash - offers[id].pilotBudget);
    assert.equal(result.payback, null);
  }
  assert.equal(fundingCase("addon", 100, 1).peakCash, 5_366_669);
  assert.equal(fundingCase("credits", 100, 1).peakCash, 2_705_002);
});

test("receipt timing changes liquidity, not annual contribution", () => {
  const current = fundingCase("credits", 125, 0);
  const later = fundingCase("credits", 125, 2);
  assert.ok(later.peakCash > current.peakCash);
  assert.equal(current.annualContribution, later.annualContribution);
  assert.ok(current.payback > current.peakMonth);
  assert.equal(later.payback, null);
});

test("invalid funding settings are rejected", () => {
  assert.throws(() => fundingCase("credits", NaN, 1), RangeError);
  assert.throws(() => fundingCase("addon", 100, 3), RangeError);
});
