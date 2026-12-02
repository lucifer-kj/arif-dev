"use client";

import type { ReactNode } from "react";
import { features } from "@/lib/config";
import { Play, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

export interface VideoWalkthroughItem {
  id: string;
  title: string;
  businessCategory: string;
  duration: string;
  summary: string;
  youtubeId?: string; // e.g. "dQw4w9WgXcQ"
  chapters: string[];
  keyHighlight: string;
}

export const VIDEO_SHOWCASES: VideoWalkthroughItem[] = [
  {
    id: "n8n-shopify-sync",
    title: "How I Built a Real-Time Shopify to WhatsApp Sync Conduit (Under 50ms)",
    businessCategory: "E-Commerce Automation",
    duration: "4:20",
    summary:
      "A complete technical walkthrough of the webhook ingestion engine, event deduplication in PostgreSQL, and automated customer recovery sequence.",
    youtubeId: "", // Add YouTube ID when video uploaded
    chapters: [
      "0:00 The Offline Ledger Problem",
      "1:12 Webhook Ingestion & Payload Validation",
      "2:30 PostgreSQL Deduplication Logic",
      "3:45 Live WhatsApp Recovery Demonstration",
    ],
    keyHighlight: "Sub-50ms execution latency · 99.8% sync accuracy",
  },
  {
    id: "servicem8-client-portal",
    title: "Architecting a Secure Field Service Client Portal with ServiceM8 REST API",
    businessCategory: "Workflow Integration",
    duration: "5:15",
    summary:
      "Deep dive into the server-side OAuth2 proxy architecture that eliminated 15+ hours weekly of repetitive client status calls.",
    youtubeId: "",
    chapters: [
      "0:00 Field Staff Bottlenecks",
      "1:30 ServiceM8 API Token Protection",
      "3:10 Client Portal UI & Ticket History",
      "4:25 Real-World Office ROI",
    ],
    keyHighlight: "15 hours saved weekly · Zero credential exposure",
  },
];

export function VideoShowcaseSection(): ReactNode {
  // Feature switch: if disabled in config, render nothing
  if (!features.showVideoShowcase) {
    return null;
  }

  return (
    <section
      id="video-walkthroughs"
      className="relative w-full py-20 sm:py-28 border-b border-border bg-surface-muted/30"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Kicker */}
        <div className="flex items-center gap-2 mb-3">
          <span className="p-1.5 rounded-md bg-accent/10 border border-accent/20 text-accent">
            <Play className="h-3.5 w-3.5 fill-accent" />
          </span>
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">
            Video Demonstrations & Code Audits
          </p>
        </div>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-4 text-balance">
          Watch Real Systems & Workflows in Action.
        </h2>

        <p className="max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed mb-12 text-balance">
          Technical thinking explained in plain English. Watch short walkthroughs showing the actual code, databases, and pipelines deployed for real businesses.
        </p>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {VIDEO_SHOWCASES.map((video) => (
            <div
              key={video.id}
              className="rounded-2xl border border-border bg-surface overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Video Facade / Thumbnail Container */}
                <div className="relative aspect-video w-full bg-surface-dark flex items-center justify-center group overflow-hidden border-b border-border">
                  {video.youtubeId ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-radial from-neutral-900 to-black text-white select-none">
                      <div className="h-14 w-14 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent mb-3 group-hover:scale-110 transition-transform">
                        <Play className="h-6 w-6 fill-accent ml-0.5" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-white/90">
                        Video Walkthrough Staged
                      </span>
                      <span className="text-[11px] text-white/50 mt-1">
                        Recording in progress · Chapter outline below
                      </span>
                    </div>
                  )}

                  <div className="absolute top-3 right-3 px-2 py-1 rounded bg-black/70 backdrop-blur-xs text-[10px] font-mono text-white flex items-center gap-1.5">
                    <Clock className="h-3 w-3" />
                    <span>{video.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent px-2 py-0.5 rounded bg-accent/10 border border-accent/20">
                      {video.businessCategory}
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      {video.keyHighlight}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground leading-snug mb-2">
                    {video.title}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                    {video.summary}
                  </p>

                  {/* Chapters */}
                  <div className="pt-3 border-t border-border">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground block mb-2">
                      Chapters Covered:
                    </span>
                    <ul className="space-y-1">
                      {video.chapters.map((ch) => (
                        <li
                          key={ch}
                          className="text-[11px] font-mono text-foreground/80 flex items-center gap-2"
                        >
                          <span className="h-1 w-1 rounded-full bg-accent" />
                          <span>{ch}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-4 bg-surface-muted/40 border-t border-border flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  Interested in this architecture?
                </span>
                <Link
                  href="/contact"
                  className="font-semibold text-accent hover:text-accent-hover transition-colors inline-flex items-center gap-1 min-h-[44px]"
                >
                  <span>Request Brand Study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
