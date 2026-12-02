"use client";

import { useState, type ReactNode } from "react";
import { features } from "@/lib/config";
import {
  ArrowRight,
  Workflow,
} from "lucide-react";
import Link from "next/link";

export interface WorkflowBlueprint {
  id: string;
  category: string;
  categoryBadge: string;
  title: string;
  targetBusiness: string;
  problemSolved: string;
  architectureNodes: {
    title: string;
    description: string;
    type: "trigger" | "logic" | "database" | "action";
  }[];
  measuredOutcome: string;
  techStack: string[];
  youtubeVideoId?: string; // Staged for when user adds videos
}

export const WORKFLOW_BLUEPRINTS: WorkflowBlueprint[] = [
  {
    id: "ecommerce-sync-recovery",
    category: "E-Commerce & Retail",
    categoryBadge: "High-Volume DTC",
    title: "Multi-Store Inventory Sync & WhatsApp Cart Recovery",
    targetBusiness: "Shopify / WooCommerce brands with multi-warehouse inventory",
    problemSolved:
      "Eliminating inventory overselling across sales channels and recovering abandoned checkouts with scheduled, personalized WhatsApp messages.",
    architectureNodes: [
      {
        title: "Storefront Webhook",
        description: "Edge trigger on checkout creation & inventory shift",
        type: "trigger",
      },
      {
        title: "n8n Cognitive Router",
        description: "Calculates customer purchase history & cart value",
        type: "logic",
      },
      {
        title: "PostgreSQL Event Store",
        description: "Atomic deduplication to prevent double-messaging",
        type: "database",
      },
      {
        title: "WhatsApp Cloud API",
        description: "Direct 1-to-1 recovery link with dynamic single-use coupon",
        type: "action",
      },
    ],
    measuredOutcome: "+14% Cart Recovery · 99.8% Live Inventory Sync",
    techStack: ["Shopify Storefront API", "n8n", "WhatsApp Cloud API", "PostgreSQL"],
  },
  {
    id: "field-service-dispatch",
    category: "Field Operations & Services",
    categoryBadge: "Service Companies",
    title: "Real-Time Field Dispatch & Customer ETA Notification Relay",
    targetBusiness: "Plumbing, electrical, HVAC, and field repair fleets",
    problemSolved:
      "Office staff spending 15+ hours weekly answering 'where is my technician?' calls and manually copying job sheets into technician phones.",
    architectureNodes: [
      {
        title: "ServiceM8 / Job Ticket",
        description: "New job created with customer address & urgency",
        type: "trigger",
      },
      {
        title: "Geographic Routing Relay",
        description: "Matches nearest available technician & travel window",
        type: "logic",
      },
      {
        title: "Firebase Secure Vault",
        description: "Encrypted token proxy avoiding API key exposure",
        type: "database",
      },
      {
        title: "Customer Status Link",
        description: "SMS / WhatsApp alert with live status tracker",
        type: "action",
      },
    ],
    measuredOutcome: "15 hrs/wk saved · 0 repetitive status calls",
    techStack: ["ServiceM8 API", "Next.js", "Firebase", "Twilio / WhatsApp"],
  },
  {
    id: "b2b-lead-enrichment",
    category: "B2B Operations & Agencies",
    categoryBadge: "Agency & B2B Sales",
    title: "Automated Lead Qualification & CRM Hygiene Pipeline",
    targetBusiness: "Marketing agencies, software consultancies, and B2B providers",
    problemSolved:
      "Incoming contact enquiries sitting unreviewed for days or lacking context on company revenue, stack, and employee count.",
    architectureNodes: [
      {
        title: "Form / Calendly Submission",
        description: "Instant webhook on discovery submission",
        type: "trigger",
      },
      {
        title: "Context Scraper & LLM",
        description: "Jina Reader + Claude 3.5 summarizes prospect site & services",
        type: "logic",
      },
      {
        title: "CRM Database Sync",
        description: "HubSpot / Airtable record enriched with employee tier",
        type: "database",
      },
      {
        title: "Team Slack / Telegram Ping",
        description: "Instant notification with qualified one-pager for call prep",
        type: "action",
      },
    ],
    measuredOutcome: "Instant lead qualification in <12 seconds",
    techStack: ["n8n", "Anthropic Claude", "HubSpot API", "Slack API"],
  },
  {
    id: "clinic-booking-intake",
    category: "Clinics & Appointment Providers",
    categoryBadge: "Healthcare & Studios",
    title: "Automated Patient Intake & Multi-Step Reminder Engine",
    targetBusiness: "Dental clinics, wellness studios, and private practices",
    problemSolved:
      "High appointment no-show rates and staff spending hours printing physical intake forms and manually retyping them into records.",
    architectureNodes: [
      {
        title: "Online Appointment Booking",
        description: "Patient reserves consultation slot",
        type: "trigger",
      },
      {
        title: "Digital Intake Generator",
        description: "Mobile-friendly pre-consultation medical questionnaire",
        type: "logic",
      },
      {
        title: "HIPAA/Compliant Vault",
        description: "Secure health intake with row-level encryption",
        type: "database",
      },
      {
        title: "24h & 2h WhatsApp Reminders",
        description: "1-tap confirmation or rescheduling bot",
        type: "action",
      },
    ],
    measuredOutcome: "42% reduction in no-shows · 100% paperless intake",
    techStack: ["Cal.com / Webhooks", "Supabase", "WhatsApp API", "Next.js"],
  },
];

