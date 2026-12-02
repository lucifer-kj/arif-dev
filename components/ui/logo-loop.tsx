"use client";

import type { ReactNode } from "react";
import { BRAND_LOGOS } from "@/components/ui/brand-logos";

export function LogoLoop({ className = "" }: { className?: string }): ReactNode {
  // Triple the items to ensure seamless infinite looping
  const loopItems = [...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <div
      aria-label="Technology Stack"
      className={`relative w-full overflow-hidden py-6 border-y border-border bg-surface-muted/20 select-none ${className}`}
    >
      {/* Edge Gradients for Smooth Fade In/Out */}
      <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-r from-background via-background/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 bg-gradient-to-l from-background via-background/80 to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex w-max items-center gap-10 sm:gap-14 animate-marquee hover:[animation-play-state:paused]">
        {loopItems.map((item, idx) => {
          const Logo = item.Component;
          return (
            <div
              key={`${item.name}-${idx}`}
              className="flex items-center justify-center transition-all duration-300 opacity-70 hover:opacity-100 hover:scale-110 cursor-default"
              title={item.name}
            >
              <Logo size={28} className={`transition-colors duration-200 text-foreground/80 ${item.hoverClass || ""}`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
