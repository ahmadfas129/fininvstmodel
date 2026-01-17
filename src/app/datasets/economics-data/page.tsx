import PageShell from "@/components/site/PageShell";

export default function EconomicsDataPage() {
  return (
    <PageShell
      title="Economics Data"
      description="Access economic indicators, treasury rates, and macroeconomic data for countries and regions worldwide."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Economics data provides key macroeconomic indicators including GDP, inflation, unemployment, interest rates, and treasury yields. Essential for macro analysis and economic research.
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
              <li>CPI Data</li>
              <li>Employment Data</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Macroeconomic analysis</li>
              <li>Asset allocation</li>
              <li>Interest rate modeling</li>
              <li>Economic forecasting</li>
              <li>Risk assessment</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
