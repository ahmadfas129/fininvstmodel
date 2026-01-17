import PageShell from "@/components/site/PageShell";

export default function CommodityMarketDataPage() {
  return (
    <PageShell
      title="Commodity Market Data"
      description="Access real-time and historical commodity prices for metals, energy, agricultural products, and more."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Commodity market data provides real-time and historical pricing for metals, energy, agricultural products, and other raw materials. Includes futures and spot prices.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Commodities List</li>
              <li>Commodity Quotes</li>
              <li>Historical Prices</li>
              <li>Intraday Intervals</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Commodities trading</li>
              <li>Inflation hedging</li>
              <li>Supply chain analysis</li>
              <li>Raw material tracking</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
