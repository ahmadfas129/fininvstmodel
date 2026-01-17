import PageShell from "@/components/site/PageShell";

export default function MarketPerformancePage() {
  return (
    <PageShell
      title="Market Performance"
      description="Sector and industry performance, top gainers/losers, and market metrics."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Market performance endpoints provide sector and industry performance data, top gainers and losers, trading volume leaders, and market breadth indicators.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Sector Performance</li>
              <li>Industry Performance</li>
              <li>Biggest Gainers</li>
              <li>Biggest Losers</li>
              <li>Top Traded Stocks</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Market monitoring</li>
              <li>Performance tracking</li>
              <li>Rotation analysis</li>
              <li>Momentum strategies</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
