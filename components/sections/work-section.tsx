"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FlexCarousel } from "@/components/ui/flex-carousel";
import { CLIENT_PROJECTS } from "@/lib/work-data";

export interface WorkSectionProps {
  limit?: number;
  showLinkToWork?: boolean;
}

export function WorkSection({
  limit,
  showLinkToWork = false,
}: WorkSectionProps = {}): ReactNode {
  const displayProjects = limit ? CLIENT_PROJECTS.slice(0, limit) : CLIENT_PROJECTS;

  return (
    <section
      id="work"
      className="relative w-full py-20 sm:py-28 border-b border-border bg-surface-muted/20"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
            Case Studies & Systems
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-4 text-balance">
            Real systems built for operational impact.
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed text-balance">
            A selection of live pipelines, custom platforms, and automation conduits
            engineered to eliminate manual drag and scale business output.
          </p>
        </div>

        {/* Primary FlexCarousel Showcase - Single Unified View */}
        <FlexCarousel items={displayProjects} />

        {/* Optional Link to Full Work Page */}
        {showLinkToWork && (
          <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl bg-surface border border-border shadow-xs">
            <div>
              <p className="text-sm font-bold text-foreground">
                Want to see all production implementations & telemetry metrics?
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Explore case studies with latency audits, architecture diagrams, and quantified ROI.
              </p>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-accent hover:text-accent-hover transition-colors font-sans shrink-0 min-h-[44px] touch-manipulation"
            >
              <span>View All Production Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
