import PageShell from "@/components/site/PageShell";

export default function SearchDirectoryPage() {
  return (
    <PageShell
      title="Search & Directory"
      description="Search stocks, ETFs, mutual funds, and access symbol directories with filtering capabilities."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Search and directory provides comprehensive lookup capabilities for stocks, ETFs, mutual funds, and other securities. Includes symbol directories, stock screeners, and advanced search filters.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Stock Symbol Search</li>
              <li>Company Name Search</li>
              <li>Stock Screener</li>
              <li>Symbol Directories</li>
              <li>Exchange Listings</li>
              <li>Sector/Industry Lists</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Security discovery</li>
              <li>Portfolio construction</li>
              <li>Market research</li>
              <li>Investment screening</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
