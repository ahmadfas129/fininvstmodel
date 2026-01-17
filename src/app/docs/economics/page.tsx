import PageShell from "@/components/site/PageShell";

export default function EconomicsDocsPage() {
  return (
    <PageShell
      title="Economics"
      description="Economic indicators, treasury rates, and macroeconomic data documentation."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Economics endpoints provide macroeconomic data including GDP, inflation, unemployment, interest rates, and treasury yields for countries worldwide.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Economic Indicators</li>
              <li>Treasury Rates</li>
              <li>Market Risk Premium</li>
              <li>Economic Calendar</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Macro analysis</li>
              <li>Asset allocation</li>
              <li>Interest rate modeling</li>
              <li>Economic forecasting</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
