export type ClosingQuote = { price: number; date: string };

// Only call from the server after a successful SEC lookup. A missing quote
// must never prevent the caller from returning the filing.
export async function closingQuote(
  ticker: string,
  key: string | undefined,
  request: typeof fetch = fetch,
): Promise<ClosingQuote | null> {
  if (!key?.trim()) return null;
  try {
    const url = new URL("https://www.alphavantage.co/query");
    url.search = new URLSearchParams({
      function: "GLOBAL_QUOTE", symbol: ticker, apikey: key.trim(),
    }).toString();
    const response = await request(url, {
      signal: AbortSignal.timeout(4000),
      redirect: "error",
      cache: "no-store",
    });
    if (!response.ok) return null;
    const quote = (await response.json())?.["Global Quote"];
    if (quote?.["01. symbol"] !== ticker) return null;
    const raw = quote["05. price"];
    const date = quote["07. latest trading day"];
    const price = Number(raw);
    if (!/^\d+(\.\d+)?$/.test(raw) || !Number.isFinite(price) || price <= 0) return null;
    if (typeof date !== "string" || !/^\d{4}-\d\d-\d\d$/.test(date) ||
        new Date(date).toISOString().slice(0, 10) !== date ||
        date > new Date().toISOString().slice(0, 10)) return null;
    return { price, date };
  } catch {
    return null;
  }
}
