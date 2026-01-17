import { getServerAuthSession } from "@/lib/server-session";

export default async function AdminPage() {
  const session = await getServerAuthSession();
  const role = (session?.user as any)?.role;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-900 dark:bg-zinc-950">
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
          Admin-only area. Your role: <span className="font-semibold">{role}</span>
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { href: "/admin/users", title: "User management", desc: "View and manage users" },
          { href: "/admin/blog", title: "Blog", desc: "Create and publish blog posts" },
          { href: "/admin/pages", title: "Page content", desc: "Manage static page content" },
          { href: "/admin/pricing", title: "Pricing plans", desc: "Manage pricing tiers" },
          { href: "/admin/translations", title: "Translations", desc: "Manage i18n strings" },
          { href: "/admin/api-usage", title: "API usage", desc: "Track API usage and status" },
        ].map((c) => (
          <a
            key={c.href}
            href={c.href}
            className="rounded-2xl border border-zinc-200 bg-white p-5 hover:bg-zinc-50 dark:border-zinc-900 dark:bg-zinc-950 dark:hover:bg-zinc-900"
          >
            <div className="text-sm font-semibold">{c.title}</div>
            <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
              {c.desc}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
