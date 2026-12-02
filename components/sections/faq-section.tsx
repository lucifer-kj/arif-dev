"use client";

import { ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";

const FAQS = [
  {
    q: "Do I need to know which technology or tool I need?",
    a: "No. You don't need a technical specification before reaching out. Explain your business bottlenecks, what is taking too long, and what you want to achieve. I will evaluate your setup and recommend the simplest practical implementation.",
  },
  {
    q: "Can you work with the tools my business already uses?",
    a: "Yes, subject to the tools' capabilities, API access, permissions, and technical limitations. I always assess whether existing software can solve the problem before recommending costly replacements.",
  },
  {
    q: "What if I have a limited budget?",
    a: "I will help prioritize the essential requirements and propose a phased implementation. Reducing scope to build a rock-solid first version is always better than compromising the reliability of a bloated build.",
  },
  {
    q: "Do you only work with AI and automation?",
    a: "No. I also build full-stack websites, e-commerce storefronts, custom web applications, database schemas, API integrations, and technical SEO improvements. Automation and AI are tools I use when they serve an actual operational purpose.",
  },
  {
    q: "Can you work with clients outside India?",
    a: "Yes. Remote project collaboration is standard. Communication via asynchronous updates (Loom/Slack) and milestone check-ins ensures smooth execution across international time zones.",
  },
  {
    q: "Do you provide ongoing maintenance?",
    a: "Yes. System monitoring, webhook error checks, API updates, performance optimization, and incremental feature improvements can be arranged through a monthly support retainer.",
  },
  {
    q: "Will I own the website or system after delivery?",
    a: "Yes. Upon completion and final settlement, you receive administrative ownership, codebase repositories, hosting credentials, and documentation. You own your business data and infrastructure.",
  },
  {
    q: "How do we get started?",
    a: "Send a brief summary of what you are trying to improve via the enquiry form or directly on WhatsApp. We will schedule a discovery conversation to discuss requirements, feasibility, and indicative scope.",
  },
];

export function FaqSection(): ReactNode {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative w-full py-20 sm:py-28 bg-surface-muted/20 border-b border-border">
      <div className="mx-auto w-full max-w-4xl px-6 sm:px-10">
        {/* Kicker */}
        <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-3">
          Questions & Answers
        </p>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-6 text-balance">
          Clear answers to common questions.
        </h2>

        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-12">
          Everything you need to know about working together, pricing models, and
          technical ownership.
        </p>

        {/* Accordion List */}
        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="rounded-2xl border border-border bg-surface transition-all overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-foreground pr-4">
                    {faq.q}
                  </span>
                  <div
                    className={`h-7 w-7 rounded-full bg-surface-muted flex items-center justify-center text-muted-foreground shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-accent bg-accent/10" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm sm:text-base text-muted-foreground leading-relaxed border-t border-border/50 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
