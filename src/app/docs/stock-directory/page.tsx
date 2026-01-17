import PageShell from "@/components/site/PageShell";

export default function StockDirectoryPage() {
  return (
    <PageShell
      title="Stock Directory"
      description="Browse available stocks, exchanges, sectors, and industries."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Stock directory provides lists of available securities, exchanges, sectors, industries, and other reference data for market navigation and filtering.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Company Symbols List</li>
              <li>Available Exchanges</li>
              <li>Sector Lists</li>
              <li>Industry Lists</li>
              <li>ETF Symbol Search</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Market discovery</li>
              <li>Filtering options</li>
              <li>Reference data</li>
              <li>Screening inputs</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
