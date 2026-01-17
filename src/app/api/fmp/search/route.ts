import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { fmpSearch } from "@/lib/fmp";
import { logApiUsage } from "@/lib/api-usage";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim();

  if (!q) {
    return NextResponse.json({ error: "Missing query" }, { status: 400 });
  }

  let statusCode: number | null = null;

  try {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    const userId = (token as any)?.id as string | undefined;

    const results = await fmpSearch(q, 10);
    statusCode = 200;

    await logApiUsage({
      userId,
      endpoint: "/api/fmp/search",
      method: "GET",
      statusCode,
    });

    return NextResponse.json({ results });
  } catch (e) {
    statusCode = 500;

    await logApiUsage({
      endpoint: "/api/fmp/search",
      method: "GET",
      statusCode,
    });

    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Failed to fetch" },
      { status: 500 }
    );
  }
}
