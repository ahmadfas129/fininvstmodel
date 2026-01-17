import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { fmpGet } from "@/lib/fmp";
import { logApiUsage } from "@/lib/api-usage";

type FmpHistoricalResponse = {
  symbol: string;
  historical: Array<{
    date: string;
    close: number;
  }>;
};

export async function GET(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get("symbol")?.trim();
  const timeseriesRaw = req.nextUrl.searchParams.get("timeseries")?.trim();
  const timeseries = timeseriesRaw ? Number(timeseriesRaw) : 90;

  if (!symbol) {
    return NextResponse.json({ error: "Missing symbol" }, { status: 400 });
  }

  let statusCode: number | null = null;

  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    const userId = (token as any)?.id as string | undefined;

    const data = await fmpGet<FmpHistoricalResponse>(
      `/historical-price-full/${encodeURIComponent(symbol)}`,
      { timeseries },
      { revalidateSeconds: 60 }
    );

    const prices = (data.historical ?? [])
      .slice()
      .reverse()
      .map((p) => ({ date: p.date, close: p.close }));

    statusCode = 200;

    await logApiUsage({
      userId,
      endpoint: "/api/fmp/historical-price",
      method: "GET",
      statusCode,
    });

    return NextResponse.json({ symbol: data.symbol, prices });
  } catch (e) {
    statusCode = 500;

    await logApiUsage({
      endpoint: "/api/fmp/historical-price",
      method: "GET",
      statusCode,
    });

    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Failed to fetch" },
      { status: 500 }
    );
  }
}
