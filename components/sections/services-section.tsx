"use client";

import { useState, type ReactNode } from "react";
import {
  AutomationBentoVisual,
  WebAppsBentoVisual,
  IntegrationsBentoVisual,
  AIOpsBentoVisual,
} from "@/components/sections/service-bento-visuals";
import { TactileButton } from "@/components/ui/tactile-button";
import {
  CheckCircle2,
  ArrowRight,
  Clock,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  categoryBadge: string;
  headline: string;
  description: string;
  deliverables: string[];
  tools: string[];
  timeline: string;
  priceRange: string;
  priceNote: string;
  ctaText: string;
  VisualComponent: () => ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    id: "automation",
    number: "01",
    title: "Business Process Automation",
    categoryBadge: "n8n & Webhook Pipelines",
    headline: "Stop spending valuable time on repetitive work that computers should do.",
    description:
      "I engineer automated pipelines that connect your existing applications, move data seamlessly between platforms, and eliminate human error in daily operations.",
    deliverables: [
      "Lead capture, enrichment, and CRM routing",
      "Order processing and automated invoice generation",
      "WhatsApp, email, and instant team notifications",
      "Spreadsheet, Google Sheets & Airtable automation",
      "Resilient error handling and failover retries",
    ],
    tools: ["n8n", "REST APIs", "Webhooks", "PostgreSQL", "WhatsApp API", "CRMs"],
    timeline: "1–2 Weeks Delivery",
    priceRange: "₹15,000–₹35,000+",
    priceNote: "Fixed scope; complex multi-system pipelines quoted separately",
    ctaText: "Discuss an Automation Project",
    VisualComponent: AutomationBentoVisual,
  },
  {
    id: "web-dev",
    number: "02",
    title: "Websites & Web Applications",
    categoryBadge: "Next.js & Supabase Systems",
    headline: "Modern, high-performance web systems designed to convert and scale.",
    description:
      "From bespoke marketing sites to internal business portals and SaaS platforms, I build fast, accessible, and easily maintainable digital experiences.",
    deliverables: [
      "Full-stack Next.js 16 + React 19 architecture",
      "Server-side rendering, dynamic data & edge caching",
      "Role-based authentication & admin management",
      "Interactive data visualizations and dashboards",
      "Technical SEO, mobile fluidity, and Core Web Vitals",
    ],
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vercel"],
    timeline: "2–3 Weeks Delivery",
    priceRange: "₹25,000–₹55,000+",
    priceNote: "Includes complete source code, deployment, and 30-day support",
    ctaText: "Discuss a Web Project",
    VisualComponent: WebAppsBentoVisual,
  },
  {
    id: "integrations",
    number: "03",
    title: "Custom API & System Integrations",
    categoryBadge: "Event-Driven Architecture",
    headline: "Make isolated business software talk to each other reliably.",
    description:
      "When software platforms don't have native integrations, I build custom webhook relays, sync bridges, and middleware that keep databases perfectly aligned.",
    deliverables: [
      "Bidirectional data sync between Shopify/Stripe and ERP",
      "Payment gateway webhook verification and callbacks",
      "WhatsApp Business Cloud API messaging conduit",
      "Custom authentication relays and API proxies",
      "Comprehensive telemetry, retry queues, and audit logs",
    ],
    tools: ["Node.js", "Express", "REST", "Webhooks", "Redis Queue", "Docker"],
    timeline: "1–2 Weeks Delivery",
    priceRange: "₹15,000–₹30,000+",
    priceNote: "Milestone based; fully documented API schemas included",
    ctaText: "Discuss an Integration Bridge",
    VisualComponent: IntegrationsBentoVisual,
  },
  {
    id: "ai-systems",
    number: "04",
    title: "AI-Powered Business Solutions",
    categoryBadge: "Intelligent Triage & Extraction",
    headline: "Practical AI systems that solve real operational bottlenecks.",
    description:
      "Moving beyond marketing hype to build pragmatic AI implementations: automated document extraction, smart customer triage, and intelligent task routing.",
    deliverables: [
      "PDF and invoice OCR parsing with structured JSON outputs",
      "Incoming customer inquiry classification and routing",
      "Automated summary generation and report synthesis",
      "Context-aware AI assistance connected to company data",
      "Zero hallucinations: strict schema validation guards",
    ],
    tools: ["OpenAI API", "Anthropic Claude", "LangChain", "n8n", "Vector DBs"],
    timeline: "2–3 Weeks Delivery",
    priceRange: "₹20,000–₹45,000+",
    priceNote: "Scoped per volume and model integration requirements",
    ctaText: "Discuss an AI Solution",
    VisualComponent: AIOpsBentoVisual,
  },
];

