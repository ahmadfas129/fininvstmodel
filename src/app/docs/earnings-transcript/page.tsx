import PageShell from "@/components/site/PageShell";

export default function EarningsTranscriptPage() {
  return (
    <PageShell
      title="Earnings Transcript"
      description="Earnings call transcripts and audio recordings for public companies."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Earnings transcript endpoints provide verbatim transcripts of quarterly earnings conference calls including management commentary, Q&A sessions, and forward-looking statements.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Latest Earnings Transcripts</li>
              <li>Earnings Transcript by Symbol</li>
              <li>Transcripts Dates by Symbol</li>
              <li>Available Transcript Symbols</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Fundamental research</li>
              <li>Sentiment analysis</li>
              <li>Management insights</li>
              <li>Guidance tracking</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
