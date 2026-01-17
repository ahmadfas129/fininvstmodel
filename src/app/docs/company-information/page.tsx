import PageShell from "@/components/site/PageShell";

export default function CompanyInformationPage() {
  return (
    <PageShell
      title="Company Information"
      description="Company profiles, executives, peers, market cap, and reference data."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Company information endpoints provide comprehensive reference data including profiles, executives, market cap, peers, and other essential company details.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Company Profile</li>
              <li>Executive Compensation</li>
              <li>Stock Peer Comparison</li>
              <li>Market Cap History</li>
              <li>Share Float Data</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Company screening</li>
              <li>Peer analysis</li>
              <li>Investment research</li>
              <li>Market cap calculations</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
