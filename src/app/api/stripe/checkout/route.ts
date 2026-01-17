import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { prisma } from "@/lib/prisma";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-11-17.clover",
});

const PLANS = {
  starter: { name: "Starter", amount: 9900, currency: "usd" }, // $99 in cents
  premium: { name: "Premium", amount: 19900, currency: "usd" }, // $199 in cents
};

export async function POST(req: NextRequest) {
  const { planId } = await req.json();

  if (!planId || !(planId in PLANS)) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const userId = token?.id as string | undefined;
  const userEmail = token?.email as string | undefined;

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: PLANS[planId as keyof typeof PLANS].currency,
            product_data: {
              name: PLANS[planId as keyof typeof PLANS].name,
              description: `${PLANS[planId as keyof typeof PLANS].name} monthly subscription`,
            },
            unit_amount: PLANS[planId as keyof typeof PLANS].amount,
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${process.env.NEXTAUTH_URL}/pricing?success=true`,
      cancel_url: `${process.env.NEXTAUTH_URL}/pricing?canceled=true`,
      customer_email: userEmail,
      metadata: {
        userId: userId || "",
        planId,
      },
    });

    // Log subscription attempt
    if (userId) {
      await prisma.adminLog.create({
        data: {
          adminId: userId,
          action: "SUBSCRIPTION_ATTEMPT",
          metadata: { planId },
        },
      });
    }

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (e) {
    console.error("Stripe checkout error:", e);
    return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
  }
}
