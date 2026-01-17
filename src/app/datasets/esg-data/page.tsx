import PageShell from "@/components/site/PageShell";

export default function ESGDataPage() {
  return (
    <PageShell
      title="ESG Data"
      description="Access environmental, social, and governance (ESG) ratings and sustainability data for public companies."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            ESG data provides environmental, social, and governance metrics for companies. Includes sustainability scores, carbon emissions, diversity metrics, and governance practices.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>ESG Ratings</li>
              <li>ESG Search</li>
              <li>ESG Benchmark</li>
              <li>Sustainability Metrics</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Sustainable investing</li>
              <li>Risk assessment</li>
              <li>Compliance reporting</li>
              <li>Impact measurement</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
