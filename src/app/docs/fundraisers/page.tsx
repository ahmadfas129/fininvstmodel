import PageShell from "@/components/site/PageShell";

export default function FundraisersPage() {
  return (
    <PageShell
      title="Fundraisers"
      description="Crowdfunding campaigns and equity offering data for startup and growth companies."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Fundraisers endpoints provide data on crowdfunding campaigns and equity offerings including funding amounts, investor details, and company information for startup analysis.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Latest Crowdfunding Campaigns</li>
              <li>Crowdfunding Campaign Search</li>
              <li>Equity Offering Updates</li>
              <li>Equity Offering Search</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Startup analysis</li>
              <li>Investor tracking</li>
              <li>Market research</li>
              <li>Funding trends</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
