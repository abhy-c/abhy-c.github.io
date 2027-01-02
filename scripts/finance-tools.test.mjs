import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { reconcileBatch, examples } from "../lib/invoice-batch.ts";
import { csvReport } from "../lib/report.ts";
import { readCompany } from "../lib/sec-filings.ts";
import { forecast, impliedAssumptions } from "../lib/filing-valuation.ts";

test("prior usage and oldest-first proposals reserve each cent only once", () => {
  const { results, closing } = reconcileBatch(examples);
  assert.deepEqual(results.map(r=>r.allocations.map(a=>a.applied)), [[15000,9000],[],[5000]]);
  assert.equal(results[1].shortfall,100);
  assert.equal(closing.find(m=>m.memo==="CM-20").remaining,25000);
  assert.equal(reconcileBatch({...examples,usage:""}).results[1].shortfall,0);
});
test("quoted IDs, pennies, invoice restrictions and safe CSV exports",()=>{
  const {results}=reconcileBatch({...examples,
    invoices: examples.invoices.replace("INV-101",'"A,B"').replace("760","759.99"),
    credits: examples.credits.replace("Active,P-7,","Active,P-7,INV-103")});
  assert.equal(results[0].invoice,"A,B");
  assert.equal(results[0].shortfall,10001);
  assert.equal(csvReport([["=SUM(1)",'a"b']]),`"'=SUM(1)","a""b"`);
});
test("invalid input cannot produce an apparently valid batch",()=>{
  for(const invoices of [examples.invoices.replace("760","1001"),examples.invoices.replace("11-20","02-30"),examples.invoices.replace("INV-101","INV-102"),examples.invoices.replace("760","1.005")])
    assert.throws(()=>reconcileBatch({...examples,invoices}));
  assert.throws(()=>reconcileBatch({...examples,usage:examples.usage.replace("25,","200,")}));
  assert.throws(()=>reconcileBatch({...examples,usage:examples.usage.replace("INV-099","INV-101")}));
});
const adobe=JSON.parse(readFileSync(new URL("../lib/filing-valuation-snapshot.json",import.meta.url)));
test("annual model reproduces the recorded run and inverts the discount rate",()=>{
  const {base,assumptions:a}=adobe;
  const result=forecast(base,a);
  assert.equal(result.years.length,10);
  assert.ok(Math.abs(result.perShare-adobe.perShare)<1e-6);
  assert.ok(Math.abs(impliedAssumptions(base,a,result.perShare).wacc-a.wacc)<1e-6);
  assert.throws(()=>forecast(base,{...a,wacc:a.tg}));
});
test("filing lookup uses the same accession and full fiscal period for annual inputs",()=>{
  const {source:s,facts}=adobe.filings["10-K"];
  const recent={form:["10-K"],accessionNumber:[s.accession],reportDate:[s.period_end],filingDate:[s.filed],primaryDocument:["a.htm"]};
  const gaap={};
  for(const f of Object.values(facts)){
    const row={accn:s.accession,start:f.period_start,end:s.period_end,val:f.value};
    gaap[f.tag.split(":")[1]]={units:{[f.unit]:[{...row,accn:"other",val:1},{...row,start:"2025-10-01",val:1},row]}};
  }
  const company={cik:796343,entityName:"Adobe",facts:{"us-gaap":gaap}};
  assert.deepEqual(readCompany("ADBE",company,recent).base,adobe.base);
  delete gaap.Revenues;
  assert.throws(()=>readCompany("ADBE",company,recent),/revenue/);
});

test("only earlier, active, matching credits count, and held claims reserve nothing", () => {
  const batch = reconcileBatch({
    invoices: `invoice_id,customer_id,invoice_amount,paid_amount,date_issued,part_number
later,C,100,70,2026-06-03,P
first,C,100,69.99,2026-06-02,P
paid,C,100,100,2026-06-01,P`,
    credits: `credit_memo_id,customer_id,credit_amount,date_issued,status,part_number
wrong,C,100,2026-01-01,Active,Q
other,B,100,2026-01-01,Active,P
closed,C,100,2026-01-01,Voided,P
same,C,100,2026-06-03,Active,P
new,C,20,2026-04-01,Active,P
old,C,15,2026-03-01,Active,`,
    usage: `usage_id,credit_memo_id,invoice_id,amount_used,verified
a,old,past,5,true
b,new,past,10,false`,
  });
  assert.deepEqual(batch.results.map(r => r.decision), ["Paid in full","Manual review","Covered"]);
  assert.equal(batch.results[1].shortfall, 1);
  assert.deepEqual(batch.results[1].allocations, []);
  assert.deepEqual(batch.results[2].allocations.map(a=>[a.memo,a.applied]), [["old",1000],["new",2000]]);
  for (const m of batch.opening) {
    const applied = batch.results.flatMap(r=>r.allocations).filter(a=>a.memo===m.id).reduce((n,a)=>n+a.applied,0);
    assert.equal(m.balance-applied,batch.closing.find(c=>c.memo===m.id).remaining);
  }
});

