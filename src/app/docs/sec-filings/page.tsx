import PageShell from "@/components/site/PageShell";

export default function SECFilingsPage() {
  return (
    <PageShell
      title="SEC Filings"
      description="Latest SEC filings including 8-K, 10-K, 10-Q, and other forms."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            SEC filings endpoints provide access to company filings including 8-K, 10-K, 10-Q, and other regulatory forms with search and filtering capabilities.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Latest 8-K Filings</li>
              <li>Latest SEC Filings</li>
              <li>SEC Filings by Form Type</li>
              <li>SEC Filings by Symbol</li>
              <li>SEC Company Full Profile</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Compliance monitoring</li>
              <li>Fundamental research</li>
              <li>Risk assessment</li>
              <li>Regulatory analysis</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
