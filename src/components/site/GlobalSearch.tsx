"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

type SearchResult = {
  symbol: string;
  name: string;
  exchangeShortName?: string;
  type?: string;
};

function guessRoute(symbolRaw: string) {
  const symbol = symbolRaw.toUpperCase();

  const isForex = /^[A-Z]{6}$/.test(symbol);
  if (isForex) return `/forex/${symbol}`;

  const isCrypto = symbol.includes("USD") && symbol.length > 5;
  if (isCrypto) return `/crypto/${symbol}`;

  return `/stock/${symbol}`;
}

function useDebounced<T>(value: T, delayMs: number) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);

  return debounced;
}

export default function GlobalSearch({
  className,
}: {
  className?: string;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);

  const debounced = useDebounced(q.trim(), 250);

  const query = useQuery({
    queryKey: ["fmp-search", debounced],
    enabled: debounced.length >= 1,
    queryFn: async () => {
      const res = await fetch(`/api/fmp/search?q=${encodeURIComponent(debounced)}`);
      if (!res.ok) throw new Error("Search failed");
      const data = (await res.json()) as { results: SearchResult[] };
      return data.results;
    },
  });

  const results = useMemo(() => query.data ?? [], [query.data]);

  function go(symbol: string) {
    setOpen(false);
    router.push(guessRoute(symbol));
  }

  return (
    <div className={className}>
      <div className="relative">
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          placeholder="Search (AAPL, BTCUSD, EURUSD)"
          className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-zinc-900/10 dark:border-zinc-800 dark:bg-zinc-950"
          aria-label="Global search"
          role="combobox"
          aria-expanded={open}
          aria-controls="global-search-results"
        />

        {open && debounced.length >= 1 ? (
          <div
            id="global-search-results"
            className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-50 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-lg dark:border-zinc-800 dark:bg-zinc-950"
            role="listbox"
          >
            {query.isLoading ? (
              <div className="px-3 py-2 text-sm text-zinc-600 dark:text-zinc-300">
                Searching...
              </div>
            ) : query.isError ? (
              <div className="px-3 py-2 text-sm text-red-700 dark:text-red-200">
                Unable to search.
              </div>
            ) : results.length === 0 ? (
              <div className="px-3 py-2 text-sm text-zinc-600 dark:text-zinc-300">
                No results.
              </div>
            ) : (
              <div className="max-h-72 overflow-auto">
                {results.slice(0, 10).map((r) => (
                  <button
                    key={`${r.symbol}-${r.name}`}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => go(r.symbol)}
                    className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-zinc-50 dark:hover:bg-zinc-900"
                    role="option"
                  >
                    <span className="font-semibold">{r.symbol}</span>
                    <span className="ml-3 truncate text-zinc-600 dark:text-zinc-300">
                      {r.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
