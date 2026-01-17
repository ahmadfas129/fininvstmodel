import PageShell from "@/components/site/PageShell";

export default function SenatePage() {
  return (
    <PageShell
      title="Senate"
      description="Senate financial disclosures and trading activity for transparency and compliance."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Senate endpoints provide financial disclosures and trading activity from U.S. Senate members including transaction details and holdings for transparency analysis.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Latest Senate Disclosures</li>
              <li>Senate Trading Activity</li>
              <li>Senate Trades by Name</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Political finance tracking</li>
              <li>Compliance monitoring</li>
              <li>Transparency analysis</li>
              <li>Risk assessment</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