export function WorkflowBlueprintsSection(): ReactNode {
  const [activeTab, setActiveTab] = useState<number>(0);

  // Feature switch: if disabled in config, render nothing
  if (!features.showWorkflowBlueprints) {
    return null;
  }

  const current = WORKFLOW_BLUEPRINTS[activeTab] ?? WORKFLOW_BLUEPRINTS[0]!;

  return (
    <section
      id="workflow-blueprints"
      className="relative w-full py-20 sm:py-28 border-b border-border bg-background"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Kicker */}
        <div className="flex items-center gap-2 mb-3">
          <span className="p-1.5 rounded-md bg-accent/10 border border-accent/20 text-accent">
            <Workflow className="h-3.5 w-3.5" />
          </span>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Tailored Automation Blueprints
          </p>
        </div>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-4 text-balance">
          Pre-Engineered Workflows for Your Business Model.
        </h2>

        <p className="max-w-3xl text-base sm:text-lg text-muted-foreground leading-relaxed mb-10 text-balance">
          Every business type has distinct operational drag. Explore how automated pipelines connect your isolated tools into a unified, reliable system.
        </p>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {WORKFLOW_BLUEPRINTS.map((bp, idx) => (
            <button
              key={bp.id}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all min-h-[44px] cursor-pointer touch-manipulation ${
                activeTab === idx
                  ? "bg-accent text-white shadow-md shadow-accent/20"
                  : "bg-surface border border-border text-foreground hover:bg-surface-muted"
              }`}
            >
              {bp.category}
            </button>
          ))}
        </div>

        {/* Blueprint Architecture Card */}
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
                {current.categoryBadge}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mt-2">
                {current.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                Target: {current.targetBusiness}
              </p>
            </div>

            <div className="p-3 rounded-xl bg-surface-muted/60 border border-border shrink-0">
              <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block">
                Quantified Outcome
              </span>
              <span className="text-sm font-mono font-bold text-accent">
                {current.measuredOutcome}
              </span>
            </div>
          </div>

          {/* Operational Bottleneck Addressed */}
          <div className="my-6 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs sm:text-sm text-foreground/85 leading-relaxed">
            <span className="font-bold text-amber-600 dark:text-amber-400 block mb-1">
              Operational Problem Addressed:
            </span>
            {current.problemSolved}
          </div>

          {/* 4-Stage Node Architecture Diagram */}
          <div className="my-6">
            <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
              Architecture Data Pipeline
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {current.architectureNodes.map((node, nodeIdx) => (
                <div
                  key={node.title}
                  className="p-4 rounded-xl bg-surface-muted/40 border border-border flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface border border-border text-foreground/70 uppercase">
                        Step 0{nodeIdx + 1} // {node.type}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-foreground mb-1">
                      {node.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {node.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Stack & Consultative CTA */}
          <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-semibold text-muted-foreground mr-1">
                Tech Stack:
              </span>
              {current.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2.5 py-1 rounded-md bg-surface-muted border border-border text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-accent-hover transition-colors min-h-[44px]"
            >
              <span>Schedule Brand & Systems Study</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
