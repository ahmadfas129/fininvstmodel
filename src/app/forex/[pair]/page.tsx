import PageShell from "@/components/site/PageShell";
import { fmpForexQuote } from "@/lib/fmp";
import StockPriceChart from "@/components/stock/StockPriceChart";

export default async function ForexPairPage({
  params,
}: {
  params: { pair: string };
}) {
  const { pair } = params;

  let quote: Awaited<ReturnType<typeof fmpForexQuote>> = null;
  let error: string | null = null;

  try {
    quote = await fmpForexQuote(pair);
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load";
  }

  const name = quote?.name || pair.toUpperCase();

  return (
    <PageShell
      title={`${name} (${pair.toUpperCase()})`}
      description={
        error
          ? `Unable to load data: ${error}`
          : "Live forex rate and chart loaded from Financial Modeling Prep."
      }
    >
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <div className="text-xs font-medium text-zinc-500">Rate</div>
          <div className="mt-1 text-2xl font-semibold">
            {quote?.price != null ? quote.price.toFixed(5) : "—"}
          </div>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            {quote?.change != null && quote?.changesPercentage != null
              ? `${quote.change >= 0 ? "+" : ""}${quote.change} (${quote.changesPercentage}%)`
              : ""}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <div className="text-xs font-medium text-zinc-500">Day Range</div>
          <div className="mt-1 text-2xl font-semibold">
            {quote?.dayLow != null && quote?.dayHigh != null
              ? `${quote.dayLow.toFixed(5)} - ${quote.dayHigh.toFixed(5)}`
              : "—"}
          </div>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Open: {quote?.open != null ? quote.open.toFixed(5) : "—"}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <div className="text-xs font-medium text-zinc-500">Exchange</div>
          <div className="mt-1 text-2xl font-semibold">
            {quote?.exchangeShortName || "—"}
          </div>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Currency: {quote?.currency || "—"}
          </div>
        </div>
      </div>

      <div className="mt-6">
        <StockPriceChart symbol={pair.toUpperCase()} />
      </div>
    </PageShell>
  );
}
