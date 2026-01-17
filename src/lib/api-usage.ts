import { prisma } from "@/lib/prisma";

export async function logApiUsage(input: {
  userId?: string | null;
  endpoint: string;
  method: string;
  statusCode?: number | null;
}) {
  try {
    await prisma.apiUsage.create({
      data: {
        userId: input.userId ?? null,
        endpoint: input.endpoint,
        method: input.method,
        statusCode: input.statusCode ?? null,
      },
    });
  } catch {
    return;
  }
}
