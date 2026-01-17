import PageShell from "@/components/site/PageShell";

export default function ETFMutualFundsPage() {
  return (
    <PageShell
      title="ETF & Mutual Funds"
      description="ETF and mutual fund holdings, data, and reference information."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            ETF and mutual fund endpoints provide holdings data, fund information, asset allocation, sector weighting, and other fund-specific metrics.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>ETF & Fund Holdings</li>
              <li>ETF & Fund Information</li>
              <li>Country Allocation</li>
              <li>Asset Exposure</li>
              <li>Sector Weighting</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Fund analysis</li>
              <li>Portfolio construction</li>
              <li>Asset allocation</li>
              <li>Fund comparison</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
