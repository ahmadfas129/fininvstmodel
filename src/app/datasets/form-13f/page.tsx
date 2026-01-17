import PageShell from "@/components/site/PageShell";

export default function Form13FPage() {
  return (
    <PageShell
      title="Form 13F"
      description="Access institutional 13F filings, holdings data, and institutional ownership information."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Form 13F provides quarterly filings from institutional investment managers disclosing their equity holdings. Includes position sizes, values, and holder analytics.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>13F Filings</li>
              <li>Holder Performance</li>
              <li>Industry Breakdown</li>
              <li>Positions Summary</li>
              <li>Filings by Date</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Institutional flow analysis</li>
              <li>Ownership tracking</li>
              <li>Investment ideas</li>
              <li>Compliance monitoring</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
