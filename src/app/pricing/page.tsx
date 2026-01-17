"use client";

import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { useState } from "react";
import Image from "next/image";
import PageShell from "@/components/site/PageShell";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<"starter" | "premium" | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleCheckout = async (planId: "starter" | "premium") => {
    setSelectedPlan(planId);
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId }),
      });

      const { sessionId, url, error } = await response.json();

      if (error) {
        setMessage(error);
        setLoading(false);
        return;
      }

      if (url) {
        window.location.href = url;
        return;
      }

      setMessage("Failed to create checkout session");
      setLoading(false);
    } catch (err) {
      setMessage("An unexpected error occurred");
      setLoading(false);
    }
  };

  // Handle URL params for success/canceled
  if (typeof window !== "undefined") {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("success") === "true") {
      return (
        <PageShell title="Payment Successful" description="Thank you for subscribing!">
          <div className="space-y-6">
            <div className="rounded-xl border border-green-200 bg-green-50 p-6 dark:border-green-900 dark:bg-green-950">
              <h2 className="mb-2 text-lg font-semibold text-green-800 dark:text-green-200">
                🎉 Payment Successful!
              </h2>
              <p className="text-sm text-green-700 dark:text-green-300">
                Thank you for subscribing. Your account has been upgraded and you now have access to premium features.
              </p>
              <a
                href="/admin"
                className="mt-4 inline-block rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
              >
                Go to Dashboard
              </a>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-900 dark:bg-zinc-950">
              <div className="aspect-video bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <svg className="w-20 h-20 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="text-2xl font-bold">Payment Successful!</div>
                  <div className="text-sm opacity-90 mt-2">Welcome to your premium plan</div>
                </div>
              </div>
            </div>
          </div>
        </PageShell>
      );
    }

    if (urlParams.get("canceled") === "true") {
      return (
        <PageShell title="Payment Canceled" description="Your payment was canceled.">
          <div className="space-y-6">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-900 dark:bg-black">
              <h2 className="mb-2 text-lg font-semibold">Payment Canceled</h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                Your payment was canceled. You can try again anytime.
              </p>
              <a
                href="#pricing"
                className="mt-4 inline-block rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
              >
                Back to Pricing
              </a>
            </div>
          </div>
        </PageShell>
      );
    }
  }

  return (
    <PageShell
      title="Pricing"
      description="Choose a plan that matches your needs. All plans include core market data and API access."
    >
      <Elements stripe={stripePromise}>
        <div className="space-y-6">
          {/* Hero Section */}
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-900 dark:bg-zinc-950">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-500/10 dark:from-blue-500/20 dark:to-emerald-500/20" />
            <div className="aspect-video bg-gradient-to-br from-blue-600 to-emerald-600 flex items-center justify-center">
              <div className="text-center text-white p-8">
                <svg className="w-20 h-20 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h1 className="text-4xl font-bold text-white sm:text-5xl">
                  Simple, Transparent Pricing
                </h1>
                <p className="mt-4 text-lg text-white/90">
                  Choose the perfect plan for your financial data needs
                </p>
              </div>
            </div>
          </div>

          {message && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950">
              <p className="text-sm text-red-700 dark:text-red-300">{message}</p>
            </div>
          )}

          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h2 className="mb-4 text-center text-lg font-semibold">Choose Your Plan</h2>
            <div className="grid gap-4 lg:grid-cols-4">
              {/* Basic */}
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="aspect-video mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="mb-2 font-semibold">Basic</h3>
                <div className="mb-3 text-3xl font-bold">$0</div>
                <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-300">Ideal for testing our endpoints and exploring our data.</p>
                <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <li>250 Calls / Day</li>
                  <li>End of Day Historical Data</li>
                  <li>Profile and Reference Data</li>
                  <li>Experience over 150+ Endpoints</li>
                </ul>
                <button className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
                  Get Started
                </button>
              </div>

              {/* Starter */}
              <div className="rounded-lg border-2 border-blue-500 bg-blue-50 p-4 dark:border-blue-600 dark:bg-blue-950">
                <div className="mb-1 text-xs font-medium text-blue-600 dark:text-blue-400">Popular</div>
                <div className="aspect-video mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="mb-2 font-semibold">Starter</h3>
                <div className="mb-3 text-3xl font-bold">$99<span className="text-lg font-normal">/mo</span></div>
                <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-300">A great entry point for accessing fundamental financial market data.</p>
                <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <li>Everything in Basic</li>
                  <li>300 API Calls / Minute</li>
                  <li>Up to 5 Years of Historical Data</li>
                  <li>US Coverage</li>
                  <li>Annual Fundamentals and Ratios</li>
                  <li>Historical Stock Price Data</li>
                  <li>Profile and Reference Data</li>
                  <li>Financial Market News</li>
                  <li>Crypto and Forex</li>
                </ul>
                <button
                  onClick={() => handleCheckout("starter")}
                  disabled={loading && selectedPlan === "starter"}
                  className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading && selectedPlan === "starter" ? "Processing..." : "Get Started"}
                </button>
              </div>

              {/* Premium */}
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="aspect-video mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="mb-2 font-semibold">Premium</h3>
                <div className="mb-3 text-3xl font-bold">$199<span className="text-lg font-normal">/mo</span></div>
                <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-300">Comprehensive fundamental and advanced financial market data to meet your needs.</p>
                <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <li>Everything in Starter</li>
                  <li>750 API Calls / Minute</li>
                  <li>Up to 30 Years of Historical Data</li>
                  <li>UK and Canada Coverage</li>
                  <li>Full Fundamentals and Ratios</li>
                  <li>Intraday Charts</li>
                  <li>Technical Indicators</li>
                  <li>Corporate Calendars</li>
                  <li>Custom DCF Calculator</li>
                </ul>
                <button
                  onClick={() => handleCheckout("premium")}
                  disabled={loading && selectedPlan === "premium"}
                  className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200"
                >
                  {loading && selectedPlan === "premium" ? "Processing..." : "Get Started"}
                </button>
              </div>

              {/* Ultimate */}
              <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="aspect-video mb-4 overflow-hidden rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                  <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                </div>
                <h3 className="mb-2 font-semibold">Ultimate</h3>
                <div className="mb-3 text-3xl font-bold">$399<span className="text-lg font-normal">/mo</span></div>
                <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-300">Complete access to financial market data for tracking all aspects of market.</p>
                <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <li>Everything in Premium</li>
                  <li>3,000 API Calls / Min</li>
                  <li>Global Coverage</li>
                  <li>Earnings Call Transcripts</li>
                  <li>ETF & Mutual Fund Holdings</li>
                  <li>13F Institutional Holdings</li>
                  <li>1 Minute Intraday Charting</li>
                  <li>Full Historical Access</li>
                  <li>Bulk and Batch Delivery</li>
                </ul>
                <button className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-4 text-lg font-semibold">Compare Plans</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <th className="px-2 py-2 text-left font-medium">Features</th>
                    <th className="px-2 py-2 text-center font-medium">Basic</th>
                    <th className="px-2 py-2 text-center font-medium">Starter</th>
                    <th className="px-2 py-2 text-center font-medium">Premium</th>
                    <th className="px-2 py-2 text-center font-medium">Ultimate</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="px-2 py-2">Price</td>
                    <td className="px-2 py-2 text-center">Free</td>
                    <td className="px-2 py-2 text-center">$99/mo</td>
                    <td className="px-2 py-2 text-center">$199/mo</td>
                    <td className="px-2 py-2 text-center">Contact</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="px-2 py-2">Timeframe</td>
                    <td className="px-2 py-2 text-center">End of Day</td>
                    <td className="px-2 py-2 text-center">Real-time</td>
                    <td className="px-2 py-2 text-center">Real-time</td>
                    <td className="px-2 py-2 text-center">Real-time</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="px-2 py-2">API Calls</td>
                    <td className="px-2 py-2 text-center">250 / Day</td>
                    <td className="px-2 py-2 text-center">300 / Min</td>
                    <td className="px-2 py-2 text-center">750 / Min</td>
                    <td className="px-2 py-2 text-center">3,000* / Min</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="px-2 py-2">Historical Data</td>
                    <td className="px-2 py-2 text-center">5 years</td>
                    <td className="px-2 py-2 text-center">5 years</td>
                    <td className="px-2 py-2 text-center">30+ years</td>
                    <td className="px-2 py-2 text-center">30+ years</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="px-2 py-2">Coverage</td>
                    <td className="px-2 py-2 text-center">US</td>
                    <td className="px-2 py-2 text-center">US</td>
                    <td className="px-2 py-2 text-center">US + UK + CA</td>
                    <td className="px-2 py-2 text-center">Global</td>
                  </tr>
                  <tr className="border-b border-zinc-100 dark:border-zinc-800">
                    <td className="px-2 py-2">Support</td>
                    <td className="px-2 py-2 text-center">Email</td>
                    <td className="px-2 py-2 text-center">Email</td>
                    <td className="px-2 py-2 text-center">Priority Email</td>
                    <td className="px-2 py-2 text-center">Priority Email + Live Chat</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-900 dark:bg-black">
            <h3 className="mb-4 text-lg font-semibold">Frequently Asked Questions</h3>
            <div className="space-y-4">
              <div>
                <h4 className="mb-1 font-semibold">Can I change plans anytime?</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the next billing cycle.</p>
              </div>
              <div>
                <h4 className="mb-1 font-semibold">Is there a free trial?</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">The Basic plan is free forever with 250 API calls per day. Perfect for testing and development.</p>
              </div>
              <div>
                <h4 className="mb-1 font-semibold">What payment methods do you accept?</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">We accept all major credit cards via Stripe. All payments are secure and encrypted.</p>
              </div>
            </div>
          </div>
        </div>
      </Elements>
    </PageShell>
  );
}
