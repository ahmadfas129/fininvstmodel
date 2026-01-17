import PageShell from "@/components/site/PageShell";

export default function MarketCalendarPage() {
  return (
    <PageShell
      title="Market Calendar"
      description="Access earnings calendar, IPOs, stock splits, dividends, and economic events calendar."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Market calendar provides upcoming corporate events including earnings releases, IPO dates, stock splits, dividend payments, and economic indicators. Essential for planning and market timing.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Earnings Calendar</li>
              <li>IPO Calendar</li>
              <li>Stock Splits Calendar</li>
              <li>Dividends Calendar</li>
              <li>Economic Calendar</li>
              <li>Market Holidays</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Earnings season planning</li>
              <li>Event-driven trading</li>
              <li>Portfolio rebalancing</li>
              <li>Risk management</li>
              <li>Market timing</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
