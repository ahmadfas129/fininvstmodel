import PageShell from "@/components/site/PageShell";

export default function InsiderCongressionalTradingPage() {
  return (
    <PageShell
      title="Insider & Congressional Trading"
      description="Access insider trading data and congressional financial disclosures for transparency and compliance."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Insider and congressional trading data provides transparency through mandatory disclosures of corporate insider trades and congressional financial transactions. Includes purchase/sale details and holdings.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Latest Insider Trades</li>
              <li>Insider Trading by Name</li>
              <li>Senate Disclosures</li>
              <li>House Disclosures</li>
              <li>Trading Statistics</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Compliance monitoring</li>
              <li>Insider sentiment</li>
              <li>Political finance tracking</li>
              <li>Risk management</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