test("verified usage cannot precede issue of the memo", () => {
  assert.throws(()=>reconcileBatch({...examples,usage:examples.usage.replace("2026-11-05","2026-10-03")}),/predates/);
});

test("constant-growth DCF matches a direct perpetuity including working capital and net debt", () => {
  const base = {revenue:1000,margin:0.2,net_cash:-50,shares:10};
  const a = {g1:0.02,g10:0.02,marginT:0.2,tax:0.25,daPct:0.03,capexPct:0.04,nwcPct:0.1,wacc:0.1,tg:0.02};
  // 204 EBIT less 51 tax, plus 30.6 D&A less 40.8 capex and 2 working capital.
  const value = forecast(base,a);
  assert.ok(Math.abs(value.years[0].cashFlow-140.8)<1e-9);
  const price=(140.8/0.08-50)/10;
  assert.ok(Math.abs(value.perShare-price)<1e-9);
  const implied=impliedAssumptions(base,a,price);
  for(const [key,expected] of Object.entries({growth:0.02,wacc:0.1,margin:0.2}))
    assert.ok(Math.abs(implied[key]-expected)<1e-8);
  assert.throws(()=>forecast(base,{...a,tg:0.11}));
});

function annualFixture(form, accession, end, start, cik, amounts) {
  const recent = {
    form: [form], accessionNumber: [accession], reportDate: [end],
    filingDate: [end], primaryDocument: ["report.htm"],
  };
  const gaap = {};
  for (const [tag, value] of Object.entries(amounts)) {
    const unit = tag.includes("Shares") ? "shares" : "USD";
    const instant = /^(Cash|LongTermDebt)/.test(tag);
    const fact = { accn: accession, end, start: instant ? undefined : start, val: value };
    gaap[tag] = { units: { [unit]: [fact] } };
  }
  return { company: { cik, entityName: "Fixture", facts: { "us-gaap": gaap } }, recent };
}

test("NVIDIA productive assets fallback and accession-specific marketable securities", () => {
  const amounts = {
    Revenues: 215938e6, OperatingIncomeLoss: 130387e6, DepreciationDepletionAndAmortization: 2843e6,
    PaymentsToAcquireProductiveAssets: 6042e6, WeightedAverageNumberOfDilutedSharesOutstanding: 24514e6,
    CashAndCashEquivalentsAtCarryingValue: 10605e6, LongTermDebt: 8468e6,
  };
  const model = (accession) => {
    const {company, recent} = annualFixture("10-K", accession, "2026-01-25", "2025-01-27", 1045810, amounts);
    return readCompany("NVDA", company, recent);
  };
  const nvda = model("0001045810-26-000021");
  assert.equal(nvda.base.net_cash, 54088e6);
  assert.equal(nvda.annual.facts.capex.value, 6042e6);
  assert.ok(model("another").omissions.includes("short_term_investments"));
  amounts.PaymentsToAcquirePropertyPlantAndEquipment = 5000e6;
  assert.equal(model("another").annual.facts.capex.value, 5000e6);
});

test("Nebius 20-F keeps the full year and includes current debt once", () => {
  const {company, recent} = annualFixture("20-F", "0001104659-26-052948", "2025-12-31", "2025-01-01", 1513845, {
    Revenues: 529.8e6, OperatingIncomeLoss: -611.7e6, DepreciationAndAmortization: 417.9e6,
    PaymentsToAcquirePropertyPlantAndEquipment: 4066e6, WeightedAverageNumberOfDilutedSharesOutstanding: 247679946,
    CashAndCashEquivalentsAtCarryingValue: 3678.1e6, LongTermDebt: 4103.2e6,
    LongTermDebtNoncurrent: 4103.2e6, LongTermDebtCurrent: 24.5e6,
  });
  recent.form.push("10-K");
  const m = readCompany("NBIS", company, recent);
  assert.equal(m.annual.source.form, "20-F");
  assert.equal(m.base.net_cash, -449.6e6);
  assert.ok(forecast(m.base, m.assumptions).terminal < 0);
  delete company.facts["us-gaap"].PaymentsToAcquirePropertyPlantAndEquipment;
  assert.throws(() => readCompany("NBIS", company, recent), /20-F.*capex/);
});
