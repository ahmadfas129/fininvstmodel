"use client";

import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useQuery } from "@tanstack/react-query";

type PricePoint = { date: string; close: number };

type ApiResponse = {
  symbol: string;
  prices: PricePoint[];
};

export default function StockPriceChart({ symbol }: { symbol: string }) {
  const query = useQuery({
    queryKey: ["fmp-historical-price", symbol],
    queryFn: async () => {
      const res = await fetch(
        `/api/fmp/historical-price?symbol=${encodeURIComponent(symbol)}&timeseries=120`
      );
      const data = (await res.json().catch(() => null)) as any;
      if (!res.ok) {
        throw new Error(data?.error || "Failed to load chart");
      }
      return data as ApiResponse;
    },
  });

  if (query.isLoading) {
    return (
      <div className="h-72 animate-pulse rounded-xl border border-zinc-200 bg-white dark:border-zinc-900 dark:bg-black" />
    );
  }

  if (query.isError) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
        {(query.error as Error).message}
      </div>
    );
  }

  const points = query.data?.prices ?? [];

  if (points.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-600 dark:border-zinc-900 dark:bg-black dark:text-zinc-300">
        No chart data.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-sm font-semibold">Price chart</div>
        <div className="text-xs text-zinc-500">Last 120 days</div>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ left: 8, right: 8, top: 10, bottom: 0 }}>
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
              interval="preserveStartEnd"
              minTickGap={24}
            />
            <YAxis
              tick={{ fontSize: 12 }}
              width={56}
              domain={[(min: number) => Math.floor(min * 0.98), (max: number) => Math.ceil(max * 1.02)]}
            />
            <Tooltip
              formatter={(value) => {
                const n = typeof value === "number" ? value : Number(value);
                if (!Number.isFinite(n)) return String(value);
                return `$${n.toFixed(2)}`;
              }}
              labelFormatter={(label) => `Date: ${label}`}
            />
            <Line
              type="monotone"
              dataKey="close"
              stroke="#10b981"
              strokeWidth={2}
              dot={false}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
