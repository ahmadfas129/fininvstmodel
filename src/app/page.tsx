import Image from "next/image";

function symbolHref(symbolRaw: string) {
  const symbol = symbolRaw.toUpperCase();

  const isForex = /^[A-Z]{6}$/.test(symbol);
  if (isForex) return `/forex/${symbol}`;

  const isCrypto = symbol.includes("USD") && symbol.length > 5;
  if (isCrypto) return `/crypto/${symbol}`;

  return `/stock/${symbol}`;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Real-time markets, fundamentals, and news
            </div>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Financial data platform for stocks, crypto, and forex
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
              Browse company fundamentals, financial statements, market movers,
              economic events, and developer-friendly APIs.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href="/pricing"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-zinc-900 px-5 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                View Pricing
              </a>
              <a
                href="/docs"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900"
              >
                Explore API Docs
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-900 dark:bg-zinc-950">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 dark:from-blue-500/20 dark:to-emerald-500/20" />
              <div className="aspect-video bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <svg className="w-16 h-16 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <div className="text-xl font-semibold">Real-time Market Data</div>
                  <div className="text-sm opacity-90 mt-2">Access 150+ financial data endpoints</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-14">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-xl font-semibold">Explore</h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                Jump into markets, fundamentals, calendars, and news.
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/stock/AAPL", title: "Stocks", desc: "Quotes, profiles, movers", color: "from-blue-500 to-blue-600" },
              { href: "/crypto/BTCUSD", title: "Crypto", desc: "Coins, pairs, charts", color: "from-purple-500 to-purple-600" },
              { href: "/forex/EURUSD", title: "Forex", desc: "Major & minor pairs", color: "from-green-500 to-green-600" },
              { href: "/datasets/financial-statements", title: "Financial Statements", desc: "Income, balance sheet, cash flow", color: "from-orange-500 to-orange-600" },
              { href: "/datasets/market-calendar", title: "Earnings Calendar", desc: "Upcoming reports", color: "from-pink-500 to-pink-600" },
              { href: "/datasets/economics-data", title: "Economic Calendar", desc: "Macro events", color: "from-indigo-500 to-indigo-600" },
              { href: "/docs/news", title: "Market News", desc: "Headlines and sentiment", color: "from-red-500 to-red-600" },
              { href: "/blog", title: "Blog", desc: "Guides & updates", color: "from-teal-500 to-teal-600" },
            ].map((c) => (
              <a
                key={c.href}
                href={c.href}
                className="group rounded-2xl border border-zinc-200 bg-white overflow-hidden hover:bg-zinc-50 dark:border-zinc-900 dark:bg-zinc-950 dark:hover:bg-zinc-900"
              >
                <div className={`aspect-video bg-gradient-to-br ${c.color} flex items-center justify-center`}>
                  <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div className="p-5">
                  <div className="text-sm font-semibold">{c.title}</div>
                  <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                    {c.desc}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
