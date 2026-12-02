"use client";

import { FadeIn } from "@/components/ui/motion-primitives";
import { Cpu, Globe, Workflow, Check, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const CAPABILITIES = [
  {
    icon: Workflow,
    tag: "AUTOMATE",
    title: "Automate the work",
    summary:
      "Connect your tools, remove repetitive processes, and build workflows that keep operations moving seamlessly.",
    examples: [
      "Lead capture & follow-up pipelines",
      "CRM & spreadsheet synchronization",
      "Order & invoice automated workflows",
      "Notifications & automated task routing",
      "Real-time operational dashboards",
      "AI-assisted business operations",
    ],
    techStack: ["n8n", "Airtable", "Webhooks", "PostgreSQL", "WhatsApp API"],
  },
  {
    icon: Globe,
    tag: "BUILD",
    title: "Build the digital experience",
    summary:
      "Create or improve the platforms through which customers discover, interact with, and purchase from your business.",
    examples: [
      "Fast business & service websites",
      "Custom e-commerce storefronts",
      "High-converting landing pages",
      "Client portals & customer hubs",
      "Internal staff tools & admin panels",
      "Full-stack custom web apps",
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Supabase"],
  },
  {
    icon: Cpu,
    tag: "CONNECT",
    title: "Connect intelligence & integrations",
    summary:
      "Make your systems communicate and introduce AI where it has a useful, measurable, and reliable operational role.",
    examples: [
      "REST API & bidirectional webhooks",
      "AI-powered lead qualification agents",
      "Internal knowledge-base assistants",
      "Voice-based customer telephony systems",
      "Automated research & document processing",
      "Custom business logic middleware",
    ],
    techStack: ["OpenRouter", "Gemini", "FastAPI", "Vector DBs", "Telephony APIs"],
  },
];

export function CapabilitiesSection(): ReactNode {
  return (
    <section id="solution" className="relative w-full py-20 sm:py-28 border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Kicker */}
        <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
          Core Capabilities
        </p>

        {/* Headline */}
        <div className="max-w-4xl mb-6">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] text-balance">
            I turn business requirements into working digital systems.
          </h2>
        </div>

        {/* Copy */}
        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed mb-12">
          I work across automation, web development, integrations, and AI to
          build solutions around the way your business operates. You don&apos;t need
          to know which technology to use before contacting me. Tell me what you
          want to improve. I&apos;ll help identify the simplest practical way to
          achieve it.
        </p>

        {/* Three Core Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <FadeIn
                key={cap.tag}
                className="group relative flex flex-col justify-between p-7 rounded-2xl border border-border bg-surface hover:border-accent/40 hover:shadow-md transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-2.5 rounded-xl bg-accent-subtle text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-md border border-accent/20 bg-accent/5 text-[11px] font-semibold text-accent tracking-wide uppercase">
                      {cap.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-foreground mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {cap.summary}
                  </p>

                  <div className="space-y-2 mb-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground/80 block">
                      Typical implementations:
                    </span>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      {cap.examples.map((ex, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                          <span className="text-foreground/80">{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-border/60">
                  <div className="flex flex-wrap gap-1.5">
                    {cap.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-surface-muted text-[11px] font-medium text-foreground/75 border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Link into Deep Services Spoke */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl bg-surface-muted/40 border border-border">
          <div>
            <p className="text-sm font-bold text-foreground">
              Looking for detailed service specifications & indicative pricing?
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Explore custom automation workflows, web applications, and architectural trade-offs.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-accent hover:text-accent-hover transition-colors font-sans shrink-0 min-h-[44px] touch-manipulation"
          >
            <span>Explore All Services & Pricing</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
