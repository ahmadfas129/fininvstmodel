import PageShell from "@/components/site/PageShell";

export default function TechnicalIndicatorsPage() {
  return (
    <PageShell
      title="Technical Indicators"
      description="Moving averages, RSI, MACD, and other technical analysis indicators."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Technical indicators endpoints provide calculated technical analysis values including moving averages, RSI, MACD, Bollinger Bands, and other popular indicators for technical trading strategies.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Simple Moving Average</li>
              <li>Exponential Moving Average</li>
              <li>Relative Strength Index</li>
              <li>MACD</li>
              <li>Bollinger Bands</li>
              <li>Williams %R</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Algorithmic trading</li>
              <li>Technical analysis</li>
              <li>Signal generation</li>
              <li>Risk management</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
