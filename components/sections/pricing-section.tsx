"use client";

import { ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";

const PRICING_TIERS = [
  { type: "Technical SEO Audit", range: "₹5,000–₹10,000", typicalScope: "Full audit, Core Web Vitals, canonical/indexing fixes" },
  { type: "Focused Automation", range: "₹10,000+", typicalScope: "Single-purpose webhook pipeline or lead notification" },
  { type: "Multi-Step Business Automation", range: "₹15,000–₹30,000+", typicalScope: "End-to-end CRM, invoicing & WhatsApp workflows" },
  { type: "Standard Business Website", range: "₹20,000–₹35,000+", typicalScope: "Multi-page Next.js site, high-conversion copy, SEO" },
  { type: "Standard E-commerce Build", range: "₹20,000–₹45,000+", typicalScope: "Shopify / WooCommerce setup with payment & courier" },
  { type: "E-commerce + Custom Integrations", range: "₹35,000–₹60,000+", typicalScope: "Headless store, custom checkout & inventory sync" },
  { type: "Focused AI Assistant / Workflow", range: "₹25,000–₹45,000+", typicalScope: "Knowledge-base agent, lead qualifier, document parser" },
  { type: "Custom Web Application", range: "₹35,000–₹75,000+", typicalScope: "Client portal, auth, database schema & admin panel" },
  { type: "Production Voice Assistant", range: "₹50,000–₹1,00,000+", typicalScope: "Telephony, low-latency streaming model & CRM hooks" },
];

export function PricingSection(): ReactNode {
  return (
    <section id="pricing" className="relative w-full py-20 sm:py-28 border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Kicker */}
        <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
          Transparent Scope & Estimates
        </p>

        {/* Headline */}
        <div className="max-w-4xl mb-6">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] text-balance">
            Every project is different. The pricing shouldn&apos;t be a mystery.
          </h2>
        </div>

        {/* Intro */}
        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed mb-12">
          I work on fixed-scope projects where the requirements can be defined
          clearly. For ongoing improvements, support, and maintenance, a
          monthly engagement can be arranged. The figures below are indicative
          starting points, not guaranteed final quotes.
        </p>

        {/* Pricing Table Card */}
        <div className="rounded-2xl border border-border bg-surface shadow-xs overflow-hidden mb-12">
          <div className="p-5 sm:p-6 border-b border-border bg-surface-muted/40 flex items-center justify-between">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Indicative Project Ranges
            </h3>
            <span className="text-xs font-medium text-muted-foreground">
              Currency: INR (₹)
            </span>
          </div>

          <div className="divide-y divide-border">
            {PRICING_TIERS.map((tier, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-muted/30 transition-colors"
              >
                <div className="sm:max-w-md">
                  <h4 className="text-sm sm:text-base font-bold text-foreground">
                    {tier.type}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {tier.typicalScope}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <span className="font-mono text-base font-bold text-accent tabular-nums">
                    {tier.range}
                  </span>
                  <a
                    href="#contact"
                    aria-label={`Get quote for ${tier.type}`}
                    className="p-2.5 sm:p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-border text-xs hover:bg-accent hover:text-white hover:border-accent transition-colors shrink-0 touch-manipulation focus-ring"
                    title={`Get quote for ${tier.type}`}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Factors & Third-Party Notice */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl border border-border bg-surface">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-3">
              What affects the final price?
            </h4>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                <span>Number of features, pages, workflows, and integrations</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                <span>Whether existing platforms or custom coding is required</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                <span>Quality and availability of existing data and API access</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                <span>Expected turnaround time, SLA, and milestone requirements</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-surface">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-3">
              Third-party costs
            </h4>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">
              Project quotes cover development, architecture, testing, and implementation.
              Third-party costs are paid directly by you, preserving total ownership of your infrastructure:
            </p>
            <ul className="space-y-2.5 text-xs text-muted-foreground">
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                <span>Domain registration, hosting, and cloud infrastructure</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                <span>SaaS subscriptions (Airtable, Shopify, CRM plans)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                <span>AI model API tokens (OpenAI, Anthropic, Gemini)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                <span>SMS or WhatsApp messaging charges (Meta Business API)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
