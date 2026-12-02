"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";
import { useScroll, useTransform, motion, AnimatePresence } from "motion/react";
import {
  Check,
  Clock,
  Database,
  Mail,
  MessageSquare,
  Package,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  N8nLogo,
  ShopifyLogo,
  StripeLogo,
  SupabaseLogo,
  WhatsAppLogo,
} from "@/components/ui/brand-logos";

export interface ScrollExpandCanvasProps {
  className?: string;
}

// 4 Cinematic Storyboard Stages
interface StageInfo {
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: { label: string; value: string }[];
}

const STAGES: Record<1 | 2 | 3 | 4, StageInfo> = {
  1: {
    tag: "STAGE 01 // SMART INGESTION",
    title: "Order Captured & Screened in 4ms",
    subtitle: "Real-time edge event capture with automated risk scoring",
    description:
      "The instant a customer taps Pay on the storefront, webhooks fire without polling delay. Payment authenticity and fraud velocity are validated before touching inventory.",
    metrics: [
      { label: "Webhook Latency", value: "4ms" },
      { label: "Fraud Score", value: "0.02 (Safe)" },
    ],
  },
  2: {
    tag: "STAGE 02 // CONTEXTUAL INTELLIGENCE",
    title: "Checking Customer History, Not Just Order ID",
    subtitle: "PostgreSQL LTV lookup & Claude 3.7 dynamic cognitive routing",
    description:
      "Instead of treating every sale like a stranger, the pipeline queries customer lifetime spend in 8ms. Recognizing a 4th-time Gold VIP, the AI router triggers high-tier fulfillment and direct retention.",
    metrics: [
      { label: "Customer LTV", value: "₹68,400" },
      { label: "Customer Tier", value: "Gold VIP" },
    ],
  },
  3: {
    tag: "STAGE 03 // MULTI-BRANCH EXECUTION",
    title: "Operations, Care & Retention in Parallel",
    subtitle: "Warehouse ERP, WhatsApp dispatch, and dynamic lifecycle email",
    description:
      "Three parallel conduits fire at once: physical inventory locks in the warehouse, the customer gets an instant VIP tracking link on WhatsApp, and a personalized cross-sell email queues automatically.",
    metrics: [
      { label: "Parallel Tasks", value: "4 Active" },
      { label: "Execution Time", value: "18ms" },
    ],
  },
  4: {
    tag: "STAGE 04 // TOTAL BUSINESS HARMONY",
    title: "A Frictionless, Self-Running Business Engine",
    subtitle: "Zero lost leads, zero manual copy-paste, 100% data lock",
    description:
      "From headless Next.js checkout to warehouse dispatch to automated WhatsApp and post-delivery follow-ups. Every system works in unified, continuous harmony.",
    metrics: [
      { label: "Autonomous Rate", value: "100%" },
      { label: "Human Delay", value: "0s" },
    ],
  },
};

