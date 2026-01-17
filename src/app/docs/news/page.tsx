import PageShell from "@/components/site/PageShell";

export default function NewsPage() {
  return (
    <PageShell
      title="News"
      description="Financial news, press releases, stock-specific news, and market sentiment data."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            News endpoints provide financial news articles, press releases, and market updates. Supports general news, stock-specific news, crypto news, and forex news with search capabilities.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>General News</li>
              <li>Stock News</li>
              <li>Crypto News</li>
              <li>Forex News</li>
              <li>Press Releases</li>
              <li>News Search</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>News aggregators</li>
              <li>Sentiment analysis</li>
              <li>Event-driven trading</li>
              <li>Market monitoring</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
