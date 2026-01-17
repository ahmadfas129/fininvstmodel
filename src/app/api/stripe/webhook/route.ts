import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-11-17.clover",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId;
    const planId = session.metadata?.planId;

    if (userId && planId) {
      // Create subscription record (you could create a Subscription model in Prisma)
      await prisma.adminLog.create({
        data: {
          adminId: userId,
          action: "SUBSCRIPTION_COMPLETED",
          metadata: { planId, stripeSessionId: session.id },
        },
      });

      // TODO: Update user's subscription status in database
      // await prisma.user.update({
      //   where: { id: userId },
      //   data: { subscriptionPlan: planId, subscriptionStatus: "ACTIVE" },
      // });
    }
  }

  return NextResponse.json({ received: true });
}