export function ScrollExpandCanvas({ className = "" }: ScrollExpandCanvasProps): ReactNode {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState<1 | 2 | 3 | 4>(1);

  // Pinned container scroll progression
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Camera Pan & Zoom across the 1400px × 800px virtual node canvas
  // Waypoint 1 (0.00-0.25): Ingestion (x: 210, y: 370) -> shift canvas +320px, scale 1.35
  // Waypoint 2 (0.25-0.50): Intelligence (x: 560, y: 350) -> shift canvas 0px, scale 1.35
  // Waypoint 3 (0.50-0.75): Parallel Branches (x: 950, y: 390) -> shift canvas -320px, scale 1.25
  // Waypoint 4 (0.75-1.00): Grand Pull-Back -> shift canvas 0px, scale 0.88
  const cameraX = useTransform(
    scrollYProgress,
    [0.0, 0.22, 0.48, 0.72, 0.95],
    ["300px", "300px", "0px", "-300px", "0px"]
  );

  const cameraY = useTransform(
    scrollYProgress,
    [0.0, 0.22, 0.48, 0.72, 0.95],
    ["-20px", "-20px", "0px", "0px", "0px"]
  );

  const cameraScale = useTransform(
    scrollYProgress,
    [0.0, 0.22, 0.48, 0.72, 0.95],
    [1.32, 1.32, 1.35, 1.25, 0.88]
  );

  // Depth-of-Field (DoF) Opacities for the node tiers
  // Tier 1 (Nodes 1, 2: Shopify + Stripe)
  const tier1Opacity = useTransform(scrollYProgress, [0.0, 0.28, 0.45, 0.8], [1, 1, 0.35, 1]);
  const tier1Blur = useTransform(scrollYProgress, [0.0, 0.28, 0.45, 0.8], ["blur(0px)", "blur(0px)", "blur(1.5px)", "blur(0px)"]);

  // Tier 2 (Nodes 3, 4: Supabase + Claude AI Router)
  const tier2Opacity = useTransform(scrollYProgress, [0.15, 0.35, 0.58, 0.75], [0.35, 1, 1, 1]);
  const tier2Blur = useTransform(scrollYProgress, [0.15, 0.35, 0.58, 0.75], ["blur(1.5px)", "blur(0px)", "blur(0px)", "blur(0px)"]);

  // Tier 3 (Nodes 5A, 5B, 6, 7: Output Branches)
  const tier3Opacity = useTransform(scrollYProgress, [0.4, 0.55, 0.75, 1.0], [0.3, 1, 1, 1]);
  const tier3Blur = useTransform(scrollYProgress, [0.4, 0.55, 0.75, 1.0], ["blur(1.5px)", "blur(0px)", "blur(0px)", "blur(0px)"]);

  // Synchronize stage narrative state
  useEffect(() => {
    const unsub = scrollYProgress.on("change", (latest) => {
      if (latest < 0.25) {
        setActiveStage(1);
      } else if (latest < 0.5) {
        setActiveStage(2);
      } else if (latest < 0.75) {
        setActiveStage(3);
      } else {
        setActiveStage(4);
      }
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <motion.section
      ref={containerRef}
      className={`relative w-full min-h-[350vh] bg-[#FBFBFB] dark:bg-[#121316] select-none ${className}`}
    >
      {/* Sticky Pinned Viewport Container */}
      <div className="sticky top-0 h-[100svh] w-full flex items-center justify-center overflow-hidden border-y border-neutral-200 dark:border-neutral-800">
        {/* Authentic n8n 20px Dot-Grid Background Canvas */}
        <div className="absolute inset-0 bg-[radial-gradient(#71717A35_1.2px,transparent_1.2px)] bg-[size:20px_20px] pointer-events-none" />

        {/* Top Floating Controls Bar (Unified responsive bar preventing collisions) */}
        <div className="absolute top-4 sm:top-8 left-4 sm:left-10 right-4 sm:right-10 z-30 pointer-events-none flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/90 dark:bg-[#18191E]/90 border border-neutral-200 dark:border-neutral-800 shadow-md backdrop-blur-md text-[11px] sm:text-xs font-mono">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-semibold text-neutral-800 dark:text-neutral-200 truncate">
              Architecture Walkthrough
            </span>
            <span className="hidden md:inline text-neutral-400">•</span>
            <span className="hidden md:inline text-neutral-500">Scroll to fly through pipeline</span>
          </div>

          {/* Step Indicators */}
          <div className="flex items-center gap-1 sm:gap-1.5 font-mono text-xs shrink-0 bg-white/80 dark:bg-[#18191E]/80 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 px-2 py-1 rounded-full">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                  activeStage === step
                    ? "w-5 sm:w-8 bg-accent"
                    : activeStage > step
                    ? "w-2 sm:w-3 bg-emerald-500"
                    : "w-2 sm:w-3 bg-neutral-300 dark:bg-neutral-700"
                }`}
              />
            ))}
          </div>
        </div>

        {/* THE VIRTUAL CAMERA FRAME (Smoothly pans & scales as you scroll) */}
        <motion.div
          style={{
            x: cameraX,
            y: cameraY,
            scale: cameraScale,
          }}
          className="relative w-[1400px] h-[820px] shrink-0 transform-gpu transition-all duration-75"
        >
          {/* SVG Cubic Bezier Spline Cables */}
          <svg
            viewBox="0 0 1400 820"
            className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-visible"
          >
            <defs>
              <linearGradient id="wireShopifyStripe" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7AB55C" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#635BFF" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="wireShopifySupabase" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7AB55C" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#3ECF8E" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="wireStripeN8n" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#635BFF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#EA4B71" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="wireSupabaseN8n" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3ECF8E" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#EA4B71" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="wireN8nWarehouse" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EA4B71" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#2496ED" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="wireN8nWhatsapp" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EA4B71" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#25D366" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="wireN8nResend" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EA4B71" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0.8" />
              </linearGradient>
              <linearGradient id="wireN8nSlack" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#EA4B71" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#E01E5A" stopOpacity="0.8" />
              </linearGradient>
            </defs>

            {/* Wire 1: Shopify (310, 275) -> Stripe (100, 505) */}
            <path
              d="M 310 275 C 380 275, 40 505, 100 505"
              fill="none"
              stroke="url(#wireShopifyStripe)"
              strokeWidth="2.5"
            />
            {/* Wire 2: Shopify (310, 275) -> Supabase (440, 215) */}
            <path
              d="M 310 275 C 380 275, 370 215, 440 215"
              fill="none"
              stroke="url(#wireShopifySupabase)"
              strokeWidth="2.5"
            />
            {/* Wire 3: Stripe (310, 505) -> n8n AI Router (440, 465) */}
            <path
              d="M 310 505 C 370 505, 380 465, 440 465"
              fill="none"
              stroke="url(#wireStripeN8n)"
              strokeWidth="2.5"
            />
            {/* Wire 4: Supabase (670, 215) -> n8n AI Router (440, 465) */}
            <path
              d="M 670 215 C 750 215, 380 465, 440 465"
              fill="none"
              stroke="url(#wireSupabaseN8n)"
              strokeWidth="2.5"
            />
            {/* Wire 5: n8n AI Router (690, 465) -> Warehouse (880, 135) */}
            <path
              d="M 690 465 C 780 465, 780 135, 880 135"
              fill="none"
              stroke="url(#wireN8nWarehouse)"
              strokeWidth="2.5"
            />
            {/* Wire 6: n8n AI Router (690, 465) -> WhatsApp (880, 315) */}
            <path
              d="M 690 465 C 780 465, 780 315, 880 315"
              fill="none"
              stroke="url(#wireN8nWhatsapp)"
              strokeWidth="2.5"
            />
            {/* Wire 7: n8n AI Router (690, 465) -> Resend (880, 495) */}
            <path
              d="M 690 465 C 780 465, 780 495, 880 495"
              fill="none"
              stroke="url(#wireN8nResend)"
              strokeWidth="2.5"
            />
            {/* Wire 8: n8n AI Router (690, 465) -> Slack (880, 675) */}
            <path
              d="M 690 465 C 780 465, 780 675, 880 675"
              fill="none"
              stroke="url(#wireN8nSlack)"
              strokeWidth="2.5"
            />

            {/* Traveling Pulses Along Wires */}
            <circle r="4" fill="#7AB55C">
              <animateMotion
                path="M 310 275 C 380 275, 370 215, 440 215"
                dur="1.8s"
                repeatCount="indefinite"
              />
            </circle>
            <circle r="4" fill="#635BFF">
              <animateMotion
                path="M 310 505 C 370 505, 380 465, 440 465"
                dur="2.1s"
                repeatCount="indefinite"
              />
            </circle>
            <circle r="4" fill="#EA4B71">
              <animateMotion
                path="M 690 465 C 780 465, 780 135, 880 135"
                dur="2.4s"
                repeatCount="indefinite"
              />
            </circle>
            <circle r="4" fill="#25D366">
              <animateMotion
                path="M 690 465 C 780 465, 780 315, 880 315"
                dur="2.0s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>

          {/* ======================================================== */}
          {/* TIER 1: INGESTION (Node 1: Shopify, Node 2: Stripe)     */}
          {/* ======================================================== */}
          <motion.div
            style={{
              opacity: tier1Opacity,
              filter: tier1Blur,
            }}
            className="contents"
          >
            {/* Node 1: Shopify Storefront Trigger */}
            <div
              style={{ left: "100px", top: "210px" }}
              className="absolute z-10 w-[210px] rounded-xl bg-white dark:bg-[#18191E] border border-neutral-200 dark:border-neutral-800 shadow-xl p-3.5 select-none hover:border-[#7AB55C] transition-all"
            >
              {/* Output Handle */}
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-[#7AB55C]" />
              <div className="absolute -top-2.5 -right-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold shadow-xs">
                <Check className="h-2.5 w-2.5" />
                <span>4ms</span>
              </div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="p-2 rounded-lg bg-[#7AB55C]/15 text-[#7AB55C] shrink-0">
                  <ShopifyLogo size={20} />
                </div>
                <div className="overflow-hidden text-left">
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
                    Shopify Webhook
                  </h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono truncate">
                    order.created trigger
                  </p>
                </div>
              </div>
              <div className="p-2 rounded bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-mono text-[10px] space-y-1">
                <div className="flex justify-between text-neutral-500">
                  <span>Order:</span> <span className="text-neutral-900 dark:text-neutral-200">#ORD-99214</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Value:</span> <span className="text-emerald-500 font-bold">₹18,500</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Customer:</span> <span className="text-neutral-700 dark:text-neutral-300">Aman Verma</span>
                </div>
              </div>
            </div>

            {/* Node 2: Stripe Radar Risk Screener */}
            <div
              style={{ left: "100px", top: "440px" }}
              className="absolute z-10 w-[210px] rounded-xl bg-white dark:bg-[#18191E] border border-neutral-200 dark:border-neutral-800 shadow-xl p-3.5 select-none hover:border-[#635BFF] transition-all"
            >
              {/* Handles */}
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-neutral-400" />
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-[#635BFF]" />
              <div className="absolute -top-2.5 -right-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold shadow-xs">
                <ShieldCheck className="h-2.5 w-2.5" />
                <span>Verified</span>
              </div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="p-2 rounded-lg bg-[#635BFF]/15 text-[#635BFF] shrink-0">
                  <StripeLogo size={20} />
                </div>
                <div className="overflow-hidden text-left">
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
                    Stripe Risk Sieve
                  </h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono truncate">
                    Fraud Velocity Screen
                  </p>
                </div>
              </div>
              <div className="p-2 rounded bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-mono text-[10px] space-y-1">
                <div className="flex justify-between text-neutral-500">
                  <span>Score:</span> <span className="text-emerald-500 font-bold">0.02 (Safe)</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Auth:</span> <span className="text-neutral-700 dark:text-neutral-300">3DS Approved</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Routing:</span> <span className="text-indigo-400 font-semibold">Immediate</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ======================================================== */}
          {/* TIER 2: INTELLIGENCE (Node 3: Supabase, Node 4: n8n AI) */}
          {/* ======================================================== */}
          <motion.div
            style={{
              opacity: tier2Opacity,
              filter: tier2Blur,
            }}
            className="contents"
          >
            {/* Node 3: Supabase Customer LTV Intelligence */}
            <div
              style={{ left: "440px", top: "150px" }}
              className="absolute z-10 w-[230px] rounded-xl bg-white dark:bg-[#18191E] border border-[#3ECF8E]/40 shadow-xl p-3.5 select-none hover:border-[#3ECF8E] transition-all"
            >
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-[#3ECF8E]" />
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-[#3ECF8E]" />
              <div className="absolute -top-2.5 -right-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold shadow-xs">
                <Database className="h-2.5 w-2.5" />
                <span>8ms Query</span>
              </div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="p-2 rounded-lg bg-[#3ECF8E]/15 text-[#3ECF8E] shrink-0">
                  <SupabaseLogo size={20} />
                </div>
                <div className="overflow-hidden text-left">
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
                    Supabase DB
                  </h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono truncate">
                    Customer LTV Profiler
                  </p>
                </div>
              </div>
              <div className="p-2 rounded bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-mono text-[10px] space-y-1">
                <div className="flex justify-between text-neutral-500">
                  <span>Orders:</span> <span className="text-neutral-900 dark:text-neutral-200">4 Previous Orders</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Total LTV:</span> <span className="text-emerald-500 font-bold">₹68,400</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Segment:</span> <span className="text-amber-500 font-bold">GOLD_VIP</span>
                </div>
              </div>
            </div>

            {/* Node 4: Claude 3.7 + n8n Decision Core */}
            <div
              style={{ left: "440px", top: "390px" }}
              className="absolute z-10 w-[250px] rounded-xl bg-white dark:bg-[#18191E] border-2 border-[#EA4B71] ring-4 ring-[#EA4B71]/15 shadow-2xl p-4 select-none"
            >
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-[#EA4B71]" />
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-[#EA4B71]" />
              <div className="absolute -top-3 -right-2 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EA4B71] text-white text-[10px] font-bold shadow-sm">
                <Sparkles className="h-3 w-3" />
                <span>AI Router (12ms)</span>
              </div>
              <div className="flex items-center gap-2.5 mb-2.5">
                <div className="p-2 rounded-lg bg-[#EA4B71]/15 text-[#EA4B71] shrink-0">
                  <N8nLogo size={22} />
                </div>
                <div className="overflow-hidden text-left">
                  <h4 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-100 truncate">
                    Claude 3.7 + n8n Core
                  </h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono truncate">
                    Multi-Branch Cognitive Switch
                  </p>
                </div>
              </div>
              <div className="p-2 rounded bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-mono text-[10px] space-y-1">
                <div className="flex justify-between text-neutral-500">
                  <span>Logic:</span> <span className="text-accent font-semibold">VIP Fast-Track</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Cross-Sell:</span> <span className="text-neutral-900 dark:text-neutral-200">Volume 2 Addon</span>
                </div>
                <div className="flex justify-between text-neutral-500">
                  <span>Forks:</span> <span className="text-emerald-500 font-bold">4 Conduits Firing</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ======================================================== */}
          {/* TIER 3: PARALLEL EXECUTION (Nodes 5A, 5B, 6, 7)         */}
          {/* ======================================================== */}
          <motion.div
            style={{
              opacity: tier3Opacity,
              filter: tier3Blur,
            }}
            className="contents"
          >
            {/* Node 5A: Warehouse ERP & Inventory Lock */}
            <div
              style={{ left: "880px", top: "70px" }}
              className="absolute z-10 w-[220px] rounded-xl bg-white dark:bg-[#18191E] border border-neutral-200 dark:border-neutral-800 shadow-xl p-3 select-none hover:border-[#2496ED] transition-all"
            >
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-[#2496ED]" />
              <div className="absolute -top-2.5 -right-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold shadow-xs">
                <Package className="h-2.5 w-2.5" />
                <span>Stock Locked</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-lg bg-[#2496ED]/15 text-[#2496ED] shrink-0">
                  <Server className="h-4 w-4" />
                </div>
                <div className="overflow-hidden text-left">
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
                    Warehouse ERP
                  </h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono truncate">
                    Priority Dispatch Slip
                  </p>
                </div>
              </div>
              <div className="p-1.5 rounded bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-mono text-[9px] text-neutral-500 space-y-0.5">
                <div>SKU: NAAZ-BK-204 (Qty: 1)</div>
                <div className="text-emerald-500 font-bold">Courier: Bluedart Express Air</div>
              </div>
            </div>

            {/* Node 5B: WhatsApp VIP Concierge */}
            <div
              style={{ left: "880px", top: "250px" }}
              className="absolute z-10 w-[220px] rounded-xl bg-white dark:bg-[#18191E] border border-neutral-200 dark:border-neutral-800 shadow-xl p-3 select-none hover:border-[#25D366] transition-all"
            >
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-[#25D366]" />
              <div className="absolute -top-2.5 -right-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold shadow-xs">
                <Check className="h-2.5 w-2.5" />
                <span>Delivered</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-lg bg-[#25D366]/15 text-[#25D366] shrink-0">
                  <WhatsAppLogo size={18} />
                </div>
                <div className="overflow-hidden text-left">
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
                    WhatsApp Cloud
                  </h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono truncate">
                    VIP Tracking & Care
                  </p>
                </div>
              </div>
              <div className="p-1.5 rounded bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-mono text-[9px] text-neutral-500 space-y-0.5">
                <div>Recipient: +91 98301 XXXXX</div>
                <div className="text-[#25D366] font-bold">Template: vip_priority_dispatch</div>
              </div>
            </div>

            {/* Node 6: Resend AI Lifecycle Email */}
            <div
              style={{ left: "880px", top: "430px" }}
              className="absolute z-10 w-[220px] rounded-xl bg-white dark:bg-[#18191E] border border-neutral-200 dark:border-neutral-800 shadow-xl p-3 select-none hover:border-purple-500 transition-all"
            >
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-purple-500" />
              <div className="absolute -top-2.5 -right-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-purple-500 text-white text-[9px] font-bold shadow-xs">
                <Clock className="h-2.5 w-2.5" />
                <span>Queued +3d</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-lg bg-purple-500/15 text-purple-400 shrink-0">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="overflow-hidden text-left">
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
                    Resend AI Email
                  </h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono truncate">
                    Dynamic Retention Loop
                  </p>
                </div>
              </div>
              <div className="p-1.5 rounded bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-mono text-[9px] text-neutral-500 space-y-0.5">
                <div>AI Personalization: Ready</div>
                <div className="text-purple-400 font-bold">Offer: 15% VIP Cross-Sell</div>
              </div>
            </div>

            {/* Node 7: Slack Ops Live Feed */}
            <div
              style={{ left: "880px", top: "610px" }}
              className="absolute z-10 w-[220px] rounded-xl bg-white dark:bg-[#18191E] border border-neutral-200 dark:border-neutral-800 shadow-xl p-3 select-none hover:border-[#E01E5A] transition-all"
            >
              <div className="absolute -left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-white dark:bg-[#18191E] border-2 border-[#E01E5A]" />
              <div className="absolute -top-2.5 -right-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-white text-[9px] font-bold shadow-xs">
                <Check className="h-2.5 w-2.5" />
                <span>Pushed</span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1.5 rounded-lg bg-[#E01E5A]/15 text-[#E01E5A] shrink-0">
                  <MessageSquare className="h-4 w-4" />
                </div>
                <div className="overflow-hidden text-left">
                  <h4 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 truncate">
                    Slack Ops Channel
                  </h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-mono truncate">
                    Internal Real-Time Feed
                  </p>
                </div>
              </div>
              <div className="p-1.5 rounded bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 font-mono text-[9px] text-neutral-500 space-y-0.5">
                <div>Target: #orders-live</div>
                <div className="text-[#E01E5A] font-bold">⚡ ₹18.5k VIP auto-reconciled</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ======================================================== */}
        {/* FLOATING HUD NARRATIVE CARD (Bottom-Left / Mobile-Optimized) */}
        {/* ======================================================== */}
        <div className="absolute bottom-4 sm:bottom-10 left-4 sm:left-10 right-4 sm:right-auto z-30 pointer-events-none max-w-[calc(100vw-2rem)] sm:max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="p-4 sm:p-6 rounded-2xl bg-white/95 dark:bg-[#14151A]/95 backdrop-blur-xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white shadow-2xl"
            >
              {/* Header Badge */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                  <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-accent">
                    {STAGES[activeStage].tag}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-neutral-400">
                  0{activeStage} / 04
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 className="text-sm sm:text-lg font-bold tracking-tight text-neutral-900 dark:text-white mb-0.5 sm:mb-1 leading-snug">
                {STAGES[activeStage].title}
              </h3>
              <p className="text-[11px] sm:text-xs font-mono text-neutral-500 dark:text-neutral-400 mb-1.5 sm:mb-2">
                {STAGES[activeStage].subtitle}
              </p>

              {/* Description */}
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-3 sm:mb-4 line-clamp-3 sm:line-clamp-none">
                {STAGES[activeStage].description}
              </p>

              {/* Real-Time Telemetry Badges */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-2.5 sm:pt-3 border-t border-neutral-200 dark:border-neutral-800 font-mono text-xs">
                {STAGES[activeStage].metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-1.5 sm:p-2 rounded-lg bg-neutral-100 dark:bg-neutral-900/80 border border-neutral-200/80 dark:border-neutral-800/80"
                  >
                    <span className="block text-[9px] sm:text-[10px] text-neutral-500">{m.label}</span>
                    <span className="font-bold text-accent text-xs sm:text-sm">{m.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
