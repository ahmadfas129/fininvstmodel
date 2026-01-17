type FmpQueryParams = Record<string, string | number | boolean | null | undefined>;

const BASE_URL = "https://financialmodelingprep.com/api/v3";

function toSearchParams(params: FmpQueryParams) {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue;
    sp.set(k, String(v));
  }
  return sp;
}

export async function fmpGet<T>(
  path: string,
  params: FmpQueryParams,
  options?: {
    revalidateSeconds?: number;
    signal?: AbortSignal;
  }
): Promise<T> {
  const apiKey = process.env.FMP_API_KEY;
  if (!apiKey) {
    throw new Error("FMP_API_KEY is not configured");
  }

  const sp = toSearchParams({ ...params, apikey: apiKey });
  const url = `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}?${sp.toString()}`;

  const res = await fetch(url, {
    method: "GET",
    signal: options?.signal,
    next: {
      revalidate: options?.revalidateSeconds ?? 30,
    },
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`FMP request failed (${res.status}): ${text || res.statusText}`);
  }

  return (await res.json()) as T;
}

export type FmpSearchResult = {
  symbol: string;
  name: string;
  currency?: string;
  exchangeShortName?: string;
  stockExchange?: string;
  exchange?: string;
  type?: string;
};

export type FmpQuote = {
  symbol: string;
  name?: string;
  price?: number;
  changesPercentage?: number;
  change?: number;
  dayLow?: number;
  dayHigh?: number;
  yearHigh?: number;
  yearLow?: number;
  marketCap?: number;
  volume?: number;
  avgVolume?: number;
  open?: number;
  previousClose?: number;
  eps?: number;
  pe?: number;
  timestamp?: number;
  exchangeShortName?: string;
  currency?: string;
};

export type FmpCompanyProfile = {
  symbol: string;
  companyName?: string;
  image?: string;
  website?: string;
  industry?: string;
  sector?: string;
  description?: string;
  ceo?: string;
  country?: string;
  exchangeShortName?: string;
  currency?: string;
};

export async function fmpSearch(query: string, limit = 10) {
  return fmpGet<FmpSearchResult[]>(
    "/search",
    {
      query,
      limit,
    },
    { revalidateSeconds: 10 }
  );
}

export async function fmpQuote(symbol: string) {
  const data = await fmpGet<FmpQuote[]>(
    `/quote/${encodeURIComponent(symbol)}`,
    {},
    { revalidateSeconds: 10 }
  );
  return data.length > 0 ? data[0] : null;
}

export async function fmpCompanyProfile(symbol: string) {
  const data = await fmpGet<FmpCompanyProfile[]>(
    `/profile/${encodeURIComponent(symbol)}`,
    {},
    { revalidateSeconds: 60 }
  );
  return data.length > 0 ? data[0] : null;
}

// Crypto quote (same shape as stock quote)
export async function fmpCryptoQuote(symbol: string) {
  const data = await fmpGet<FmpQuote[]>(
    `/quote/${encodeURIComponent(symbol)}`,
    {},
    { revalidateSeconds: 10 }
  );
  return data.length > 0 ? data[0] : null;
}

// Forex pair quote (same shape as stock quote)
export async function fmpForexQuote(pair: string) {
  const data = await fmpGet<FmpQuote[]>(
    `/quote/${encodeURIComponent(pair)}`,
    {},
    { revalidateSeconds: 10 }
  );
  return data.length > 0 ? data[0] : null;
}
