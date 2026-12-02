import { HeroCtas } from "./hero-ctas";
import { InteractiveWorkflowCanvas } from "./interactive-workflow-canvas";
import { TechText } from "@/components/ui/tech-text";
import { ShinyText } from "@/components/ui/shiny-text";
import { FadeIn } from "@/components/ui/motion-primitives";
import type { ReactNode } from "react";

export function Hero(): ReactNode {
  return (
    <section className="relative w-full pt-32 pb-16 sm:pt-40 sm:pb-24 border-b border-border/50">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Top Kicker & Live Availability */}
        <FadeIn className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <p className="text-xs font-semibold tracking-widest uppercase text-accent">
            Freelance Web Developer & AI Specialist · Kolkata, India
          </p>

          <div className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <ShinyText speed={5} className="font-medium">
              Available for Brand & Systems Studies
            </ShinyText>
          </div>
        </FadeIn>

        {/* Main Headline with Optical Balance */}
        <div className="max-w-4xl mb-8">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.08] text-balance">
            <span className="block">Build better systems.</span>
            <span className="block text-accent">
              <TechText text="Run a better business." />
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl leading-relaxed text-muted-foreground max-w-3xl text-balance">
            I help independent brands, e-commerce stores, and growing businesses replace manual chaos
            with fast Next.js web applications, headless Shopify storefronts, event-driven n8n automations,
            and practical AI tools.
          </p>

          <div className="mt-8">
            <HeroCtas />
          </div>
        </div>

        {/* The Live Interactive Workflow Canvas */}
        <FadeIn delay={0.2} className="mt-12 w-full">
          <InteractiveWorkflowCanvas />
        </FadeIn>
      </div>
    </section>
  );
}
