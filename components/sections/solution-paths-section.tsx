"use client";

import { useState, type ReactNode } from "react";
import {
  CheckCircle2,
  Code2,
  RefreshCcw,
  Wrench,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type PathKey = "existing" | "simplify" | "custom";

interface PathDetails {
  id: PathKey;
  code: string;
  label: string;
  tagline: string;
  icon: typeof Wrench;
  speed: string;
  speedPercent: number; // 0-100
  costImpact: string;
  costPercent: number; // 0-100
  ownership: string;
  ownershipPercent: number; // 0-100
  headline: string;
  description: string;
  bestSuitedFor: string;
  tradeOff: string;
  concreteDeliverable: string;
  diagramTitle: string;
  diagramSteps: string[];
}

const PATHS: Record<PathKey, PathDetails> = {
  existing: {
    id: "existing",
    code: "PATH A",
    label: "Connect Existing Tools",
    tagline: "Zero new software licenses",
    icon: Wrench,
    speed: "1–2 Weeks",
    speedPercent: 95,
    costImpact: "₹0 New Subscriptions",
    costPercent: 10,
    ownership: "SaaS API Bound",
    ownershipPercent: 40,
    headline: "Configure and connect what you already pay for.",
    description:
      "Already using a CRM, Shopify, or Google Sheets? We investigate whether your current software can solve the problem through custom webhooks, n8n pipelines, or configuration before buying anything new.",
    bestSuitedFor: "Businesses with tools that work well individually, but lack automated conduits to talk to each other.",
    tradeOff: "Constrained by the native API rate limits and feature boundaries of your third-party providers.",
    concreteDeliverable: "Automated webhook relay between your existing software with zero new monthly software bills.",
    diagramTitle: "Conduit Topology",
    diagramSteps: ["Shopify / Store", "n8n Webhook Conduit", "Google Sheets / CRM", "WhatsApp Alert"],
  },
  simplify: {
    id: "simplify",
    code: "PATH B",
    label: "Consolidate & Simplify",
    tagline: "Prune bloated SaaS overhead",
    icon: RefreshCcw,
    speed: "2–3 Weeks",
    speedPercent: 75,
    costImpact: "-40% Recurring Monthly Bills",
    costPercent: 35,
    ownership: "Managed Unified Stack",
    ownershipPercent: 70,
    headline: "Replace fragmented subscriptions with a clean, unified setup.",
    description:
      "Businesses often pay for 5+ overlapping SaaS subscriptions that staff dislike. We identify redundant apps, migrate legacy data cleanly, and consolidate operations into a unified platform.",
    bestSuitedFor: "Teams frustrated by fractured data silos, high per-seat billing, and redundant software subscriptions.",
    tradeOff: "Requires a one-time data migration and brief operational adjustment for your internal team.",
    concreteDeliverable: "Unified database and workflow system eliminating 3–4 redundant monthly tool licenses.",
    diagramTitle: "Consolidation Topology",
    diagramSteps: ["4 Overlapping Tools", "Data Migration Engine", "Unified Database", "Simplified Ops"],
  },
  custom: {
    id: "custom",
    code: "PATH C",
    label: "Build Bespoke Software",
    tagline: "100% proprietary business logic",
    icon: Code2,
    speed: "3–5 Weeks",
    speedPercent: 55,
    costImpact: "Zero Per-Seat Platform Fees",
    costPercent: 70,
    ownership: "100% Owned Code & Database",
    ownershipPercent: 100,
    headline: "Engineered from scratch for your exact competitive edge.",
    description:
      "When off-the-shelf software cannot support your unique operational workflow, a custom Next.js web application with a dedicated PostgreSQL database provides total autonomy and infinite scalability.",
    bestSuitedFor: "Unique operational workflows, proprietary pricing engines, client portals, and companies building long-term IP.",
    tradeOff: "Higher upfront development investment; requires technical maintenance ownership.",
    concreteDeliverable: "Production-ready web application with custom database, admin panel, and 100% client code ownership.",
    diagramTitle: "Full-Stack Custom Topology",
    diagramSteps: ["Next.js 16 Frontend", "REST / GraphQL API", "PostgreSQL Database", "Autonomous Cloud"],
  },
};

export function SolutionPathsSection(): ReactNode {
  const [activePath, setActivePath] = useState<PathKey>("existing");
  const current: PathDetails = PATHS[activePath] ?? PATHS.existing;

  return (
    <section
      id="approach"
      className="relative w-full py-20 sm:py-28 border-b border-border bg-background"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Kicker */}
        <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
          Architectural Pragmatism
        </p>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-4 text-balance">
          The right system is rarely the most complicated one.
        </h2>

        {/* Supporting Copy */}
        <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed mb-12 text-balance">
          I don&apos;t automatically recommend building custom software. Depending on your
          timeline, existing subscriptions, and data requirements, we choose the most
          cost-effective path.
        </p>

        {/* 3-Path Interactive Selector */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {(["existing", "simplify", "custom"] as const).map((key) => {
            const path = PATHS[key];
            const isSelected = activePath === key;
            const PathIcon = path.icon;

            return (
              <button
                key={path.id}
                type="button"
                onClick={() => setActivePath(key)}
                className={`p-6 rounded-2xl border text-left transition-all duration-200 cursor-pointer focus-ring relative overflow-hidden ${
                  isSelected
                    ? "bg-surface border-accent shadow-md ring-2 ring-accent/20"
                    : "bg-surface/60 hover:bg-surface border-border hover:border-foreground/20 text-muted-foreground hover:text-foreground"
                }`}
              >
                {/* Active Indicator Top Line */}
                {isSelected && (
                  <motion.div
                    layoutId="activePathBar"
                    className="absolute top-0 left-0 right-0 h-1 bg-accent"
                  />
                )}

                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`p-2 rounded-xl ${
                      isSelected
                        ? "bg-accent/15 text-accent"
                        : "bg-foreground/5 text-foreground/70"
                    }`}
                  >
                    <PathIcon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-mono font-bold text-accent">
                    {path.code}
                  </span>
                </div>

                <h3 className="text-base font-bold text-foreground tracking-tight">
                  {path.label}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 font-medium">
                  {path.tagline}
                </p>
              </button>
            );
          })}
        </div>

        {/* Interactive Visual Comparison & Simulator Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="rounded-2xl border border-border/80 bg-surface/90 backdrop-blur-md p-6 sm:p-8 shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Core Narrative & Trade-offs (7 cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                      {current.code} · Architectural Scope
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                    {current.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground mt-2 leading-relaxed">
                    {current.description}
                  </p>
                </div>

                {/* Best Suited vs Commercial Trade-off */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-surface-muted/50 border border-border">
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground block mb-1">
                      Best Suited When:
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {current.bestSuitedFor}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-muted/50 border border-border">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1">
                      Commercial Trade-off:
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {current.tradeOff}
                    </p>
                  </div>
                </div>

                {/* Concrete Deliverable Pill */}
                <div className="p-4 rounded-xl bg-accent/5 border border-accent/20 flex items-start gap-3">
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-accent block">
                      Target Outcome:
                    </span>
                    <p className="text-xs text-foreground/90 font-medium mt-0.5 leading-relaxed">
                      {current.concreteDeliverable}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Dynamic Visual Gauges & Topology (5 cols) */}
              <div className="lg:col-span-5 flex flex-col gap-6 p-6 rounded-xl bg-surface-muted/30 border border-border">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block">
                  Architectural Metric Gauges:
                </span>

                {/* Gauge 1: Speed to Production */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
                    <span className="text-foreground">Speed to Production</span>
                    <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {current.speed}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-border overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${current.speedPercent}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-full rounded-full bg-emerald-500"
                    />
                  </div>
                </div>

                {/* Gauge 2: Subscription Overhead */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
                    <span className="text-foreground">SaaS Cost Impact</span>
                    <span className="font-mono font-bold text-accent">
                      {current.costImpact}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-border overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${current.costPercent}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-full rounded-full bg-accent"
                    />
                  </div>
                </div>

                {/* Gauge 3: Code & Data Ownership */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
                    <span className="text-foreground">IP & Data Ownership</span>
                    <span className="font-mono font-bold text-foreground">
                      {current.ownership}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-border overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${current.ownershipPercent}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-full rounded-full bg-foreground"
                    />
                  </div>
                </div>

                {/* Visual Pipeline Topology Strip */}
                <div className="pt-4 border-t border-border">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-2">
                    {current.diagramTitle}
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    {current.diagramSteps.map((step, idx) => (
                      <div
                        key={idx}
                        className="p-2 rounded-lg bg-surface border border-border/80 flex items-center gap-1.5 text-foreground/80"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                        <span className="text-[11px] truncate">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Closing Guiding Philosophy */}
        <div className="mt-8 text-center text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">Engineering Standard:</span> We never
          push a custom build when an automation or configuration solves 100% of the
          operational requirement.
        </div>
      </div>
    </section>
  );
}
