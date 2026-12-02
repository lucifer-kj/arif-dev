import { AboutSection } from "@/components/sections/about-section";
import { TactileButton } from "@/components/ui/tactile-button";
import { createMetadata } from "@/lib/metadata";
import { UserCheck } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "About Arif Ali · Freelance Web Developer & AI Specialist",
  description:
    "Freelance web developer and AI specialist based in Kolkata, India. Building high-performance Next.js websites, headless Shopify architectures, and practical AI systems.",
  path: "/about",
});

const OPERATING_PRINCIPLES = [
  {
    title: "Surgical Simplicity",
    description:
      "I never build a complex custom web application when a well-configured n8n pipeline, headless Shopify setup, or direct database query solves 100% of the operational requirement.",
  },
  {
    title: "Data Sovereignty",
    description:
      "You own your database, environment variables, credentials, and API access completely. No hostage middleware or vendor lock-in.",
  },
  {
    title: "Zero Bullshit Tech Debt",
    description:
      "Every workflow includes explicit error paths, schema validations, and fallback alerting. We don't ship brittle 'happy path only' scripts.",
  },
  {
    title: "Single Point of Accountability",
    description:
      "When you hire me, you work directly with the developer writing the code and architecting the system. No account managers or outsourced junior teams.",
  },
];

const TOOLING_STACK = [
  { name: "Next.js 16", category: "Full-Stack Web" },
  { name: "React 19", category: "Modern Frontend" },
  { name: "TypeScript", category: "Type-Safe Logic" },
  { name: "Shopify Storefront API", category: "Headless E-Commerce" },
  { name: "n8n Self-Hosted", category: "Workflow Engine" },
  { name: "Supabase & PostgreSQL", category: "Relational DB & RLS" },
  { name: "Rust", category: "High-Performance Systems" },
  { name: "Docker & Linux", category: "Self-Hosting VPS" },
  { name: "Tailwind CSS v4", category: "Modern UI System" },
  { name: "Firebase", category: "Auth & Cloud Services" },
];

export default function AboutPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col w-full pt-28 sm:pt-36">
      {/* Route Header */}
      <section className="relative w-full pb-14 sm:pb-18 border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-5">
              <UserCheck className="h-3.5 w-3.5" />
              <span>Freelance Web Developer & AI Specialist</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground leading-[1.08] mb-6 text-balance">
              Building Websites, Automations & AI That Actually Work.
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              Based in Kolkata, India (IST), working with ambitious e-commerce brands, growing agencies, and operational leaders globally.
            </p>
          </div>
        </div>
      </section>

      {/* Flagship About Section with Interactive 3D Physics Lanyard */}
      <AboutSection />

      {/* 4 Core Operating Principles */}
      <section className="w-full py-20 bg-surface border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">
              Operating Standard
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
              How I Approach Every Engagement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {OPERATING_PRINCIPLES.map((principle, index) => (
              <div
                key={principle.title}
                className="p-6 sm:p-8 rounded-2xl bg-surface-muted/40 border border-border flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-mono text-xs font-bold text-accent px-2 py-0.5 rounded bg-accent/10 border border-accent/20">
                      0{index + 1}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-foreground">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Tooling & Infrastructure Stack */}
      <section className="w-full py-20 bg-surface-muted/20 border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">
              Technology Stack
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground text-balance">
              Tools Chosen for Reliability, Not Hype
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TOOLING_STACK.map((tool) => (
              <div
                key={tool.name}
                className="p-5 rounded-xl bg-surface border border-border shadow-xs"
              >
                <p className="text-xs font-mono text-accent uppercase tracking-wider mb-1">
                  {tool.category}
                </p>
                <p className="text-sm sm:text-base font-bold text-foreground">
                  {tool.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="w-full py-20 bg-surface-dark text-white">
        <div className="mx-auto w-full max-w-4xl px-6 sm:px-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 text-balance">
            Want to see how we can work together?
          </h2>
          <p className="text-base text-white/70 max-w-xl mx-auto mb-8">
            Tell me about your business bottlenecks or current software friction. I will reply within 24 hours with practical next steps.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <TactileButton
              href="/contact"
              label="Get In Touch"
              variant="accent"
              statusLed
            />
          </div>
        </div>
      </section>
    </main>
  );
}
