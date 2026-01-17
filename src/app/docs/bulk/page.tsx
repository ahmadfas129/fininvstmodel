import PageShell from "@/components/site/PageShell";

export default function BulkPage() {
  return (
    <PageShell
      title="Bulk"
      description="Bulk data endpoints for company profiles, ratings, DCF valuations, and financial metrics."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Bulk endpoints provide batch access to company profiles, ratings, DCF valuations, financial metrics, and other data for efficient processing of multiple securities.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Company Profile Bulk</li>
              <li>Stock Rating Bulk</li>
              <li>DCF Valuations Bulk</li>
              <li>Financial Scores Bulk</li>
              <li>Key Metrics TTM Bulk</li>
              <li>Earnings Surprises Bulk</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Batch processing</li>
              <li>Data warehousing</li>
              <li>Quantitative analysis</li>
              <li>Research automation</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
