import PageShell from "@/components/site/PageShell";

export default function MarketHoursPage() {
  return (
    <PageShell
      title="Market Hours"
      description="Global exchange market hours, holidays, and trading schedules."
    >
      <div className="space-y-6">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h2 className="mb-2 text-lg font-semibold">Overview</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            Market hours endpoints provide trading schedules for global exchanges including opening/closing times, holidays, and market status information.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Endpoints</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Global Exchange Market Hours</li>
              <li>Holidays by Exchange</li>
              <li>All Exchange Market Hours</li>
            </ul>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-2 font-semibold">Use Cases</h3>
            <ul className="list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-300 pl-4">
              <li>Trading scheduling</li>
              <li>Global coordination</li>
              <li>Holiday planning</li>
              <li>Market monitoring</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
