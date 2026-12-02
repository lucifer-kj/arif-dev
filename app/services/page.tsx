import { ServicesSection } from "@/components/sections/services-section";
import { NichesSection } from "@/components/sections/niches-section";
import { SolutionPathsSection } from "@/components/sections/solution-paths-section";
import { ProcessSection } from "@/components/sections/process-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { TactileButton } from "@/components/ui/tactile-button";
import { createMetadata } from "@/lib/metadata";
import { Layers } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Services & Systems Architecture",
  description:
    "Business process automation, custom web applications, multi-channel webhook synchronizers, and AI ops infrastructure.",
  path: "/services",
});

export default function ServicesPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col w-full pt-28 sm:pt-36">
      {/* Services Route Hero Header */}
      <section className="relative w-full pb-16 sm:pb-20 border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-5">
              <Layers className="h-3.5 w-3.5" />
              <span>Full-Stack Systems & Architecture</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground leading-[1.08] mb-6 text-balance">
              End-to-End Business Systems & Workflow Infrastructure.
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              Eliminate manual data re-entry, disconnected software silos, and brittle integrations.
              Every system is built for zero vendor lock-in, atomic data fidelity, and long-term maintainability.
            </p>
          </div>
        </div>
      </section>

      {/* Flagship Interactive Services Showcase */}
      <ServicesSection />

      {/* Target Niches */}
      <NichesSection />

      {/* Architectural Trade-off Simulator */}
      <SolutionPathsSection />

      {/* 5-Stage Engineering Methodology */}
      <ProcessSection />

      {/* Scope & Indicative Investment Tiers */}
      <PricingSection />

      {/* Bottom Conversion Banner */}
      <section className="w-full py-20 bg-surface-dark text-white border-t border-border-dark">
        <div className="mx-auto w-full max-w-4xl px-6 sm:px-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-balance">
            Ready to scope your business workflow?
          </h2>
          <p className="text-base text-white/70 max-w-xl mx-auto mb-8">
            Let&apos;s review your current software stack and determine whether an automation, custom tool, or simple configuration is the right path.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <TactileButton
              href="/contact"
              label="Schedule Scoping Review"
              variant="accent"
              statusLed
            />
          </div>
        </div>
      </section>
    </main>
  );
}
