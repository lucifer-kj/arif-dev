"use client";

import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, X } from "lucide-react";
import { ShinyText } from "@/components/ui/shiny-text";
import { features, brandStudyConfig } from "@/lib/config";

export function FloatingStudyCta(): ReactNode {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Only show after user has engaged with the page (scrolled down past 300px)
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!features.showFloatingStudyCta || isDismissed || !isVisible) {
    return null;
  }

  return (
    <aside
      aria-label="Brand & Systems Study Consultation"
      className="fixed bottom-4 right-4 sm:bottom-7 sm:right-7 z-40 max-w-[calc(100vw-2rem)] sm:max-w-sm animate-in fade-in slide-in-from-bottom-4 duration-300 pointer-events-auto"
    >
      {/* Mobile Compact Pill View (Under 640px) */}
      <div className="sm:hidden flex items-center gap-2 p-1.5 pl-3 pr-2 rounded-full border border-border/90 bg-surface/95 dark:bg-surface-dark/95 backdrop-blur-md shadow-xl">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>

        <Link
          href="/contact"
          className="flex items-center gap-1.5 text-xs font-bold text-foreground hover:text-accent transition-colors py-1 min-h-[44px]"
        >
          <span>Brand Study</span>
          <span className="text-[10px] font-mono text-muted-foreground font-normal">· 20m</span>
          <ArrowRight className="h-3 w-3 text-accent ml-0.5" />
        </Link>

        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          className="h-7 w-7 rounded-full bg-surface-muted text-muted-foreground hover:text-foreground flex items-center justify-center min-h-[44px] min-w-[32px] transition-colors"
          aria-label="Dismiss consultation prompt"
        >
          <X className="h-3 w-3" />
        </button>
      </div>

      {/* Desktop Expanded Card View (sm: and up) */}
      <div className="hidden sm:block relative group rounded-2xl border border-border/80 bg-surface/95 dark:bg-surface-dark/95 backdrop-blur-md p-4 shadow-xl hover:shadow-2xl hover:border-accent/50 transition-all duration-300">
        {/* Dismiss Button */}
        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-surface-muted border border-border text-muted-foreground hover:text-foreground flex items-center justify-center shadow-xs transition-colors"
          aria-label="Dismiss consultation prompt"
        >
          <X className="h-3 w-3" />
        </button>

        <div className="flex items-start gap-3">
          {/* Beacon Icon */}
          <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent shrink-0 mt-0.5">
            <Sparkles className="h-4 w-4" />
          </div>

          <div className="flex-1 min-w-0 pr-2">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent">
                {brandStudyConfig.badge}
              </span>
            </div>

            <h4 className="text-xs sm:text-sm font-bold text-foreground leading-snug">
              <ShinyText speed={4}>{brandStudyConfig.title}</ShinyText>
            </h4>

            <p className="text-[11px] sm:text-xs text-muted-foreground leading-relaxed mt-1 line-clamp-2">
              We study your workflow and advise whether an automation, an internal tool, or a custom app suits you best.
            </p>

            <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-border/60">
              <span className="text-[10px] font-mono text-muted-foreground">
                ⏱ {brandStudyConfig.duration} · Zero Pressure
              </span>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-accent hover:text-accent-hover transition-colors font-sans group-hover:translate-x-0.5 transform duration-150"
              >
                <span>Request Study</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
