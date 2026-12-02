"use client";

import { VariableProximity } from "@/components/ui/variable-proximity";
import { FadeIn } from "@/components/ui/motion-primitives";
import { Copy, Layers, MonitorOff, HelpCircle, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

const PROBLEMS = [
  {
    icon: Copy,
    number: "01",
    title: "Too much repetitive work",
    description:
      "Tasks that should happen automatically still depend on someone remembering to do them manually.",
    impact: "Lost hours every week on copy-paste and manual reconciliations.",
  },
  {
    icon: Layers,
    number: "02",
    title: "Disconnected tools",
    description:
      "Your website, CRM, spreadsheets, payment system, and communication channels don't share information properly.",
    impact: "Data silos, duplicate entries, and inconsistent customer records.",
  },
  {
    icon: MonitorOff,
    number: "03",
    title: "Digital experiences that hold you back",
    description:
      "An outdated website, a difficult checkout, or a limited platform creates friction for customers and employees.",
    impact: "Lower conversion rates, lost leads, and degraded brand credibility.",
  },
  {
    icon: HelpCircle,
    number: "04",
    title: "Technology without a clear purpose",
    description:
      "New tools are adopted without a proper plan, creating more complexity and overhead instead of fixing the root problem.",
    impact: "Bloated monthly SaaS bills and software teams dread using.",
  },
];

export function ProblemSection(): ReactNode {
  return (
    <section id="problem" className="relative w-full py-20 sm:py-28 bg-surface-muted/20 border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Kicker */}
        <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
          Operational Friction
        </p>

        {/* Dynamic Headline with Variable Proximity interaction */}
        <div className="max-w-4xl mb-6">
          <VariableProximity
            label="Your business shouldn't run on a pile of disconnected tools."
            as="h2"
            className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] text-balance"
            fromWeight={500}
            toWeight={800}
            radius={160}
          />
        </div>

        {/* Narrative Copy */}
        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed mb-12">
          You probably don&apos;t need another dashboard, another subscription, or
          another complicated platform. You need the things you already use to
          work together. Leads coming from different channels. Orders being
          copied manually. Customers waiting for replies. Teams switching
          between spreadsheets and applications. Business information scattered
          across multiple systems. These small inefficiencies turn into lost
          time, missed opportunities, and unnecessary operating costs.
        </p>

        {/* Four Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          {PROBLEMS.map((item) => {
            const Icon = item.icon;
            return (
              <FadeIn
                key={item.number}
                className="group relative p-6 sm:p-8 rounded-2xl border border-border bg-surface transition-all duration-200 hover:border-accent/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-accent-subtle text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-muted-foreground/80 tabular-nums">
                    {item.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {item.description}
                </p>

                <div className="pt-3 border-t border-border/60 flex items-start gap-2 text-xs">
                  <span className="font-semibold text-accent shrink-0">Impact:</span>
                  <span className="text-foreground/85 font-medium">{item.impact}</span>
                </div>
              </FadeIn>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <FadeIn className="p-6 sm:p-8 rounded-2xl border border-border bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xs">
          <div className="max-w-xl">
            <h4 className="text-lg sm:text-xl font-bold text-foreground mb-1 text-balance">
              The goal isn&apos;t to add more technology. It&apos;s to make the technology you use <span className="text-accent underline decoration-accent/40 underline-offset-4">actually work for your business</span>.
            </h4>
          </div>
          <a
            href="#solution"
            className="focus-ring inline-flex items-center gap-2 py-2 px-3 rounded-lg -my-2 -mx-3 text-sm font-semibold text-accent hover:text-accent-hover transition-colors shrink-0 min-h-[44px] touch-manipulation"
          >
            <span>See how it connects</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}
