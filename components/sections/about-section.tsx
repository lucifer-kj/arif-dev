"use client";

import { Lanyard } from "@/components/ui/lanyard";
import { TactileButton } from "@/components/ui/tactile-button";
import { personalData } from "@/lib/personal-data";
import {
  MapPin,
  Clock,
  Check,
  Globe2,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import type { ReactNode } from "react";

export interface AboutSectionProps {
  showLinkToAbout?: boolean;
}

export function AboutSection({ showLinkToAbout = false }: AboutSectionProps = {}): ReactNode {
  return (
    <section
      id="about"
      className="relative w-full py-20 sm:py-28 bg-surface-muted/20 border-b border-border overflow-hidden"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 7 Columns: Personal Narrative & Philosophy */}
          <div className="lg:col-span-7">
            {/* Kicker */}
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
              Independent Ownership
            </p>

            {/* Headline */}
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-6 text-balance">
              Technical thinking. Business-first execution.
            </h2>

            {/* Narrative Body Copy */}
            <div className="space-y-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                I&apos;m Arif Ali, a freelance web developer and AI specialist based in Kolkata, India.
              </p>
              <p>
                My work sits at the intersection of modern frontend development,
                workflow automation, and practical AI systems. I bridge the gap
                between polished visual interfaces and deep backend integrations—building
                fast Next.js applications backed by automated pipelines that do the heavy lifting.
              </p>
              <p>
                Whether it&apos;s modernizing a heritage publisher with headless Shopify,
                syncing field service operations with ServiceM8, or deploying high-throughput
                n8n lead intelligence workflows, I focus on solutions that solve genuine business bottlenecks.
              </p>
              <p className="font-medium text-foreground">
                When you work with me, you collaborate directly with the developer writing the code
                and architecting the system—no account managers, no junior handoffs, and zero lost context.
              </p>
            </div>

            {/* Quick Principles */}
            <div className="mt-8 pt-6 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-foreground/85">
                <Check className="h-4 w-4 text-accent shrink-0" />
                <span className="font-medium">Single point of ownership</span>
              </div>
              <div className="flex items-center gap-2 text-foreground/85">
                <Check className="h-4 w-4 text-accent shrink-0" />
                <span className="font-medium">Transparent scope & fixed milestones</span>
              </div>
              <div className="flex items-center gap-2 text-foreground/85">
                <Check className="h-4 w-4 text-accent shrink-0" />
                <span className="font-medium">Documented code & clean handovers</span>
              </div>
              <div className="flex items-center gap-2 text-foreground/85">
                <Check className="h-4 w-4 text-accent shrink-0" />
                <span className="font-medium">Pragmatic technology selection</span>
              </div>
            </div>

            {/* Location & Timezone Details Bar */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-muted-foreground">
              <div className="p-3.5 rounded-xl bg-surface border border-border">
                <div className="flex items-center gap-1.5 text-foreground font-semibold mb-1">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  <span>Kolkata, India</span>
                </div>
                <span>Base Location (IST)</span>
              </div>

              <div className="p-3.5 rounded-xl bg-surface border border-border">
                <div className="flex items-center gap-1.5 text-foreground font-semibold mb-1">
                  <Globe2 className="h-3.5 w-3.5 text-accent" />
                  <span>Worldwide Remote</span>
                </div>
                <span>Client Availability</span>
              </div>

              <div className="p-3.5 rounded-xl bg-surface border border-border">
                <div className="flex items-center gap-1.5 text-foreground font-semibold mb-1">
                  <Clock className="h-3.5 w-3.5 text-accent" />
                  <span>Direct Model</span>
                </div>
                <span>No Agency Middlemen</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <TactileButton
                href="/contact"
                label="Let's talk about your project"
                variant="accent"
                index="07"
                icon={ArrowRight}
                statusLed={true}
              />

              {showLinkToAbout && (
                <TactileButton
                  href="/about"
                  label="Principles & Philosophy"
                  variant="secondary"
                  icon={ArrowRight}
                />
              )}

              <TactileButton
                href={personalData.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                label="WhatsApp Line"
                variant="ghost"
                icon={MessageSquare}
              />
            </div>
          </div>

          {/* Right 5 Columns: Interactive 3D Lanyard ID Badge */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="text-center mb-2 text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Click and drag to swing badge</span>
            </div>

            <div className="w-full max-w-[360px] rounded-3xl border border-border bg-surface/50 backdrop-blur-xs shadow-md overflow-hidden p-2">
              <Lanyard
                cardColor="#141414"
                strapColor="#D9541E"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
