"use client";

import { useQuery } from "@tanstack/react-query";

type Translation = {
  id: string;
  key: string;
  locale: string;
  value: string;
  updatedAt: string;
};

export default function AdminTranslationsPage() {
  const { data, isLoading, error } = useQuery<{ translations: Translation[] }>({
    queryKey: ["admin-translations"],
    queryFn: async () => {
      const res = await fetch("/api/admin/translations");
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

  const { translations } = data!;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Translations</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Manage i18n translations.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
        <div className="mb-3 text-sm font-semibold">All Translations</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-700">
                <th className="px-2 py-1 text-left font-medium">Key</th>
                <th className="px-2 py-1 text-left font-medium">Locale</th>
                <th className="px-2 py-1 text-left font-medium">Value</th>
                <th className="px-2 py-1 text-left font-medium">Created</th>
              </tr>
            </thead>
            <tbody>
              {translations.map((t) => (
                <tr key={t.id} className="border-b border-zinc-100 dark:border-zinc-800">
                  <td className="px-2 py-1">{t.key}</td>
                  <td className="px-2 py-1">{t.locale}</td>
                  <td className="px-2 py-1 max-w-xs truncate">{t.value}</td>
                  <td className="px-2 py-1">{new Date(t.updatedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
