import PageShell from "@/components/site/PageShell";

export default function CompanySearchPage() {
  return (
    <PageShell
      title="Company Search"
      description="Search for companies by name, symbol, CIK, CUSIP, or ISIN. Advanced filtering and screening capabilities."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Company search endpoints allow you to find securities using various identifiers and filters. Supports name search, symbol lookup, CIK/CUSIP/ISIN search, and stock screening.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Stock Symbol Search</li>
              <li>Company Name Search</li>
              <li>CIK/CUSIP/ISIN Lookup</li>
              <li>Stock Screener</li>
              <li>Exchange Variants</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Parameters</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Query string</li>
              <li>Exchange filter</li>
              <li>Sector filter</li>
              <li>Market cap range</li>
              <li>Price range</li>
              <li>Volume filters</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
