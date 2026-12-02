import { WorkSection } from "@/components/sections/work-section";
import { TactileButton } from "@/components/ui/tactile-button";
import { createMetadata } from "@/lib/metadata";
import { PERSONAL_PROJECTS } from "@/lib/work-data";
import { ArrowRight, BarChart3, CheckCircle2, ShieldCheck, Terminal, Zap } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Work & Case Studies · Arif Ali",
  description:
    "Production systems, headless e-commerce storefronts, workflow automations, and personal engineering platforms built by Arif Ali.",
  path: "/work",
});

const TELEMETRY_METRICS = [
  {
    value: "18+ hrs/wk",
    label: "Time Reclaimed",
    detail: "Manual data entry & reconciliation saved per team",
  },
  {
    value: "2,000+",
    label: "SKUs Digitized",
    detail: "Catalog items migrated from offline to headless stores",
  },
  {
    value: "<300ms",
    label: "Audio Latency",
    detail: "Real-time voice streaming on System FRIDAY",
  },
  {
    value: "100%",
    label: "Data Sovereignty",
    detail: "Single-user enclaves & self-hosted workflow engines",
  },
];

export default function WorkPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col w-full pt-28 sm:pt-36">
      {/* Route Header */}
      <section className="relative w-full pb-14 sm:pb-18 border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-5">
              <Zap className="h-3.5 w-3.5" />
              <span>Evidence & Case Studies</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground leading-[1.08] mb-6 text-balance">
              Production Systems in the Wild · Measurable Impact.
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              Every system built has one clear objective: replace manual drag with resilient, automated digital infrastructure that drives business results.
            </p>
          </div>

          {/* Cumulative Telemetry Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 pt-8 border-t border-border">
            {TELEMETRY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="p-5 rounded-2xl bg-surface border border-border shadow-xs"
              >
                <p className="text-2xl sm:text-3xl font-bold font-mono text-accent tabular-nums tracking-tight mb-1">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {metric.label}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {metric.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flagship Client Case Studies Showcase */}
      <WorkSection />

      {/* Dedicated Personal Flagship Systems Section */}
      <section className="w-full py-20 bg-surface border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-accent/10 border border-accent/20 text-accent font-mono text-xs uppercase tracking-wider mb-3">
              <Terminal className="h-3 w-3" />
              <span>Personal Engineering Lab</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3 text-balance">
              Autonomous Systems & Sovereign Enclaves
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              Explorations in low-latency systems programming, voice AI pipelines, and zero-compromise personal productivity architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PERSONAL_PROJECTS.map((project) => (
              <div
                key={project.id}
                className="flex flex-col justify-between p-7 sm:p-8 rounded-2xl bg-surface-muted/30 border border-border hover:border-accent/40 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                      {project.badge}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                      {project.roiMetric}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {project.name}
                  </h3>

                  <p className="text-sm font-medium text-accent mb-4">
                    {project.oneLiner}
                  </p>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {project.architecture}
                  </p>

                  <div className="space-y-2 mb-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-foreground/80 font-mono">
                      System Pillars
                    </p>
                    <ul className="space-y-1.5">
                      {project.keyHighlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <CheckCircle2 className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-border/80">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface border border-border text-foreground/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Standards Callout */}
      <section className="w-full py-16 bg-surface-muted/30 border-t border-border">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="max-w-2xl mb-8">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mb-3">
              Built on 4 Non-Negotiable Engineering Standards
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Every project follows strict production standards to ensure you remain fully independent and free of platform lock-in.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-surface border border-border">
              <ShieldCheck className="h-5 w-5 text-accent mb-3" />
              <h4 className="text-sm font-bold text-foreground mb-1">Data Sovereignty</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You own your database and credentials completely. No intermediary data hostage.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-surface border border-border">
              <CheckCircle2 className="h-5 w-5 text-accent mb-3" />
              <h4 className="text-sm font-bold text-foreground mb-1">Atomic Idempotency</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Every webhook pipeline handles deduplication and retry backoffs safely.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-surface border border-border">
              <BarChart3 className="h-5 w-5 text-accent mb-3" />
              <h4 className="text-sm font-bold text-foreground mb-1">Live Telemetry</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Real-time error logging and instant alert pings on Discord or WhatsApp.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-surface border border-border">
              <ArrowRight className="h-5 w-5 text-accent mb-3" />
              <h4 className="text-sm font-bold text-foreground mb-1">Documented Handoff</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Step-by-step video walk-throughs and architecture diagrams for your team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="w-full py-20 bg-surface-dark text-white border-t border-border-dark">
        <div className="mx-auto w-full max-w-4xl px-6 sm:px-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-balance">
            Have an operational bottleneck to solve?
          </h2>
          <p className="text-base text-white/70 max-w-xl mx-auto mb-8">
            Tell me what your current systems look like, and I will share specific architecture recommendations and case examples.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <TactileButton
              href="/contact"
              label="Discuss Your Project"
              variant="accent"
              statusLed
            />
          </div>
        </div>
      </section>
    </main>
  );
}
