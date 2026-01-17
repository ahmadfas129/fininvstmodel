import PageShell from "@/components/site/PageShell";

export default function HistoricalMarketDataPage() {
  return (
    <PageShell
      title="Historical Market Data"
      description="Access historical stock prices, crypto, forex, and commodity data with various time ranges. Includes EOD, intraday, and adjusted prices."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Historical market data provides end-of-day and intraday price history for stocks, ETFs, mutual funds, cryptocurrencies, forex pairs, and commodities. Includes dividend-adjusted prices, splits, and corporate actions.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Daily historical prices</li>
              <li>Intraday intervals (1, 5, 15, 30, 60 min)</li>
              <li>Dividend-adjusted prices</li>
              <li>Historical charts</li>
              <li>Split-adjusted data</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Backtesting strategies</li>
              <li>Historical analysis</li>
              <li>Risk modeling</li>
              <li>Portfolio performance</li>
              <li>Market research</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
