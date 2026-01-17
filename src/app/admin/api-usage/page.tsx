"use client";

import { useQuery } from "@tanstack/react-query";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type UsageGroup = {
  endpoint: string;
  method: string;
  statusCode: number;
  _count: number;
};

type Daily = { date: string; count: number };

type TopUser = { userId: string | null; count: number; email: string };

type ApiResponse = {
  usage: UsageGroup[];
  daily: Daily[];
  topUsers: TopUser[];
};

export default function AdminApiUsagePage() {
  const { data, isLoading, error } = useQuery<ApiResponse>({
    queryKey: ["admin-api-usage"],
    queryFn: async () => {
      const res = await fetch("/api/admin/api-usage?days=30");
      if (!res.ok) throw new Error("Failed to load");
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-64 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/40 dark:bg-red-950/30 dark:text-red-200">
        {(error as Error).message}
      </div>
    );
  }

  const { usage, daily, topUsers } = data!;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">API Usage Overview (Last 30 Days)</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Endpoint calls, daily volume, and top users.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <div className="mb-3 text-sm font-semibold">Daily Requests</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <div className="mb-3 text-sm font-semibold">Top Endpoints</div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={usage.slice(0, 8).map((u) => ({
                  endpoint: u.endpoint.replace("/api/fmp/", ""),
                  count: u._count,
                }))}
                layout="horizontal"
                margin={{ left: 100, right: 20, top: 10, bottom: 10 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" tick={{ fontSize: 12 }} />
                <YAxis type="category" dataKey="endpoint" tick={{ fontSize: 12 }} width={90} />
                <Tooltip />
                <Bar dataKey="count" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
        <div className="mb-3 text-sm font-semibold">Top Users (Last 30 Days)</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <th className="px-2 py-1 text-left font-medium">Email</th>
                <th className="px-2 py-1 text-left font-medium">Requests</th>
              </tr>
            </thead>
            <tbody>
              {topUsers.map((u, i) => (
                <tr key={i} className="border-b border-zinc-100 dark:border-zinc-800">
                  <td className="px-2 py-1">{u.email}</td>
                  <td className="px-2 py-1">{u.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
