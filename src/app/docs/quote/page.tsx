import PageShell from "@/components/site/PageShell";

export default function QuotePage() {
  return (
    <PageShell
      title="Quote"
      description="Real-time and end-of-day stock quotes, including price, volume, market cap, and key metrics."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Quote endpoints provide current stock prices and key metrics. Includes real-time quotes for premium tiers and end-of-day data for all tiers. Supports batch requests for multiple symbols.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Stock Quote</li>
              <li>Stock Quote Short</li>
              <li>Batch Quotes</li>
              <li>Aftermarket Quote</li>
              <li>ETF/Mutual Fund Quotes</li>
              <li>Crypto/Forex Quotes</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Response Fields</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Symbol & Name</li>
              <li>Current Price</li>
              <li>Change & % Change</li>
              <li>Day High/Low</li>
              <li>Volume & Market Cap</li>
              <li>52-Week High/Low</li>
              <li>PE Ratio & EPS</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
