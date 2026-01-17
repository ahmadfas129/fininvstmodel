export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl grid-cols-1 gap-6 px-4 py-8 md:grid-cols-12">
      <aside className="md:col-span-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-zinc-950">
          <div className="text-sm font-semibold">Admin</div>
          <nav className="mt-4 grid gap-2 text-sm">
            <a className="text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white" href="/admin">
              Dashboard
            </a>
            <a className="text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white" href="/admin/users">
              Users
            </a>
            <a className="text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white" href="/admin/blog">
              Blog
            </a>
            <a className="text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white" href="/admin/pages">
              Pages
            </a>
            <a className="text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white" href="/admin/pricing">
              Pricing
            </a>
            <a className="text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white" href="/admin/translations">
              Translations
            </a>
            <a className="text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white" href="/admin/api-usage">
              API Usage
            </a>
          </nav>
        </div>
      </aside>

      <section className="md:col-span-9">{children}</section>
    </div>
  );
}
