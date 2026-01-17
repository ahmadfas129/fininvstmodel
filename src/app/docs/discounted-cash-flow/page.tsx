import PageShell from "@/components/site/PageShell";

export default function DiscountedCashFlowPage() {
  return (
    <PageShell
      title="Discounted Cash Flow"
      description="DCF valuations, custom DCF calculators, and cash flow analysis."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            DCF endpoints provide discounted cash flow valuations including pre-calculated DCF values and custom DCF calculators with configurable parameters.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>DCF Valuation</li>
              <li>Levered DCF</li>
              <li>Custom DCF Advanced</li>
              <li>Custom DCF Levered</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Valuation modeling</li>
              <li>Investment analysis</li>
              <li>Financial planning</li>
              <li>Risk assessment</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
