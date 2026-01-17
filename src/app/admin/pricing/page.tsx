"use client";

import { useQuery } from "@tanstack/react-query";

type PricingPlan = {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number | null;
  features: any;
  isActive: boolean;
  createdAt: string;
};

export default function AdminPricingPage() {
  const { data, isLoading, error } = useQuery<{ plans: PricingPlan[] }>({
    queryKey: ["admin-pricing"],
    queryFn: async () => {
      const res = await fetch("/api/admin/pricing");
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

  const { plans } = data!;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Pricing Plans</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Manage subscription plans.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
        <div className="mb-3 text-sm font-semibold">All Plans</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <th className="px-2 py-1 text-left font-medium">Name</th>
                <th className="px-2 py-1 text-left font-medium">Monthly</th>
                <th className="px-2 py-1 text-left font-medium">Yearly</th>
                <th className="px-2 py-1 text-left font-medium">Active</th>
                <th className="px-2 py-1 text-left font-medium">Created</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((p) => (
                <tr key={p.id} className="border-b border-zinc-100 dark:border-zinc-800">
                  <td className="px-2 py-1">{p.name}</td>
                  <td className="px-2 py-1">${p.priceMonthly}</td>
                  <td className="px-2 py-1">{p.priceYearly ? `$${p.priceYearly}` : "—"}</td>
                  <td className="px-2 py-1">{p.isActive ? "Yes" : "No"}</td>
                  <td className="px-2 py-1">{new Date(p.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
