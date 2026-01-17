import PageShell from "@/components/site/PageShell";

export default function FinancialStatementsDocsPage() {
  return (
    <PageShell
      title="Financial Statements"
      description="Income statements, balance sheets, cash flow statements, and key metrics documentation."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Financial statements endpoints provide comprehensive company financial data including income statements, balance sheets, cash flow statements, key metrics, and financial ratios.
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
              <li>TTM Data</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Response Fields</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Revenue & Expenses</li>
              <li>Assets & Liabilities</li>
              <li>Cash Flow Components</li>
              <li>Profitability Metrics</li>
              <li>Liquidity Ratios</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
