import { closingQuote } from "@/lib/closing-quote";
import { readCompany, Unsupported } from "@/lib/sec-filings";

const headers = { "Access-Control-Allow-Origin": "https://abhy-c.github.io" };
let directory;
let nextRequest = 0;

async function sec(url) {
  // Space upstream calls even when several visitors hit this instance together.
  const start = Math.max(Date.now(), nextRequest);
  if (start - Date.now() > 2500) throw Error("Busy");
  nextRequest = start + 250;
  await new Promise((resolve) => setTimeout(resolve, start - Date.now()));
  const response = await fetch(url, {
    headers: { "User-Agent": "Portfolio DCF abhyudai.s.chauhan@gmail.com" },
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });
  if (!response.ok) throw Error("SEC unavailable");
  return response.json();
}

export async function GET(request) {
  const ticker = new URL(request.url).searchParams.get("ticker")?.trim().toUpperCase();
  const error = (message, status) => Response.json({ error: message }, { headers, status });
  if (!ticker || !/^[A-Z][A-Z0-9.-]{0,9}$/.test(ticker)) return error("Enter a US ticker such as AAPL.", 400);
  try {
    if (!directory || Date.now() >= directory.until) {
      const entries = await sec("https://www.sec.gov/files/company_tickers.json");
      directory = {
        until: Date.now() + 86400000,
        companies: new Map(Object.values(entries).map((c) => [c.ticker, c.cik_str])),
      };
    }
    const id = directory.companies.get(ticker);
    if (!id) return error("Ticker not found in the SEC directory. Try AAPL or MSFT.", 404);
    const file = "CIK" + String(id).padStart(10, "0") + ".json";
    const [facts, submissions] = await Promise.all([
      sec("https://data.sec.gov/api/xbrl/companyfacts/" + file),
      sec("https://data.sec.gov/submissions/" + file),
    ]);
    const model = readCompany(ticker, facts, submissions.filings.recent);
    const quote = await closingQuote(ticker, process.env.ALPHA_VANTAGE_API_KEY);
    return Response.json({ ...model, quote }, {
      headers: {
        ...headers,
        "Cache-Control": "public, max-age=300, s-maxage=21600, stale-while-revalidate=3600",
      },
    });
  } catch (e) {
    return e instanceof Unsupported
      ? error(e.message, 422)
      : error("SEC lookup unavailable. Try again later or use the saved Adobe example.", 503);
  }
}
