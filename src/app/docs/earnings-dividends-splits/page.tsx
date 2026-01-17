import PageShell from "@/components/site/PageShell";

export default function EarningsDividendsSplitsPage() {
  return (
    <PageShell
      title="Earnings, Dividends, Splits"
      description="Earnings reports, dividend history, stock splits, and corporate actions."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Earnings, dividends, and splits endpoints provide corporate action data including earnings releases, dividend payments, stock splits, and other corporate events.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Earnings Report</li>
              <li>Earnings Calendar</li>
              <li>Dividends Company</li>
              <li>Dividends Calendar</li>
              <li>Stock Split Details</li>
              <li>Stock Splits Calendar</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Income tracking</li>
              <li>Corporate actions</li>
              <li>Portfolio adjustments</li>
              <li>Event-driven trading</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
