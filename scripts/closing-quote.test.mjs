import test from "node:test";
import assert from "node:assert/strict";
import { closingQuote } from "../lib/closing-quote.ts";

const row = {"01. symbol":"IBM", "05. price":"201.2500", "07. latest trading day":"2025-12-12"};
const reply = (changes) => async () => Response.json({"Global Quote": {...row, ...changes}});
test("returns only the requested symbol's price and trading day", async () => {
  const result = await closingQuote("IBM","test",async url => {
    assert.equal(url.searchParams.get("function"), "GLOBAL_QUOTE");
    assert.equal(url.searchParams.get("symbol"), "IBM");
    return reply({})();
  });
  assert.deepEqual(result, {price:201.25, date:"2025-12-12"});
});
test("no request without a key", async () => {
  let called = false;
  assert.equal(await closingQuote("IBM", undefined, () => { called = true; }),null);
  assert.equal(called,false);
});
test("reject mismatched, invalid or unavailable quotes without breaking the model", async () => {
  for (const request of [
    reply({"01. symbol":"MSFT"}), reply({"05. price":"0"}), reply({"05. price":"NaN"}),
    reply({"07. latest trading day":"2025-02-29"}), reply({"07. latest trading day":"2999-12-31"}),
    async () => Response.json({Information:"Quota reached"}),
    async () => new Response("",{status:429}), async () => { throw Error("timeout"); }
  ]) assert.equal(await closingQuote("IBM","test",request),null);
});
