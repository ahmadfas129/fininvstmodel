import PageShell from "@/components/site/PageShell";

export default function RealTimeMarketDataPage() {
  return (
    <PageShell
      title="Real-time Market Data"
      description="Access real-time stock, crypto, forex, and commodity market data via FMP APIs. Includes live quotes, prices, and market metrics."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Real-time market data provides up-to-the-second pricing and market information for stocks, ETFs, mutual funds, cryptocurrencies, forex pairs, and commodities. Ideal for live dashboards, trading applications, and real-time analytics.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Real-time stock quote</li>
              <li>Batch quotes</li>
              <li>Crypto live prices</li>
              <li>Forex rates</li>
              <li>Commodities pricing</li>
              <li>Market indices</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Live trading dashboards</li>
              <li>Portfolio tracking</li>
              <li>Price alerts</li>
              <li>Real-time analytics</li>
              <li>Market monitoring</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
