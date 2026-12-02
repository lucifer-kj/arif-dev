import { ContactSection } from "@/components/sections/contact-section";
import { FaqSection } from "@/components/sections/faq-section";
import { createMetadata } from "@/lib/metadata";
import { MessageSquare } from "lucide-react";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = createMetadata({
  title: "Contact & Discovery · Direct Consultation",
  description:
    "Schedule an operational systems audit or discuss business process automation with Arif.",
  path: "/contact",
});

export default function ContactPage(): ReactNode {
  return (
    <main id="main-content" className="flex flex-1 flex-col w-full pt-28 sm:pt-36">
      {/* Route Header */}
      <section className="relative w-full pb-10 sm:pb-14 border-b border-border">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-5">
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Direct Discovery & Scoping</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-foreground leading-[1.08] mb-6 text-balance">
              Let&apos;s Build Systems That Make Your Business Run Better.
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              No sales reps or automated bot trees. Every enquiry is reviewed directly by Arif with clear technical and commercial feasibility within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main Qualified Discovery Form */}
      <ContactSection />

      {/* Pre-Sale Objection FAQs */}
      <FaqSection />
    </main>
  );
}
