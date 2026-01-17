import PageShell from "@/components/site/PageShell";

export default function AdvancedMarketMetricsPage() {
  return (
    <PageShell
      title="Advanced Market Metrics"
      description="Access advanced market metrics including financial scores, DCF valuations, and alternative data."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Advanced market metrics provide sophisticated financial analysis tools including DCF valuations, financial scores, and alternative metrics for deeper investment analysis.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>DCF Valuations</li>
              <li>Financial Scores</li>
              <li>Owner Earnings</li>
              <li>Enterprise Values</li>
              <li>Custom DCF</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Advanced valuation</li>
              <li>Quantitative analysis</li>
              <li>Risk assessment</li>
              <li>Investment scoring</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
