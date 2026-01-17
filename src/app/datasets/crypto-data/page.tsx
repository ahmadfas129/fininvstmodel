import PageShell from "@/components/site/PageShell";

export default function CryptoDataPage() {
  return (
    <PageShell
      title="Crypto Data"
      description="Access real-time and historical cryptocurrency data including prices, market cap, volume, and technical indicators."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Cryptocurrency data provides real-time and historical pricing for thousands of digital assets. Includes market capitalization, trading volume, circulating supply, and technical indicators for crypto markets.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Crypto Quotes</li>
              <li>Historical Prices</li>
              <li>Market Cap Rankings</li>
              <li>Volume Rankings</li>
              <li>Crypto Exchanges</li>
              <li>Intraday Intervals</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Crypto portfolio tracking</li>
              <li>Market analysis</li>
              <li>Trading algorithms</li>
              <li>DeFi applications</li>
              <li>Market monitoring</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