export function ServicesSection(): ReactNode {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const current: ServiceItem = SERVICES[activeIdx] ?? SERVICES[0]!;
  const ActiveVisual = current.VisualComponent;

  return (
    <section
      id="services"
      className="relative w-full py-20 sm:py-28 border-b border-border bg-surface-muted/20"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
            Services & Offerings
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-4 text-balance">
            Targeted engineering capabilities for growing businesses.
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed text-balance">
            Every engagement is structured around concrete deliverables, clear timelines,
            and transparent investment. No open-ended hourly surprises.
          </p>
        </div>

        {/* 2-Column Full-Bleed Scroll Ring & Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Vertical Scroll Ring Selector (4 of 12 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-3 select-none">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1 block">
              Core Disciplines:
            </span>

            {SERVICES.map((srv, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer focus-ring relative overflow-hidden ${
                    isActive
                      ? "bg-surface border-accent shadow-md ring-1 ring-accent/20"
                      : "bg-surface/60 hover:bg-surface border-border hover:border-foreground/20 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {/* Active Left Indicator Bar */}
                  {isActive && (
                    <motion.div
                      layoutId="activeServiceBar"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-accent"
                    />
                  )}

                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-xs font-mono font-bold ${
                        isActive ? "text-accent" : "text-muted-foreground"
                      }`}
                    >
                      {srv.number}
                    </span>
                    <span className="text-[10px] uppercase font-semibold tracking-wider text-muted-foreground">
                      {srv.categoryBadge}
                    </span>
                  </div>

                  <h3
                    className={`text-base font-bold tracking-tight ${
                      isActive ? "text-foreground" : "text-foreground/75"
                    }`}
                  >
                    {srv.title}
                  </h3>

                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
                    {srv.headline}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Active Service Bento Grid (8 of 12 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {/* Bento Cell 1: Visual Hero Preview (Spans Full 2 Columns) */}
                <div className="md:col-span-2 rounded-2xl overflow-hidden shadow-sm">
                  <ActiveVisual />
                </div>

                {/* Bento Cell 2: Deliverables Checklist */}
                <div className="p-6 rounded-2xl bg-surface border border-border/80 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle2 className="h-4 w-4 text-accent" />
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                        Included Deliverables:
                      </h4>
                    </div>
                    <ul className="space-y-2 text-xs text-muted-foreground leading-relaxed">
                      {current.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-foreground/85">
                          <span className="h-1.5 w-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 mt-4 border-t border-border flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 text-accent shrink-0" />
                    <span className="font-semibold text-foreground">{current.timeline}</span>
                  </div>
                </div>

                {/* Bento Cell 3: Toolchain, Pricing & Action */}
                <div className="p-6 rounded-2xl bg-surface border border-border/80 shadow-xs flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">
                      Technology Stack:
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {current.tools.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-surface-muted border border-border text-foreground"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 mb-4">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-accent block">
                        Indicative Investment:
                      </span>
                      <span className="text-2xl font-bold font-mono tabular-nums text-foreground block mt-0.5">
                        {current.priceRange}
                      </span>
                      <span className="text-[11px] text-muted-foreground block mt-1 leading-snug">
                        {current.priceNote}
                      </span>
                    </div>
                  </div>

                  <TactileButton
                    href="#contact"
                    label={current.ctaText}
                    variant="primary"
                    icon={ArrowRight}
                    className="w-full justify-center"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
