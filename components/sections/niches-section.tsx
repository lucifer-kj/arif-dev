"use client";

import { useState, type ReactNode } from "react";
import { FlowingMenu, type FlowingMenuItem } from "@/components/ui/flowing-menu";
import { TactileButton } from "@/components/ui/tactile-button";
import { CheckCircle2, ArrowRight } from "lucide-react";

interface NicheDetail {
  id: string;
  name: string;
  badge: string;
  challenge: string;
  solution: string;
  systemsBuilt: string[];
  metricLabel: string;
  metricValue: string;
  techStack: string[];
}

const NICHES_DETAILS: Record<number, NicheDetail> = {
  0: {
    id: "ecommerce",
    name: "High-Volume E-Commerce Brands",
    badge: "E-Commerce Logistics",
    challenge:
      "Inventory drift across multi-warehouse channels and high cart abandonment rates requiring manual WhatsApp follow-ups.",
    solution:
      "Bidirectional webhook synchronizer between Shopify and PostgreSQL with automated, scheduled WhatsApp cart recovery.",
    systemsBuilt: [
      "Real-time inventory synchronization across multi-channel stores",
      "Automated WhatsApp recovery sequence with dynamic discount links",
      "Automated courier dispatch & tracking webhook notifications",
    ],
    metricLabel: "Sync Accuracy & Lift",
    metricValue: "99.8% Sync · +14% Recovery",
    techStack: ["Shopify API", "PostgreSQL", "n8n", "WhatsApp Cloud API", "Shiprocket"],
  },
  1: {
    id: "logistics",
    name: "Service & Logistics Companies",
    badge: "Field Operations",
    challenge:
      "Staff spending hours manually assigning field jobs, texting drivers, and answering 'where is my technician?' calls.",
    solution:
      "Automated scheduling pipeline dispatching real-time job sheets to technician WhatsApp and notifying customers with live status.",
    systemsBuilt: [
      "Instant job ticket intake and geographic routing engine",
      "One-click technician job acknowledgment via WhatsApp interactive buttons",
      "Automated customer ETA alerts and job completion sign-off",
    ],
    metricLabel: "Dispatch Latency & Manual Calls",
    metricValue: "<60s Dispatch · 0 Manual Calls",
    techStack: ["n8n", "Twilio / WhatsApp", "Google Maps API", "Airtable", "Webhooks"],
  },
  2: {
    id: "startups",
    name: "Startups & Product Teams",
    badge: "Full-Stack Development",
    challenge:
      "Need to validate a SaaS or platform concept rapidly without accumulating massive technical debt or hiring a large agency.",
    solution:
      "Production-ready Next.js 16 + Supabase full-stack architecture with hardened authentication, database schemas, and admin panels.",
    systemsBuilt: [
      "Complete database schema design with PostgreSQL Row Level Security",
      "Custom internal operations panel for customer management",
      "Clean REST API and webhook endpoints ready for external consumption",
    ],
    metricLabel: "Delivery Window",
    metricValue: "2 Weeks to Prod · 0 Tech Debt",
    techStack: ["Next.js 16", "React 19", "Supabase", "TypeScript", "Tailwind CSS"],
  },
  3: {
    id: "b2b",
    name: "B2B Operations & Agencies",
    badge: "Workflow Automation",
    challenge:
      "Leads getting lost between contact forms, spreadsheets, and CRMs, plus invoices manually drafted at month-end.",
    solution:
      "Automated lead ingestion and hygiene pipeline with automated recurring billing, PDF generation, and payment reconciliation.",
    systemsBuilt: [
      "Two-way CRM synchronization eliminating duplicate customer records",
      "Automated recurring invoice generation with Razorpay webhook verification",
      "Instant Slack / WhatsApp team alert on high-value qualified leads",
    ],
    metricLabel: "Operational Savings",
    metricValue: "18+ hrs / week saved per team",
    techStack: ["HubSpot API", "Razorpay Webhooks", "n8n", "Google Sheets", "Slack API"],
  },
};

