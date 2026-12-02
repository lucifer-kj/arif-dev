import { Hero } from "@/components/hero/hero";
import { LogoLoop } from "@/components/ui/logo-loop";
import { ProblemSection } from "@/components/sections/problem-section";
import { ScrollExpandCanvas } from "@/components/ui/scroll-expand-canvas";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { WorkflowBlueprintsSection } from "@/components/sections/workflow-blueprints-section";
import { VideoShowcaseSection } from "@/components/sections/video-showcase-section";
import { WorkSection } from "@/components/sections/work-section";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { createMetadata, siteConfig } from "@/lib/metadata";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Arif Ali · Freelance Web Developer & AI Specialist",
  description: `${siteConfig.title} ${siteConfig.description}`,
  path: "/",
});

export default function HomePage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col w-full">
      {/* Scene 01: Hero with Interactive Workflow Canvas */}
      <Hero />

      {/* Technology Strip Loop with Official Brand Marks */}
      <LogoLoop />

      {/* Scene 02: Operational Friction & Problem Statement */}
      <ProblemSection />

      {/* Scene 03: 3-Card Storyboard Bridge (40-Frame Scrub to Automated Pipeline) */}
      <ScrollExpandCanvas />

      {/* Scene 04: Solution / Core Capabilities Summary */}
      <CapabilitiesSection />

      {/* Modular Staged Sections (Switched via lib/config.ts features) */}
      <WorkflowBlueprintsSection />
      <VideoShowcaseSection />

      {/* Scene 05: Flagship Case Studies Spotlight */}
      <WorkSection limit={2} showLinkToWork={true} />

      {/* Scene 06: About Arif & Operating Philosophy */}
      <AboutSection showLinkToAbout={true} />

      {/* Scene 07: Direct Project Discovery Form */}
      <ContactSection />
    </main>
  );
}
