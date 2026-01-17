import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (!token || token.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const url = new URL(req.url);
  const days = Number(url.searchParams.get("days")) || 30;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  const usage = await prisma.apiUsage.groupBy({
    by: ["endpoint", "method", "statusCode"],
    where: {
      createdAt: { gte: startDate },
    },
    _count: true,
    orderBy: {
      _count: { endpoint: "desc" },
    },
  });

  const daily = await prisma.apiUsage.groupBy({
    by: ["createdAt"],
    where: {
      createdAt: { gte: startDate },
    },
    _count: true,
    orderBy: {
      createdAt: "asc",
    },
  });

  const topUsers = await prisma.apiUsage.groupBy({
    by: ["userId"],
    where: {
      createdAt: { gte: startDate },
      userId: { not: null },
    },
    _count: true,
    orderBy: {
      _count: { userId: "desc" },
    },
    take: 10,
  });

  const userEmails = await prisma.user.findMany({
    where: {
      id: { in: topUsers.map((u) => u.userId!).filter(Boolean) },
    },
    select: { id: true, email: true },
  });

  const topUsersWithEmail = topUsers.map((u) => ({
    userId: u.userId,
    count: u._count,
    email: userEmails.find((e) => e.id === u.userId)?.email ?? "Unknown",
  }));

  return NextResponse.json({
    usage,
    daily: daily.map((d) => ({
      date: d.createdAt.toISOString().split("T")[0],
      count: d._count,
    })),
    topUsers: topUsersWithEmail,
  });
}