const MENU_ITEMS: FlowingMenuItem[] = [
  {
    text: "E-Commerce Brands",
    meta: "Shopify · Inventory · WhatsApp",
    marquee: "AUTOMATED CART RECOVERY · INVENTORY SYNC · COURIER WEBHOOKS",
  },
  {
    text: "Service & Logistics",
    meta: "Dispatch · Field Operations · SLAs",
    marquee: "REAL-TIME FIELD SCHEDULING · TECHNICIAN DISPATCH · INSTANT ETAs",
  },
  {
    text: "Startups & Product Teams",
    meta: "Next.js · Supabase · Fast MVPs",
    marquee: "PRODUCTION READY NEXT.JS · DATABASE ARCHITECTURE · ADMIN PORTALS",
  },
  {
    text: "B2B Operations & Agencies",
    meta: "Lead Ingestion · Invoicing · CRM",
    marquee: "AUTOMATED CRM PIPELINES · RECURRING INVOICING · TEAM ALERTS",
  },
];

export function NichesSection(): ReactNode {
  const [selectedNiche, setSelectedNiche] = useState<number>(0);
  const current: NicheDetail =
    NICHES_DETAILS[selectedNiche] ?? (NICHES_DETAILS[0] as NicheDetail);

  return (
    <section
      id="niches"
      className="relative w-full py-20 sm:py-28 border-b border-border bg-background"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Kicker */}
        <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
          Specialized Domains
        </p>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-4 text-balance">
          Tailored engineering for specific business models.
        </h2>

        {/* Supporting Copy */}
        <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed mb-10 text-balance">
          Different industries carry distinct operational friction. These are the core
          operations I engineer systems for, removing manual bottlenecks and
          connecting tools into unified workflows.
        </p>

        {/* Flowing Menu Component */}
        <div className="rounded-2xl border border-border bg-surface overflow-hidden shadow-xs mb-8">
          <div className="p-4 border-b border-border bg-surface-muted/30 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>Select an industry to inspect architecture</span>
            </span>
            <span className="hidden sm:inline font-medium">Click or hover to explore</span>
          </div>

          <FlowingMenu
            items={MENU_ITEMS}
            activeIndex={selectedNiche}
            onItemClick={(_item, idx) => setSelectedNiche(idx)}
            className="h-[360px]"
            speed={40}
          />
        </div>

        {/* Architectural Inspector Card - Clean Matte / Glass Finish (Zero Dotted Grids) */}
        <div className="rounded-2xl border border-border/80 bg-surface/90 backdrop-blur-md p-6 sm:p-8 shadow-sm">
          {/* Card Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-6 border-b border-border">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {current.badge}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                {current.name}
              </h3>
            </div>

            {/* Performance Metric Pill */}
            <div className="p-3 rounded-xl bg-surface-muted/60 border border-border flex flex-col items-start sm:items-end">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {current.metricLabel}
              </span>
              <span className="text-sm font-bold font-mono tabular-nums text-foreground mt-0.5">
                {current.metricValue}
              </span>
            </div>
          </div>

          {/* Card Body */}
          <div className="space-y-6 pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Operational Bottleneck */}
              <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 block mb-1">
                  The Operational Bottleneck:
                </span>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  {current.challenge}
                </p>
              </div>

              {/* Implemented Solution */}
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                  The Implemented Solution:
                </span>
                <p className="text-sm text-foreground/85 leading-relaxed">
                  {current.solution}
                </p>
              </div>
            </div>

            {/* Subsystems List */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-3">
                Key Automated Subsystems:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {current.systemsBuilt.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-surface-muted/40 border border-border/60 text-foreground/85"
                  >
                    <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span className="font-medium leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack Tags & CTA */}
            <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-muted-foreground mr-1.5">
                  Core Stack:
                </span>
                {current.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-block px-2.5 py-1 rounded-md text-xs font-medium bg-surface-muted border border-border text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <TactileButton
                href="#contact"
                label="Discuss This Niche"
                variant="primary"
                icon={ArrowRight}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
