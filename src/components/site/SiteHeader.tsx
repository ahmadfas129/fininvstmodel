"use client";

import { useMemo, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import ThemeToggle from "@/components/theme/ThemeToggle";
import GlobalSearch from "@/components/site/GlobalSearch";

const languages = [
  "EN",
  "ES",
  "FR",
  "DE",
  "AR",
  "ZH",
  "JA",
  "KO",
  "HI",
  "UR",
  "PT",
  "RU",
  "IT",
  "TR",
  "ID",
  "TH",
  "VI",
  "BN",
  "FA",
  "MS",
];

export default function SiteHeader() {
  const { data } = useSession();
  const role = (data?.user as any)?.role as string | undefined;
  const isAdmin = role === "ADMIN";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [language, setLanguage] = useState("EN");

  const links = useMemo(
    () => [
      {
        label: "Datasets",
        items: [
          { href: "/datasets/real-time-market-data", label: "Real-time Market Data" },
          { href: "/datasets/historical-market-data", label: "Historical Market Data" },
          { href: "/datasets/financial-statements", label: "Financial Statements" },
          { href: "/datasets/index-market-data", label: "Index Market Data" },
          { href: "/datasets/economics-data", label: "Economics Data" },
          { href: "/datasets/company-profile", label: "Company Profile" },
          { href: "/datasets/analyst-estimates-price-target", label: "Analyst Estimates & Price Target" },
          { href: "/datasets/earnings-call-transcripts", label: "Earnings Call Transcripts" },
          { href: "/datasets/search-directory", label: "Search & Directory" },
          { href: "/datasets/market-calendar", label: "Market Calendar" },
          { href: "/datasets/form-13f", label: "Form 13F" },
          { href: "/datasets/advanced-market-metrics", label: "Advanced Market Metrics" },
          { href: "/datasets/crypto-data", label: "Crypto Data" },
          { href: "/datasets/forex-market-data", label: "Forex Market Data" },
          { href: "/datasets/commodity-market-data", label: "Commodity Market Data" },
          { href: "/datasets/insider-congressional-trading", label: "Insider & Congressional Trading" },
          { href: "/datasets/esg-data", label: "ESG Data" },
        ],
      },
      {
        label: "Documentation",
        items: [
          { href: "/docs/quick-start", label: "Quick Start" },
          { href: "/docs/api-viewer", label: "API Viewer" },
          { href: "/docs/company-search", label: "Company Search" },
          { href: "/docs/stock-directory", label: "Stock Directory" },
          { href: "/docs/company-information", label: "Company Information" },
          { href: "/docs/quote", label: "Quote" },
          { href: "/docs/financial-statements", label: "Financial Statements" },
          { href: "/docs/charts", label: "Charts" },
          { href: "/docs/economics", label: "Economics" },
          { href: "/docs/earnings-dividends-splits", label: "Earnings, Dividends, Splits" },
          { href: "/docs/earnings-transcript", label: "Earnings Transcript" },
          { href: "/docs/news", label: "News" },
          { href: "/docs/form-13f", label: "Form 13F" },
          { href: "/docs/analyst", label: "Analyst" },
          { href: "/docs/market-performance", label: "Market Performance" },
          { href: "/docs/technical-indicators", label: "Technical Indicators" },
          { href: "/docs/etf-mutual-funds", label: "ETF & Mutual Funds" },
          { href: "/docs/sec-filings", label: "SEC Filings" },
          { href: "/docs/insider-trades", label: "Insider Trades" },
          { href: "/docs/indexes", label: "Indexes" },
          { href: "/docs/market-hours", label: "Market Hours" },
          { href: "/docs/commodity", label: "Commodity" },
          { href: "/docs/discounted-cash-flow", label: "Discounted Cash Flow" },
          { href: "/docs/forex", label: "Forex" },
          { href: "/docs/crypto", label: "Crypto" },
          { href: "/docs/senate", label: "Senate" },
          { href: "/docs/esg", label: "ESG" },
          { href: "/docs/commitment-of-traders", label: "Commitment Of Traders" },
          { href: "/docs/fundraisers", label: "Fundraisers" },
          { href: "/docs/bulk", label: "Bulk" },
        ],
      },
      { href: "/pricing", label: "Pricing" },
    ],
    []
  );

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-900 dark:bg-black/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <a href="/" className="text-sm font-semibold tracking-tight">
            FinInvstModel
          </a>
          <nav className="hidden items-center gap-4 md:flex">
            {links.map((l) =>
              "items" in l ? (
                <div key={l.label} className="relative group">
                  <button className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white">
                    {l.label}
                  </button>
                  <div className="absolute left-0 top-full hidden w-80 rounded-lg border border-zinc-200 bg-white p-4 shadow-lg group-hover:block dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="grid grid-cols-2 gap-4">
                      {l.items?.map((sub) => (
                        <a
                          key={sub.href}
                          href={sub.href}
                          className="block rounded px-2 py-1 text-xs text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
                >
                  {l.label}
                </a>
              )
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <GlobalSearch className="w-72" />
          </div>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="hidden rounded-md border border-zinc-200 bg-white px-2 py-1.5 text-xs font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 md:block"
            aria-label="Language selector"
          >
            {languages.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>

          <ThemeToggle />

          {isAdmin ? (
            <a
              href="/admin"
              className="hidden rounded-md bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 md:inline-flex"
            >
              Admin
            </a>
          ) : null}

          {data?.user ? (
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="hidden rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 md:inline-flex"
            >
              Logout
            </button>
          ) : (
            <a
              href="/login"
              className="hidden rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-900 md:inline-flex"
            >
              Login
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 md:hidden"
            aria-expanded={mobileOpen}
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-zinc-200 bg-white px-4 py-3 dark:border-zinc-900 dark:bg-black md:hidden">
          <div className="mb-3">
            <GlobalSearch />
          </div>
          <div className="grid grid-cols-1 gap-2">
            {links.map((l) =>
              "items" in l ? (
                <div key={l.label}>
                  <div className="rounded-md border border-zinc-200 px-3 py-2 text-sm font-medium text-zinc-900 dark:border-zinc-800 dark:text-zinc-100">
                    {l.label}
                  </div>
                  <div className="ml-2 mt-1 grid grid-cols-2 gap-1">
                    {l.items?.map((sub) => (
                      <a
                        key={sub.href}
                        href={sub.href}
                        className="rounded border border-transparent px-2 py-1 text-xs text-zinc-700 hover:border-zinc-200 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800"
                      >
                        {sub.label}
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-200"
                >
                  {l.label}
                </a>
              )
            )}
            <a
              href={data?.user ? "/" : "/login"}
              className="rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-200"
            >
              {data?.user ? "Account" : "Login"}
            </a>
            {isAdmin ? (
              <a
                href="/admin"
                className="rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-700 dark:border-zinc-800 dark:text-zinc-200"
              >
                Admin
              </a>
            ) : null}
          </div>

          <div className="mt-3">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
              aria-label="Language selector"
            >
              {languages.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}
    </header>
  );
}
