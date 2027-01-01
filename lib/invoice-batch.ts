import { parse } from "csv-parse/browser/esm/sync";

export const examples = {
  invoices: `invoice_id,customer_id,invoice_amount,date_issued,part_number,paid_amount
INV-101,C-104,1000.00,2026-11-20,P-7,760
INV-102,C-104,400,2026-11-21,P-7,349
INV-103,C-104,550,2026-11-22,P-7,500`,
  credits: `credit_memo_id,customer_id,credit_amount,date_issued,status,part_number,related_invoice_id
CM-11,C-104,175,2026-10-04,Active,P-7,
CM-18,C-104,140,2026-11-01,Active,,
CM-20,C-104,250,2026-11-02,Active,P-9,`,
  usage: `usage_id,credit_memo_id,invoice_id,amount_used,date_used,verified
U-1,CM-11,INV-099,25,2026-11-05,true`,
};
type Row = Record<string, string>;
function rows(csv: string, required: string[], label: string): Row[] {
  const seen = new Set<string>();
  try {
    const data: Row[] = parse(csv, {
      bom: true,
      trim: true,
      skip_empty_lines: true,
      max_record_size: 8192,
      columns: (names: string[]) => {
        const keys = names.map((n) => n.trim().toLowerCase());
        if (keys.some((k) => !/^\w+$/.test(k) || k === "__proto__") || new Set(keys).size !== keys.length)
          throw Error("Invalid or duplicate column names");
        for (const key of required) if (!keys.includes(key)) throw Error("Missing column " + key);
        return keys;
      },
    });
    if (!data.length || data.length > 2000) throw Error("Use 1 to 2,000 data rows");
    data.forEach((r, i) => {
      for (const k in r) r[k] = r[k].trim();
      const id = r[required[0]];
      if (!id || seen.has(id)) throw Error("Missing or duplicate ID on row " + (i + 2));
      seen.add(id);
      for (const k of required) if (!r[k]) throw Error("Missing " + k + " on row " + (i + 2));
      for (const k of ["date_issued", "date_used"])
        if (
          r[k] &&
          (!/^\d{4}-\d\d-\d\d$/.test(r[k]) ||
            !Number.isFinite(Date.parse(r[k])) ||
            new Date(r[k]).toISOString().slice(0, 10) !== r[k])
        )
          throw Error("Use YYYY-MM-DD dates on row " + (i + 2));
    });
    return data;
  } catch (error) {
    throw Error(label + " · " + (error instanceof Error ? error.message.slice(0, 180) : "Invalid CSV"));
  }
}
function cents(s: string) {
  if (!/^\d{1,10}(\.\d{1,2})?$/.test(s))
    throw Error("Use positive USD amounts with up to two decimals, without currency symbols or commas.");
  const [whole, fraction = ""] = s.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}
export function reconcileBatch(input: typeof examples) {
  const invoices = rows(
    input.invoices,
    ["invoice_id", "customer_id", "invoice_amount", "paid_amount", "date_issued"],
    "Invoices",
  );
  const memos = rows(
    input.credits,
    ["credit_memo_id", "customer_id", "credit_amount", "date_issued", "status"],
    "Credits",
  )
    .map((r) => ({
      ...r,
      id: r.credit_memo_id,
      issued: r.date_issued,
      customer: r.customer_id,
      part: r.part_number,
      linked: r.related_invoice_id,
      active: r.status.toLowerCase() === "active",
      amount: cents(r.credit_amount),
      stated: r.remaining_credit ? cents(r.remaining_credit) : null,
      used: 0,
      balance: 0,
    }))
    .sort((a, b) => a.issued.localeCompare(b.issued) || a.id.localeCompare(b.id));
  const usage = input.usage.trim()
    ? rows(input.usage, ["usage_id", "credit_memo_id", "invoice_id", "amount_used", "verified"], "Prior usage")
    : [];
  const byId = new Map(memos.map((m) => [m.id, m]));
  const ids = new Set(invoices.map((i) => i.invoice_id));
  for (const r of usage) {
    const memo = byId.get(r.credit_memo_id);
    if (!memo) throw Error("Unknown credit " + r.credit_memo_id);
    if (!/^(true|false|1|0|yes|no)$/i.test(r.verified)) throw Error("Invalid verified flag on " + r.usage_id);
    if (!/^(true|1|yes)$/i.test(r.verified)) continue;
    if (r.date_used && r.date_used < memo.issued)
      throw Error("Usage " + r.usage_id + " predates credit " + memo.id);
    if (ids.has(r.invoice_id))
      throw Error(r.invoice_id + " already has verified usage. Remove it from this new batch.");
    memo.used += cents(r.amount_used);
  }
  for (const m of memos) {
    const computed = m.amount - m.used;
    if (computed < 0 || (m.stated !== null && (m.stated > m.amount || (usage.length && m.stated !== computed))))
      throw Error("Check remaining credit and prior usage for " + m.id);
    m.balance = m.stated ?? computed;
  }
  const opening = memos.map((m) => ({
    id: m.id,
    customer: m.customer,
    issued: m.issued,
    part: m.part,
    linked: m.linked,
    active: m.active,
    amount: m.amount,
    used: m.used,
    balance: m.balance,
  }));
  const results = invoices
    .sort((a, b) => a.date_issued.localeCompare(b.date_issued))
    .map((r) => {
      const billed = cents(r.invoice_amount),
        paid = cents(r.paid_amount),
        claim = billed - paid;
      if (claim < 0 || (r.claimed_credit && cents(r.claimed_credit) !== claim))
        throw Error("Check payment and claimed credit on " + r.invoice_id);
      const eligible = memos.filter(
        (m) =>
          m.active &&
          m.balance > 0 &&
          m.customer === r.customer_id &&
          m.issued < r.date_issued &&
          (!m.part || m.part === r.part_number) &&
          (!m.linked || m.linked === r.invoice_id),
      );
      const available = eligible.reduce((sum, m) => sum + m.balance, 0);
      const shortfall = Math.max(0, claim - available);
      let left = shortfall ? 0 : claim;
      const allocations = [];
      for (const m of eligible) {
        if (!left) break;
        const applied = Math.min(left, m.balance);
        left -= applied;
        m.balance -= applied;
        allocations.push({ memo: m.id, applied, remaining: m.balance });
      }
      return {
        invoice: r.invoice_id,
        customer: r.customer_id,
        issued: r.date_issued,
        part: r.part_number,
        billed,
        paid,
        claim,
        available,
        shortfall,
        allocations,
        decision: shortfall ? "Manual review" : claim ? "Covered" : "Paid in full",
      };
    });
  return {
    currency: "USD",
    amounts: "integer cents",
    opening,
    usage,
    results,
    closing: memos.map((m) => ({ memo: m.id, remaining: m.balance })),
  };
}
