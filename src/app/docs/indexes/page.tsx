import PageShell from "@/components/site/PageShell";

export default function IndexesPage() {
  return (
    <PageShell
      title="Indexes"
      description="Market index data including S&P 500, Nasdaq, Dow Jones, and global indices."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Indexes endpoints provide data for major market indices including S&P 500, Nasdaq, Dow Jones, and global benchmarks with historical data and intraday intervals.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Index Quotes</li>
              <li>Historical Index Data</li>
              <li>Index Constituents</li>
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
              <li>Index fund tracking</li>
              <li>Macro analysis</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
