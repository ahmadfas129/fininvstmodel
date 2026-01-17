import PageShell from "@/components/site/PageShell";

export default function ChartsPage() {
  return (
    <PageShell
      title="Charts"
      description="Interactive stock charts with multiple time intervals. Intraday, daily, weekly, and monthly chart data."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Chart endpoints provide historical price data formatted for visualization. Supports multiple time intervals from 1-minute to monthly charts. Includes volume data and technical indicators.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Stock Chart Light</li>
              <li>Stock Price & Volume</li>
              <li>1/5/15/30 Min Charts</li>
              <li>1/4 Hour Charts</li>
              <li>Dividend Adjusted Charts</li>
              <li>Unadjusted Prices</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Technical analysis</li>
              <li>Price visualization</li>
              <li>Trading dashboards</li>
              <li>Historical analysis</li>
              <li>Mobile charting apps</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
