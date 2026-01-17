import PageShell from "@/components/site/PageShell";

export default function IndexMarketDataPage() {
  return (
    <PageShell
      title="Index Market Data"
      description="Access real-time and historical market index data for S&P 500, Nasdaq, Dow Jones, and global indices."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Index market data provides real-time and historical data for major stock market indices including S&P 500, Nasdaq, Dow Jones, and global market benchmarks. Includes constituent data and index calculations.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Index Quotes</li>
              <li>Historical Index Data</li>
              <li>Constituent Lists</li>
              <li>Intraday Intervals</li>
              <li>S&P 500 Data</li>
              <li>Nasdaq Data</li>
              <li>Dow Jones Data</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Market benchmarking</li>
              <li>Passive investing</li>
              <li>Market sentiment</li>
              <li>Index fund tracking</li>
              <li>Macro analysis</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
