"use client";

import { FadeIn } from "@/components/ui/motion-primitives";
import type { ReactNode } from "react";

const STAGES = [
  {
    step: "01",
    title: "Understand",
    description:
      "We discuss your business, current processes, goals, constraints, and what is currently breaking or slowing down operations.",
    deliverable: "A clear diagnosis of the problem and the targeted business outcome.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "I evaluate the implementation options, determine whether existing tools or custom builds are justified, and define the project scope.",
    deliverable: "A proposed solution architecture, deliverables list, timeline, and transparent estimate.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "The agreed solution is designed, developed, integrated, and tested in milestones with real-time testing against live data.",
    deliverable: "Regular video progress updates and staging previews to review agreed milestones.",
  },
  {
    step: "04",
    title: "Launch",
    description:
      "The system is deployed or integrated into your live production environment, with final configuration, domain routing, and fail-safe alerts.",
    deliverable: "A fully functioning, verified production implementation.",
  },
  {
    step: "05",
    title: "Handover & Support",
    description:
      "I provide recorded video walkthroughs, system documentation, and administrator account handover. Ongoing maintenance can be arranged separately.",
    deliverable: "Complete technical handover, documentation, and the support needed to run the system.",
  },
];

export function ProcessSection(): ReactNode {
  return (
    <section id="process" className="relative w-full py-20 sm:py-28 border-b border-border">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Kicker */}
        <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
          Working Methodology
        </p>

        {/* Headline */}
        <div className="max-w-4xl mb-6">
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] text-balance">
            No confusing handoffs. No building before understanding.
          </h2>
        </div>

        {/* Intro */}
        <p className="text-base sm:text-lg text-muted-foreground max-w-3xl leading-relaxed mb-12">
          A good project starts with clarity. I break the work into defined
          stages so you know what is being built, why it is being built, and
          what happens next.
        </p>

        {/* 5 Stages Connected Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative mb-12">
          {STAGES.map((s, idx) => (
            <FadeIn
              key={s.step}
              className="relative p-6 rounded-2xl border border-border bg-surface flex flex-col justify-between hover:border-accent/40 transition-all shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="h-7 w-7 rounded-lg bg-surface-muted flex items-center justify-center font-mono text-xs font-bold text-accent border border-border tabular-nums">
                    {s.step}
                  </span>
                  <span className="text-[11px] font-mono text-muted-foreground tabular-nums">
                    Stage {idx + 1}/5
                  </span>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-2">
                  {s.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {s.description}
                </p>
              </div>

              <div className="pt-3 border-t border-border/60">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-accent block mb-1">
                  You Receive:
                </span>
                <p className="text-xs font-medium text-foreground leading-snug">
                  {s.deliverable}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
