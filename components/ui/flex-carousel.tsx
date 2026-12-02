"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, TrendingUp, ChevronDown } from "lucide-react";
import { TactileButton } from "@/components/ui/tactile-button";

export interface ProjectAccordionItem {
  id: string;
  name: string;
  category: string;
  oneLiner: string;
  bottleneck: string;
  description: string;
  status: string;
  roiMetric: string;
  image: string;
  technologies: string[];
  keyHighlights: string[];
  link?: string;
}

export interface FlexCarouselProps {
  items: ProjectAccordionItem[];
  className?: string;
}

export function FlexCarousel({ items, className = "" }: FlexCarouselProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <div
      className={`w-full flex flex-col lg:flex-row gap-4 min-h-0 lg:min-h-[560px] ${className}`.trim()}
      role="region"
      aria-label="Expanding Project Showcase"
    >
      {items.map((item, idx) => {
        const isActive = activeIndex === idx;

        return (
          <motion.div
            key={item.id}
            layout
            transition={{ type: "spring", stiffness: 220, damping: 25 }}
            onClick={() => setActiveIndex(idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(idx);
              }
            }}
            tabIndex={0}
            role="button"
            aria-expanded={isActive}
            className={`relative rounded-2xl border transition-all duration-300 overflow-hidden select-none cursor-pointer focus-ring flex flex-col justify-between ${
              isActive
                ? "lg:flex-[4.5] bg-surface border-accent shadow-xl ring-2 ring-accent/20 p-6 sm:p-8"
                : "lg:flex-1 bg-surface-muted/50 hover:bg-surface border-border hover:border-foreground/30 p-5"
            }`}
          >
            {/* Top Telemetry Strip */}
            <div className="flex items-center justify-between text-xs pb-3 border-b border-border/80">
              <span className="text-accent font-semibold tracking-wider uppercase text-[11px]">
                {item.category}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                {item.status}
              </span>
            </div>

            {/* Inactive Vertical Spine / Mobile Accordion Trigger */}
            {!isActive && (
              <div className="py-4 lg:py-8 flex flex-row lg:flex-col items-center justify-between h-full gap-4 touch-manipulation">
                <span className="text-base sm:text-lg font-bold text-foreground font-sans tracking-tight">
                  {item.name}
                </span>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-[11px] text-accent font-semibold flex items-center gap-0.5 lg:hidden">
                    <span>Expand</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-accent">
                    0{idx + 1}
                  </span>
                </div>
              </div>
            )}

            {/* Active Expanded Content */}
            {isActive && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="py-4 space-y-5"
              >
                {/* Header & ROI Metric */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                      CASE STUDY // 0{idx + 1}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight mt-0.5">
                      {item.name}
                    </h3>
                    <p className="text-sm font-medium text-accent mt-0.5">
                      {item.oneLiner}
                    </p>
                  </div>

                  <div className="px-3 py-1.5 rounded-xl bg-accent/10 border border-accent/30 flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-accent" />
                    <span className="text-xs font-bold font-mono tabular-nums text-accent">
                      {item.roiMetric}
                    </span>
                  </div>
                </div>

                {/* Screenshot Preview */}
                <div className="relative w-full aspect-[16/9] max-h-[260px] rounded-xl overflow-hidden border border-border shadow-md bg-surface-dark">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 680px"
                    className="object-cover"
                  />
                </div>

                {/* Bottleneck & Description */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20">
                    <span className="font-semibold text-amber-600 dark:text-amber-400 block mb-1 uppercase tracking-wider text-[10px]">
                      Operational Bottleneck Solved:
                    </span>
                    <p className="text-foreground/85 leading-relaxed">
                      {item.bottleneck}
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-surface-muted/60 border border-border">
                    <span className="font-semibold text-muted-foreground block mb-1 uppercase tracking-wider text-[10px]">
                      Engineered System:
                    </span>
                    <p className="text-foreground/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Highlights List */}
                <div>
                  <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block mb-2">
                    Core Technical Subsystems:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-foreground/85">
                    {item.keyHighlights.map((highlight, hIdx) => (
                      <li key={hIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Tags & CTA */}
                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-block px-2.5 py-1 rounded-md text-[11px] font-medium bg-surface-muted border border-border text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <TactileButton
                    href="#contact"
                    label="Discuss Similar Build"
                    variant="primary"
                    icon={ArrowUpRight}
                  />
                </div>
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

export default FlexCarousel;
