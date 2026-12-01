import assert from "node:assert/strict";
import test from "node:test";
import { creditRecovery } from "../lib/adobe-credit-recovery.ts";

test("at 300 credits, the cheapest necessary quality drop is to 720p", () => {
  assert.deepEqual(creditRecovery(300, "1080p"), { cost: 500, shortfall: 200, affordableAlternative: "720p", balanceAfter: null });
  assert.deepEqual(creditRecovery(300, "720p"), { cost: 250, shortfall: 0, affordableAlternative: null, balanceAfter: 50 });
});

test("suggests 540p only if 720p won't fit and never suggests an unaffordable setting", () => {
  assert.equal(creditRecovery(100, "1080p").affordableAlternative, "540p");
  assert.equal(creditRecovery(99, "1080p").affordableAlternative, null);
  assert.equal(creditRecovery(0, "1080p").shortfall, 500);
});

test("no recovery suggestion when the original setting fits exactly", () => {
  assert.deepEqual(creditRecovery(500, "1080p"), { cost: 500, shortfall: 0, affordableAlternative: null, balanceAfter: 0 });
  assert.throws(() => creditRecovery(-1, "1080p"), RangeError);
});

test("keeping or restoring 1080p preserves the original balance and shortfall", () => {
  const balance = 300;
  const requested = creditRecovery(balance, "1080p");
  const preview = creditRecovery(balance, requested.affordableAlternative);
  assert.equal(preview.balanceAfter, 50);
  assert.deepEqual(creditRecovery(balance, "1080p"), {
    cost: 500, shortfall: 200, affordableAlternative: "720p", balanceAfter: null,
  });
});
