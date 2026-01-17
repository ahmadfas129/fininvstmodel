import PageShell from "@/components/site/PageShell";

export default function ForexDocsPage() {
  return (
    <PageShell
      title="Forex"
      description="Real-time and historical forex exchange rates with multiple time intervals."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Forex endpoints provide real-time and historical exchange rates for currency pairs. Supports major, minor, and exotic pairs with intraday intervals.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Forex Quotes</li>
              <li>Historical Forex Rates</li>
              <li>Currency Pairs List</li>
              <li>Intraday Intervals</li>
              <li>Batch Forex Quotes</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Currency conversion</li>
              <li>FX trading platforms</li>
              <li>International payments</li>
              <li>Risk management</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
