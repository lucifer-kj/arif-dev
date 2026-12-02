"use client";

import {
  Activity,
  Bot,
  CheckCircle2,
  Database,
  Globe,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";

// Visual Preview 1: Business Process Automation (n8n Workflow Topology)
export function AutomationBentoVisual(): ReactNode {
  return (
    <div className="relative w-full h-full min-h-[220px] rounded-xl bg-gradient-to-br from-neutral-950 via-neutral-900 to-black p-5 text-white overflow-hidden border border-white/10 select-none">
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(217,84,30,0.15)_0,transparent_70%)] pointer-events-none" />

      {/* Header telemetry */}
      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-emerald-400 font-semibold">n8n Engine · Active</span>
        </div>
        <span className="font-mono text-white/50 text-[11px]">1,420 runs / 24h</span>
      </div>

      {/* Mini Node Topology Diagram */}
      <div className="pt-4 flex items-center justify-between gap-2 sm:gap-4">
        {/* Node 1 */}
        <div className="p-3 rounded-lg bg-white/5 border border-white/15 flex flex-col items-center gap-1.5 flex-1">
          <Globe className="h-4 w-4 text-sky-400" />
          <span className="text-[10px] font-mono text-white/80 font-medium">Store Webhook</span>
          <span className="text-[9px] text-emerald-400 font-mono">200 OK</span>
        </div>

        {/* Cable Pulse */}
        <div className="h-0.5 w-6 bg-gradient-to-r from-sky-400 to-accent relative">
          <div className="h-1.5 w-1.5 rounded-full bg-accent absolute -top-0.5 animate-ping" />
        </div>

        {/* Node 2 */}
        <div className="p-3 rounded-lg bg-accent/20 border border-accent/40 flex flex-col items-center gap-1.5 flex-1">
          <Zap className="h-4 w-4 text-accent" />
          <span className="text-[10px] font-mono text-accent font-semibold">n8n Logic</span>
          <span className="text-[9px] text-accent/80 font-mono">18ms Parse</span>
        </div>

        {/* Cable Pulse */}
        <div className="h-0.5 w-6 bg-gradient-to-r from-accent to-emerald-400 relative">
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 absolute -top-0.5" />
        </div>

        {/* Node 3 */}
        <div className="p-3 rounded-lg bg-white/5 border border-white/15 flex flex-col items-center gap-1.5 flex-1">
          <Database className="h-4 w-4 text-emerald-400" />
          <span className="text-[10px] font-mono text-white/80 font-medium">Postgres Sync</span>
          <span className="text-[9px] text-white/60 font-mono">Zero-Loss</span>
        </div>
      </div>

      {/* Footer Metrics */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-white/70 font-mono">
        <span>Delivery Latency: &lt;42ms</span>
        <span className="text-emerald-400 font-bold">99.98% Uptime</span>
      </div>
    </div>
  );
}

// Visual Preview 2: Modern Web Platforms (Next.js Application Dashboard)
export function WebAppsBentoVisual(): ReactNode {
  return (
    <div className="relative w-full h-full min-h-[220px] rounded-xl bg-gradient-to-br from-neutral-950 via-neutral-900 to-black p-5 text-white overflow-hidden border border-white/10 select-none">
      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
        <span className="font-semibold text-white/90">Store Analytics & Orders</span>
        <span className="font-mono text-emerald-400 text-xs font-semibold">+32% MoM</span>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 pt-3">
        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
          <span className="text-[11px] text-white/60 block">Monthly Revenue</span>
          <span className="text-base font-bold font-mono text-white">₹24,78,900</span>
        </div>
        <div className="p-3 rounded-lg bg-white/5 border border-white/10">
          <span className="text-[11px] text-white/60 block">Processed Orders</span>
          <span className="text-base font-bold font-mono text-white">1,248</span>
        </div>
      </div>

      {/* Live Table Rows */}
      <div className="mt-3 space-y-1.5 text-[11px] font-mono">
        <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
          <span className="text-white/80">#SP-7841 · Ananya Das</span>
          <span className="text-emerald-400 font-bold">₹2,499 · Dispatched</span>
        </div>
        <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
          <span className="text-white/80">#SP-7842 · Rohan Mehta</span>
          <span className="text-amber-400 font-bold">₹1,899 · Syncing</span>
        </div>
      </div>
    </div>
  );
}

// Visual Preview 3: Custom API Integrations & Webhooks
export function IntegrationsBentoVisual(): ReactNode {
  return (
    <div className="relative w-full h-full min-h-[220px] rounded-xl bg-gradient-to-br from-neutral-950 via-neutral-900 to-black p-5 text-white overflow-hidden border border-white/10 select-none">
      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
        <div className="flex items-center gap-1.5">
          <Activity className="h-3.5 w-3.5 text-accent" />
          <span className="font-mono text-accent font-semibold">Live Webhook Log</span>
        </div>
        <span className="font-mono text-emerald-400 text-[11px]">200 OK · 24ms</span>
      </div>

      {/* Request Stream */}
      <div className="mt-3 space-y-2 text-[11px] font-mono">
        <div className="p-2.5 rounded-lg bg-black/60 border border-white/10">
          <div className="flex items-center justify-between text-white/70">
            <span className="text-emerald-400 font-bold">POST</span>
            <span>/api/v2/orders/dispatch</span>
            <span className="text-white/40">12:44:02</span>
          </div>
          <p className="mt-1 text-[10px] text-white/50 truncate">
            {`{"order_id": "SP-9921", "whatsapp_sent": true, "carrier": "Bluedart"}`}
          </p>
        </div>

        <div className="p-2.5 rounded-lg bg-black/60 border border-white/10">
          <div className="flex items-center justify-between text-white/70">
            <span className="text-sky-400 font-bold">POST</span>
            <span>/webhooks/payment/razorpay</span>
            <span className="text-white/40">12:43:58</span>
          </div>
          <p className="mt-1 text-[10px] text-white/50 truncate">
            {`{"event": "payment.captured", "amount": 35000, "status": "success"}`}
          </p>
        </div>
      </div>
    </div>
  );
}

// Visual Preview 4: AI-Powered Operations & Intelligent Triage
export function AIOpsBentoVisual(): ReactNode {
  return (
    <div className="relative w-full h-full min-h-[220px] rounded-xl bg-gradient-to-br from-neutral-950 via-neutral-900 to-black p-5 text-white overflow-hidden border border-white/10 select-none">
      <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
        <div className="flex items-center gap-1.5">
          <Bot className="h-3.5 w-3.5 text-purple-400" />
          <span className="font-mono text-purple-400 font-semibold">AI Extraction Pipeline</span>
        </div>
        <span className="font-mono text-white/60 text-[11px]">Model: GPT-4o / Claude</span>
      </div>

      {/* Extraction Process */}
      <div className="mt-3 p-3 rounded-lg bg-white/5 border border-white/10 space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-white/80 font-medium">Document: Vendor_Invoice_89.pdf</span>
          <span className="text-emerald-400 font-mono text-[10px]">Confidence 99.8%</span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono pt-1 text-white/70">
          <div className="p-1.5 rounded bg-black/40 border border-white/5">
            Vendor: Acme Supplies Ltd
          </div>
          <div className="p-1.5 rounded bg-black/40 border border-white/5">
            Total: ₹45,200.00
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1 text-[10px] text-purple-300 font-mono">
          <CheckCircle2 className="h-3 w-3 text-purple-400" />
          <span>Auto-reconciled with Tally ERP and marked approved</span>
        </div>
      </div>
    </div>
  );
}
