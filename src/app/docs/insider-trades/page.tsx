import PageShell from "@/components/site/PageShell";

export default function InsiderTradesPage() {
  return (
    <PageShell
      title="Insider Trades"
      description="Latest insider trading data, insider ownership, and transaction statistics."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Insider trades endpoints provide mandatory disclosures of corporate insider transactions including purchases, sales, and ownership statistics for compliance and analysis.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Latest Insider Trading</li>
              <li>Search Insider Trades</li>
              <li>Insider Trades by Name</li>
              <li>All Insider Transaction Types</li>
              <li>Insider Trade Statistics</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Compliance monitoring</li>
              <li>Insider sentiment</li>
              <li>Ownership tracking</li>
              <li>Risk management</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
