import Image from "next/image";
import PageShell from "@/components/site/PageShell";

export default function QuickStartPage() {
  return (
    <PageShell
      title="Quick Start"
      description="Get started with the FinInvstModel API in minutes. Learn authentication, making requests, and best practices."
    >
      <div className="space-y-6">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-900 dark:bg-zinc-950">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 dark:from-blue-500/20 dark:to-emerald-500/20" />
          <div className="aspect-video bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center">
            <div className="text-center text-white p-8">
              <svg className="w-20 h-20 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <h1 className="text-4xl font-bold text-white sm:text-5xl">
                Quick Start Guide
              </h1>
              <p className="mt-4 text-lg text-white/90">
                Get up and running with our financial data API in minutes
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-900 dark:bg-black">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900">
                <svg className="h-5 w-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold">1. Get Your API Key</h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-4">
              Sign up for a free account to get your API key. Free tier includes 250 calls per day with access to end-of-day historical data.
            </p>
            <div className="aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-900 dark:bg-black">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-green-100 p-2 dark:bg-green-900">
                <svg className="h-5 w-5 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold">2. Make Your First Request</h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-4">
              Start making API calls to fetch real-time market data, historical prices, and more.
            </p>
            <div className="overflow-x-auto rounded-lg bg-zinc-100 p-3 dark:bg-zinc-900">
              <pre className="text-xs">
                <code>
{`curl "https://api.fininvstmodel.com/v3/quote/AAPL?apikey=YOUR_API_KEY"`}
                </code>
              </pre>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-900 dark:bg-black">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900">
                <svg className="h-5 w-5 text-purple-600 dark:text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold">3. Explore Endpoints</h2>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-4">
              Browse our comprehensive API documentation for real-time data, historical prices, financial statements, and more. Use the API Viewer to test endpoints directly.
            </p>
            <div className="aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
              <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-900 dark:bg-black">
            <div className="flex items-center gap-3 mb-4">
              <div className="rounded-lg bg-amber-100 p-2 dark:bg-amber-900">
                <svg className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h2 className="text-lg font-semibold">Best Practices</h2>
            </div>
            <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">•</span>
                <span>Cache responses to reduce API calls</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">•</span>
                <span>Handle rate limits gracefully</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">•</span>
                <span>Use appropriate time intervals</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">•</span>
                <span>Validate API responses</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 mt-0.5">•</span>
                <span>Monitor your usage dashboard</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
