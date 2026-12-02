"use client";

import { ArrowRight, MessageSquare } from "lucide-react";
import Link from "next/link";
import { personalData } from "@/lib/personal-data";
import type { ReactNode } from "react";

export function HeroCtas(): ReactNode {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        {/* Primary CTA - High-Converting Consultative Trigger */}
        <Link
          href="/contact"
          className="focus-ring inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-accent-hover hover:shadow-md active:scale-[0.98] min-h-[44px] touch-manipulation"
        >
          <span>Schedule Brand & Systems Study</span>
          <ArrowRight className="h-4 w-4" />
        </Link>

        {/* Secondary CTA */}
        <Link
          href="/work"
          className="focus-ring inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-semibold text-foreground shadow-xs transition-all hover:bg-surface-muted hover:border-foreground/30 active:scale-[0.98] min-h-[44px] touch-manipulation"
        >
          <span>Explore my work</span>
        </Link>

        {/* Direct WhatsApp Channel */}
        <a
          href={personalData.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring inline-flex items-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-800 dark:text-emerald-300 transition-colors hover:bg-emerald-500/15 active:scale-[0.98] min-h-[44px] touch-manipulation"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          <span>WhatsApp Line</span>
        </a>
      </div>

      {/* Process Cadence */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground pt-1">
        <span className="font-medium text-foreground/80">1. Brand & Operations Study</span>
        <span aria-hidden="true" className="text-muted-foreground/60">→</span>
        <span className="font-medium text-foreground/80">2. Architecture Trade-Offs</span>
        <span aria-hidden="true" className="text-muted-foreground/60">→</span>
        <span className="font-medium text-foreground/80">3. Automation or Internal Tool</span>
      </div>
    </div>
  );
}
