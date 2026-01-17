import PageShell from "@/components/site/PageShell";

export default function CommitmentOfTradersPage() {
  return (
    <PageShell
      title="Commitment Of Traders"
      description="COT reports and analysis for futures market positioning."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Commitment of Traders (COT) endpoints provide weekly reports showing futures market positioning by commercial and non-commercial traders for market sentiment analysis.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>COT Report</li>
              <li>COT Analysis by Dates</li>
              <li>COT Report List</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Market sentiment</li>
              <li>Positioning analysis</li>
              <li>Contrarian indicators</li>
              <li>Futures trading</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
