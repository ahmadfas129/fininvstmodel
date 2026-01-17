import PageShell from "@/components/site/PageShell";

export default function AnalystPage() {
  return (
    <PageShell
      title="Analyst"
      description="Analyst ratings, price targets, earnings estimates, and recommendations."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Analyst endpoints provide professional analyst ratings, price targets, earnings estimates, and buy/sell/hold recommendations from financial analysts.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Financial Estimates</li>
              <li>Ratings Snapshot</li>
              <li>Historical Ratings</li>
              <li>Price Target Summary</li>
              <li>Stock Grades</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Investment research</li>
              <li>Sentiment analysis</li>
              <li>Price target modeling</li>
              <li>Consensus tracking</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
