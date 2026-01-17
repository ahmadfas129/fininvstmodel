import PageShell from "@/components/site/PageShell";

export default function FinancialStatementsPage() {
  return (
    <PageShell
      title="Financial Statements"
      description="Access income statements, balance sheets, and cash flow statements for public companies. Includes annual, quarterly, and TTM data."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Financial statements provide comprehensive reporting of company performance. Includes income statements, balance sheets, cash flow statements, key metrics, ratios, and growth data. Available as reported and standardized formats.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Income Statement</li>
              <li>Balance Sheet</li>
              <li>Cash Flow Statement</li>
              <li>Key Metrics</li>
              <li>Financial Ratios</li>
              <li>Financial Growth</li>
              <li>TTM Data</li>
              <li>As Reported Data</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Fundamental analysis</li>
              <li>Valuation modeling</li>
              <li>Credit analysis</li>
              <li>Industry benchmarking</li>
              <li>Financial health checks</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
