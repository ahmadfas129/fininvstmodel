import PageShell from "@/components/site/PageShell";
import { fmpCompanyProfile, fmpQuote } from "@/lib/fmp";
import StockPriceChart from "@/components/stock/StockPriceChart";

export default async function StockSymbolPage({
  params,
}: {
  params: { symbol: string };
}) {
  const { symbol } = params;

  let quote: Awaited<ReturnType<typeof fmpQuote>> = null;
  let profile: Awaited<ReturnType<typeof fmpCompanyProfile>> = null;
  let error: string | null = null;

  try {
    quote = await fmpQuote(symbol);
    profile = await fmpCompanyProfile(symbol);
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load";
  }

  const name = profile?.companyName || quote?.name || symbol.toUpperCase();

  return (
    <PageShell
      title={`${name} (${symbol.toUpperCase()})`}
      description={
        error
          ? `Unable to load data: ${error}`
          : "Live quote and company profile loaded from Financial Modeling Prep."
      }
    >
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <div className="text-xs font-medium text-zinc-500">Price</div>
          <div className="mt-1 text-2xl font-semibold">
            {quote?.price != null ? `$${quote.price}` : "—"}
          </div>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            {quote?.change != null && quote?.changesPercentage != null
              ? `${quote.change >= 0 ? "+" : ""}${quote.change} (${quote.changesPercentage}%)`
              : ""}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <div className="text-xs font-medium text-zinc-500">Market Cap</div>
          <div className="mt-1 text-2xl font-semibold">
            {quote?.marketCap != null ? quote.marketCap.toLocaleString() : "—"}
          </div>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Volume: {quote?.volume != null ? quote.volume.toLocaleString() : "—"}
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <div className="text-xs font-medium text-zinc-500">Exchange</div>
          <div className="mt-1 text-2xl font-semibold">
            {profile?.exchangeShortName || "—"}
          </div>
          <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
            Currency: {profile?.currency || "—"}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
        <div className="text-sm font-semibold">About</div>
        <div className="mt-2 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
          {profile?.description || "Company description will appear here."}
        </div>
      </div>

      <div className="mt-6">
        <StockPriceChart symbol={symbol.toUpperCase()} />
      </div>
    </PageShell>
  );
}
