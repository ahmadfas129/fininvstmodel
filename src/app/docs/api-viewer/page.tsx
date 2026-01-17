"use client";

import { useState } from "react";

export default function APIViewerPage() {
  const [endpoint, setEndpoint] = useState("/quote/AAPL");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTest = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/fmp${endpoint}`);
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (e) {
      setResponse(`Error: ${e instanceof Error ? e.message : "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-2 text-xl font-semibold">API Viewer</h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Test FMP API endpoints directly in your browser. Enter an endpoint path and click Test to see the response.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium">Endpoint Path</label>
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            placeholder="/quote/AAPL"
            className="w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50"
          />
        </div>

        <button
          onClick={handleTest}
          disabled={loading}
          className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
        >
          {loading ? "Testing..." : "Test Endpoint"}
        </button>
      </div>

      {response && (
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
          <h3 className="mb-2 font-semibold">Response</h3>
          <div className="overflow-x-auto rounded-lg bg-zinc-100 p-3 dark:bg-zinc-900">
            <pre className="text-xs">{response}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
