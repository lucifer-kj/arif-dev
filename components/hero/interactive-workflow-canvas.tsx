"use client";

import {
  useCallback,
  useMemo,
  useState,
  useRef,
  useEffect,
  type ReactNode,
} from "react";
import {
  ReactFlow,
  Background,
  Controls,
  Handle,
  Position,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  addEdge,
  type NodeProps,
  type Edge,
  type Node,
  type Connection,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  ExternalLink,
  Globe,
  Milestone,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  X,
  Zap,
} from "lucide-react";
import { N8nLogo, ShopifyLogo } from "@/components/ui/brand-logos";

// ============================================================================
// HUMAN-FRIENDLY NODE CONFIGURATION & EXECUTION DATA (NO RAW JSON)
// Modeled directly from the live n8n node modal interface
// ============================================================================
interface NodeParamField {
  label: string;
  type: "text" | "select" | "toggle" | "headers" | "conditions" | "code_summary";
  value: string;
  extra?: { name: string; value: string }[] | string[];
}

interface NodeDetailSpec {
  id: string;
  name: string;
  nodeTypeTag: string;
  iconType: "shopify" | "if" | "http" | "code";
  inputSourceNode: string;
  inputSummary: { label: string; value: string }[];
  parameters: NodeParamField[];
  outputSummary: { label: string; value: string; highlight?: boolean }[];
  executionTime: string;
  status: "Success (200 OK)" | "Passed (True)" | "Ready / Awaiting";
}

const N8N_NODE_SPECS: Record<string, NodeDetailSpec> = {
  "shopify-trigger": {
    id: "shopify-trigger",
    name: "Shopify Trigger (Order Created)",
    nodeTypeTag: "n8n-nodes-base.shopifyTrigger (v1.0)",
    iconType: "shopify",
    inputSourceNode: "Shopify Storefront Webhook",
    inputSummary: [
      { label: "Trigger Event", value: "New order placed by customer" },
      { label: "Webhook Source", value: "https://arifsystems.dev (Shopify Admin)" },
      { label: "Payload Status", value: "Verified HMAC SHA-256 Signature" },
    ],
    parameters: [
      { label: "Authentication", type: "select", value: "OAuth2 (NDB Store)" },
      { label: "Topic", type: "select", value: "orders/create" },
      { label: "API Version", type: "text", value: "2024-10 (Latest)" },
      { label: "Webhook Endpoint", type: "text", value: "https://n8n.arifsystems.dev/webhook/shopify-order-created" },
    ],
    outputSummary: [
      { label: "Order Number", value: "#1042", highlight: true },
      { label: "Customer Name", value: "Aditya Roy" },
      { label: "Total Amount", value: "₹4,250.00 (Prepaid)" },
      { label: "Delivery City", value: "Kolkata, WB (700017)" },
      { label: "Line Items Count", value: "2 products (Leather Pad, Cable Clips)" },
    ],
    executionTime: "4ms",
    status: "Success (200 OK)",
  },
  "if-shipping-address": {
    id: "if-shipping-address",
    name: "Is Shipping Address Present?",
    nodeTypeTag: "n8n-nodes-base.if (v2.2)",
    iconType: "if",
    inputSourceNode: "Shopify Trigger (Order Created)",
    inputSummary: [
      { label: "Received Object", value: "Order #1042" },
      { label: "Postal Code", value: "700017" },
      { label: "Street Address", value: "42 Park Circus Avenue, Suite 4B" },
    ],
    parameters: [
      {
        label: "Evaluation Rules",
        type: "conditions",
        value: "Strict AND Combinator",
        extra: [
          "Rule 1: shipping_address.zip ➔ is not empty [Passed ✓: 700017]",
          "Rule 2: shipping_address.address1 ➔ is not empty [Passed ✓: 42 Park Circus]",
        ],
      },
      { label: "Case Sensitive", type: "toggle", value: "true" },
      { label: "Type Validation", type: "select", value: "Strict" },
    ],
    outputSummary: [
      { label: "Condition Result", value: "TRUE (Address Valid)", highlight: true },
      { label: "Target Route", value: "Branch 0 ➔ Fetch Fulfillment Orders" },
      { label: "Physical Shipping", value: "Required for domestic courier" },
    ],
    executionTime: "2ms",
    status: "Passed (True)",
  },
  "fetch-fulfillment": {
    id: "fetch-fulfillment",
    name: "Fetch Fulfillment Orders",
    nodeTypeTag: "n8n-nodes-base.httpRequest (v4.2)",
    iconType: "http",
    inputSourceNode: "Is Shipping Address Present?",
    inputSummary: [
      { label: "Input Order ID", value: "gid://shopify/Order/5938472910482" },
      { label: "Fulfillment State", value: "Unfulfilled / Pending Dispatch" },
    ],
    parameters: [
      { label: "Method", type: "select", value: "POST" },
      { label: "URL", type: "text", value: "https://3xbr00-f7.myshopify.com/admin/api/2024-10/graphql.json" },
      { label: "Authentication", type: "select", value: "None (Internal Bearer)" },
      { label: "Send Headers", type: "toggle", value: "true" },
      {
        label: "Header Parameters",
        type: "headers",
        value: "2 Headers Active",
        extra: [
          { name: "Content-Type", value: "application/json" },
          { name: "X-Shopify-Access-Token", value: "shpat_••••••••••••••••••••••••" },
        ],
      },
      { label: "GraphQL Operation", type: "text", value: "query getFulfillmentOrders($id: ID!)" },
    ],
    outputSummary: [
      { label: "Fulfillment Order ID", value: "gid://shopify/FulfillmentOrder/847291048", highlight: true },
      { label: "Status", value: "OPEN" },
      { label: "Assigned Warehouse", value: "Kolkata Central Hub (LOC-01)" },
      { label: "HTTP Response", value: "200 OK (38ms)" },
    ],
    executionTime: "38ms",
    status: "Success (200 OK)",
  },
  "fetch-full-order": {
    id: "fetch-full-order",
    name: "Shopify GraphQL (Fetch Full Order)",
    nodeTypeTag: "n8n-nodes-base.httpRequest (v4.2)",
    iconType: "http",
    inputSourceNode: "Is Shipping Address Present? (Branch 1)",
    inputSummary: [
      { label: "Fallback Query", value: "Order note, customer tag verification" },
      { label: "Order ID", value: "5938472910482" },
    ],
    parameters: [
      { label: "Method", type: "select", value: "POST" },
      { label: "URL", type: "text", value: "https://3xbr00-f7.myshopify.com/admin/api/2024-10/graphql.json" },
      { label: "GraphQL Query", type: "text", value: "query getOrderDetails($id: ID!)" },
    ],
    outputSummary: [
      { label: "Customer Tags", value: "VIP_CUSTOMER, PREPAID", highlight: true },
      { label: "Delivery Note", value: "Please ring doorbell on delivery" },
      { label: "Branch Status", value: "Merged into transformation" },
    ],
    executionTime: "42ms",
    status: "Success (200 OK)",
  },
  "translate-schema": {
    id: "translate-schema",
    name: "Translate to Shadowfax Schema",
    nodeTypeTag: "n8n-nodes-base.code (v2.0)",
    iconType: "code",
    inputSourceNode: "Fetch Fulfillment Orders",
    inputSummary: [
      { label: "Source Object", value: "Shopify JSON Order Structure" },
      { label: "Target Courier", value: "Shadowfax Logistics Forward Manifest" },
    ],
    parameters: [
      { label: "Language", type: "select", value: "JavaScript (Node.js)" },
      { label: "Mode", type: "select", value: "Run Once For Each Item" },
      {
        label: "Transformation Logic",
        type: "code_summary",
        value: "Calculates COD vs Prepaid, parses recipient address lines, generates unique client_order_id, maps fulfillmentOrderId",
      },
    ],
    outputSummary: [
      { label: "Client Order ID", value: "ORD-1042-IND", highlight: true },
      { label: "Payment Mode", value: "Prepaid (Collect: ₹0.00)" },
      { label: "Package Weight", value: "0.85 kg (Surface Delivery)" },
      { label: "Pickup Hub", value: "Arif Systems Kolkata Warehouse" },
      { label: "Recipient Phone", value: "+91 98301 22415" },
    ],
    executionTime: "14ms",
    status: "Success (200 OK)",
  },
  "shadowfax-order": {
    id: "shadowfax-order",
    name: "Shadowfax (Create Delivery Order)",
    nodeTypeTag: "n8n-nodes-base.httpRequest (v4.2)",
    iconType: "http",
    inputSourceNode: "Translate to Shadowfax Schema",
    inputSummary: [
      { label: "Delivery Payload", value: "Shadowfax Forward Delivery Manifest" },
      { label: "Shipment Destination", value: "Kolkata, WB - 700017" },
    ],
    parameters: [
      { label: "Method", type: "select", value: "POST" },
      { label: "URL", type: "text", value: "https://api-sandbox.shadowfax.in/api/v2/clients/orders" },
      { label: "Authentication", type: "select", value: "Header Auth (shadowfax_nbd)" },
      { label: "Send Headers", type: "toggle", value: "true" },
      { label: "Request Body", type: "text", value: "Mapped Shadowfax Payload (JSON)" },
    ],
    outputSummary: [
      { label: "Booking Status", value: "SUCCESS (Confirmed)", highlight: true },
      { label: "Courier AWB Number", value: "SFX-948271049-IN", highlight: true },
      { label: "Pickup Window", value: "Today before 11:30 AM" },
      { label: "Est. Delivery Date", value: "Nov 24, 2026 (48 hrs)" },
      { label: "Routing Code", value: "CCU-SE-04" },
    ],
    executionTime: "142ms",
    status: "Success (200 OK)",
  },
  "if-shadowfax-success": {
    id: "if-shadowfax-success",
    name: "Did Shadowfax Return Success?",
    nodeTypeTag: "n8n-nodes-base.if (v2.2)",
    iconType: "if",
    inputSourceNode: "Shadowfax (Create Delivery Order)",
    inputSummary: [
      { label: "Courier Response", value: 'message: "Success"' },
      { label: "AWB Generated", value: "SFX-948271049-IN" },
    ],
    parameters: [
      {
        label: "Condition Check",
        type: "conditions",
        value: "message equals 'Success'",
        extra: ["Validation: $json.message == 'Success' ➔ Passed ✓"],
      },
      { label: "Combinator", type: "select", value: "AND" },
    ],
    outputSummary: [
      { label: "Validation Result", value: "TRUE (Courier Accepted)", highlight: true },
      { label: "Next Step", value: "Attach Tracking to Shopify Storefront" },
    ],
    executionTime: "1ms",
    status: "Passed (True)",
  },
  "attach-awb": {
    id: "attach-awb",
    name: "Shopify GraphQL (Attach AWB Tracking)",
    nodeTypeTag: "n8n-nodes-base.httpRequest (v4.2)",
    iconType: "http",
    inputSourceNode: "Did Shadowfax Return Success?",
    inputSummary: [
      { label: "Courier Carrier", value: "Shadowfax Logistics" },
      { label: "Tracking AWB", value: "SFX-948271049-IN" },
    ],
    parameters: [
      { label: "Method", type: "select", value: "POST" },
      { label: "URL", type: "text", value: "https://3xbr00-f7.myshopify.com/admin/api/2024-10/graphql.json" },
      { label: "Authentication", type: "select", value: "Shopify OAuth2 API (NDB Store)" },
      { label: "Mutation", type: "text", value: "fulfillmentCreateV2($fulfillment: FulfillmentV2Input!)" },
      { label: "Customer Alert", type: "toggle", value: "true (Auto-dispatch SMS & Email)" },
    ],
    outputSummary: [
      { label: "Shopify Order State", value: "MARKED FULFILLED", highlight: true },
      { label: "Tracking Company", value: "Shadowfax" },
      { label: "Live Tracking URL", value: "https://tracker.shadowfax.in/track?orderId=SFX-948271049-IN" },
      { label: "Customer Notification", value: "Dispatched automatically via SMS & Email" },
      { label: "Pipeline Status", value: "100% Complete · Zero manual entry", highlight: true },
    ],
    executionTime: "52ms",
    status: "Success (200 OK)",
  },
  "log-error": {
    id: "log-error",
    name: "Log Error / Alert",
    nodeTypeTag: "n8n-nodes-base.code (v2.0)",
    iconType: "code",
    inputSourceNode: "Did Shadowfax Return Success? (Branch 1: False)",
    inputSummary: [
      { label: "Error Trigger", value: "Only fires if courier API returns failure or rejection" },
    ],
    parameters: [
      { label: "Notification Target", type: "text", value: "Telegram Ops Channel & Sentry Log" },
      { label: "Retry Policy", type: "select", value: "Exponential Backoff (3 attempts)" },
    ],
    outputSummary: [
      { label: "Execution Status", value: "IDLE / Not Triggered", highlight: false },
      { label: "Reason", value: "Courier returned Success. Happy branch completed without errors." },
    ],
    executionTime: "0ms",
    status: "Ready / Awaiting",
  },
};

// ============================================================================
// CUSTOM NODE 1: Trigger Node (Shopify Trigger)
// ============================================================================
function ShopifyTriggerNode({ id, data }: NodeProps) {
  const isExecuted = Boolean(data?.isExecuted);
  const isExecuting = Boolean(data?.isExecuting);
  const isSelected = Boolean(data?.isSelected);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof data?.onInspect === "function") {
      (data.onInspect as (nodeId: string) => void)(id);
    }
  };

  return (
    <div onClick={handleClick} className="flex flex-col items-center select-none group cursor-pointer">
      <div className="relative flex items-center">
        <div className="absolute -left-5 top-1/2 -translate-y-1/2 text-rose-500">
          <Zap className="h-3.5 w-3.5 fill-rose-500" />
        </div>

        <div
          className={`relative flex items-center justify-center w-16 h-16 rounded-l-3xl rounded-r-xl bg-[#1E222B] border shadow-xl transition-all duration-300 ${
            isSelected
              ? "border-accent ring-4 ring-accent/30 scale-105"
              : isExecuting
              ? "border-emerald-400 ring-4 ring-emerald-400/30 scale-105"
              : isExecuted
              ? "border-emerald-500 shadow-emerald-500/10"
              : "border-[#333846] hover:border-[#7AB55C]"
          }`}
        >
          <div className="p-2.5 rounded-lg bg-[#7AB55C]/15 text-[#7AB55C]">
            <ShopifyLogo size={24} />
          </div>

          <Handle
            type="source"
            position={Position.Right}
            className={`!h-3.5 !w-3.5 !bg-[#1E222B] !border-2 !-right-1.5 transition-colors cursor-crosshair ${
              isExecuted ? "!border-emerald-500" : "!border-neutral-500"
            }`}
          />
        </div>
      </div>

      <div className="mt-2.5 text-center max-w-[150px]">
        <p className="text-xs font-bold text-neutral-100 leading-tight">
          {(data?.label as string) || "Shopify Trigger"}
        </p>
        <span className="text-[9px] font-mono text-neutral-400 group-hover:text-accent transition-colors block mt-0.5">
          Click to inspect config
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// CUSTOM NODE 2: If / Decision Condition Node
// ============================================================================
function IfConditionNode({ id, data }: NodeProps) {
  const isExecuted = Boolean(data?.isExecuted);
  const isExecuting = Boolean(data?.isExecuting);
  const isSelected = Boolean(data?.isSelected);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof data?.onInspect === "function") {
      (data.onInspect as (nodeId: string) => void)(id);
    }
  };

  return (
    <div onClick={handleClick} className="flex flex-col items-center select-none group cursor-pointer">
      <div className="relative flex items-center justify-center">
        <div
          className={`relative flex items-center justify-center w-16 h-16 rounded-xl bg-[#1E222B] border shadow-xl transition-all duration-300 ${
            isSelected
              ? "border-accent ring-4 ring-accent/30 scale-105"
              : isExecuting
              ? "border-emerald-400 ring-4 ring-emerald-400/30 scale-105"
              : isExecuted
              ? "border-emerald-500 shadow-emerald-500/10"
              : "border-[#333846] hover:border-emerald-500"
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!h-3.5 !w-3.5 !bg-[#1E222B] !border-2 !-left-1.5 transition-colors cursor-crosshair ${
              isExecuted ? "!border-emerald-500" : "!border-neutral-500"
            }`}
          />

          <div className="text-emerald-400">
            <Milestone className="h-6 w-6 stroke-[1.8]" />
          </div>

          <div className="absolute -right-1.5 top-3 flex items-center">
            <Handle
              id="true"
              type="source"
              position={Position.Right}
              className={`!h-3 !w-3 !bg-[#1E222B] !border-2 !static !transform-none transition-colors cursor-crosshair ${
                isExecuted ? "!border-emerald-500" : "!border-emerald-500/70"
              }`}
            />
            <span className="absolute left-3.5 text-[10px] font-mono text-emerald-400 font-semibold pointer-events-none">
              true
            </span>
          </div>

          <div className="absolute -right-1.5 bottom-3 flex items-center">
            <Handle
              id="false"
              type="source"
              position={Position.Right}
              className="!h-3 !w-3 !bg-[#1E222B] !border-2 !border-neutral-600 !static !transform-none cursor-crosshair"
            />
            <span className="absolute left-3.5 text-[10px] font-mono text-neutral-500 pointer-events-none">
              false
            </span>
          </div>
        </div>
      </div>

      <div className="mt-2.5 text-center max-w-[150px]">
        <p className="text-xs font-bold text-neutral-100 leading-tight">
          {(data?.label as string) || "Condition"}
        </p>
        <span className="text-[9px] font-mono text-neutral-400 group-hover:text-accent transition-colors block mt-0.5">
          Click to inspect config
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// CUSTOM NODE 3: HTTP Request Node (Globe Icon)
// ============================================================================
function HttpRequestNode({ id, data }: NodeProps) {
  const hasPlus = Boolean(data?.hasPlus);
  const isExecuted = Boolean(data?.isExecuted);
  const isExecuting = Boolean(data?.isExecuting);
  const isSelected = Boolean(data?.isSelected);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof data?.onInspect === "function") {
      (data.onInspect as (nodeId: string) => void)(id);
    }
  };

  return (
    <div onClick={handleClick} className="flex flex-col items-center select-none group cursor-pointer">
      <div className="relative flex items-center justify-center">
        <div
          className={`relative flex items-center justify-center w-16 h-16 rounded-xl bg-[#1E222B] border shadow-xl transition-all duration-300 ${
            isSelected
              ? "border-accent ring-4 ring-accent/30 scale-105"
              : isExecuting
              ? "border-emerald-400 ring-4 ring-emerald-400/30 scale-105"
              : isExecuted
              ? "border-emerald-500 shadow-emerald-500/10"
              : "border-[#333846] hover:border-indigo-400"
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!h-3.5 !w-3.5 !bg-[#1E222B] !border-2 !-left-1.5 transition-colors cursor-crosshair ${
              isExecuted ? "!border-emerald-500" : "!border-neutral-500"
            }`}
          />

          <div className="text-indigo-400">
            <Globe className="h-6 w-6 stroke-[1.8]" />
          </div>

          <Handle
            type="source"
            position={Position.Right}
            className={`!h-3.5 !w-3.5 !bg-[#1E222B] !border-2 !-right-1.5 transition-colors cursor-crosshair ${
              isExecuted ? "!border-emerald-500" : "!border-neutral-500"
            }`}
          />

          {hasPlus && (
            <div className="absolute -right-6 top-1/2 -translate-y-1/2 p-0.5 rounded border border-neutral-700 bg-neutral-800/80 text-neutral-400 pointer-events-none">
              <Plus className="h-2.5 w-2.5" />
            </div>
          )}
        </div>
      </div>

      <div className="mt-2.5 text-center max-w-[170px]">
        <p className="text-xs font-bold text-neutral-100 leading-tight">
          {(data?.label as string) || "HTTP Request"}
        </p>
        <span className="text-[9px] font-mono text-neutral-400 group-hover:text-accent transition-colors block mt-0.5">
          Click to inspect config
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// CUSTOM NODE 4: Code / Transform Node (Curly Brackets `{}`)
// ============================================================================
function CodeTransformNode({ id, data }: NodeProps) {
  const hasPlus = Boolean(data?.hasPlus);
  const isExecuted = Boolean(data?.isExecuted);
  const isExecuting = Boolean(data?.isExecuting);
  const isSelected = Boolean(data?.isSelected);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (typeof data?.onInspect === "function") {
      (data.onInspect as (nodeId: string) => void)(id);
    }
  };

  return (
    <div onClick={handleClick} className="flex flex-col items-center select-none group cursor-pointer">
      <div className="relative flex items-center justify-center">
        <div
          className={`relative flex items-center justify-center w-16 h-16 rounded-xl bg-[#1E222B] border shadow-xl transition-all duration-300 ${
            isSelected
              ? "border-accent ring-4 ring-accent/30 scale-105"
              : isExecuting
              ? "border-emerald-400 ring-4 ring-emerald-400/30 scale-105"
              : isExecuted
              ? "border-emerald-500 shadow-emerald-500/10"
              : "border-[#333846] hover:border-amber-400"
          }`}
        >
          <Handle
            type="target"
            position={Position.Left}
            className={`!h-3.5 !w-3.5 !bg-[#1E222B] !border-2 !-left-1.5 transition-colors cursor-crosshair ${
              isExecuted ? "!border-emerald-500" : "!border-neutral-500"
            }`}
          />

          <span className="text-amber-400 font-mono font-bold text-2xl select-none leading-none">
            {"{ }"}
          </span>

          <Handle
            type="source"
            position={Position.Right}
            className={`!h-3.5 !w-3.5 !bg-[#1E222B] !border-2 !-right-1.5 transition-colors cursor-crosshair ${
              isExecuted ? "!border-emerald-500" : "!border-neutral-500"
            }`}
          />

          {hasPlus && (
            <div className="absolute -right-6 top-1/2 -translate-y-1/2 p-0.5 rounded border border-neutral-700 bg-neutral-800/80 text-neutral-400 pointer-events-none">
              <Plus className="h-2.5 w-2.5" />
            </div>
          )}
        </div>
      </div>

      <div className="mt-2.5 text-center max-w-[160px]">
        <p className="text-xs font-bold text-neutral-100 leading-tight">
          {(data?.label as string) || "Code"}
        </p>
        <span className="text-[9px] font-mono text-neutral-400 group-hover:text-accent transition-colors block mt-0.5">
          Click to inspect config
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// BASE WORKFLOW SPECIFICATION (Exact JSON Coordinates & Connections)
// ============================================================================
const INITIAL_NODES: Node[] = [
  {
    id: "shopify-trigger",
    type: "shopifyTrigger",
    position: { x: 40, y: 190 },
    data: { label: "Shopify Trigger (Order Created)" },
  },
  {
    id: "if-shipping-address",
    type: "ifCondition",
    position: { x: 260, y: 190 },
    data: { label: "Is Shipping Address Present?" },
  },
  {
    id: "fetch-fulfillment",
    type: "httpRequest",
    position: { x: 480, y: 70 },
    data: {
      label: "Fetch Fulfillment Orders",
      subtext: "POST: https://3xbr00-f7.mys...",
    },
  },
  {
    id: "fetch-full-order",
    type: "httpRequest",
    position: { x: 480, y: 310 },
    data: {
      label: "Shopify GraphQL (Fetch Full Order)",
      subtext: "POST: https://3xbr00-f7.mys...",
    },
  },
  {
    id: "translate-schema",
    type: "codeTransform",
    position: { x: 700, y: 190 },
    data: { label: "Translate to Shadowfax Schema" },
  },
  {
    id: "shadowfax-order",
    type: "httpRequest",
    position: { x: 920, y: 190 },
    data: {
      label: "Shadowfax (Create Delivery Order)",
      subtext: "POST: https://api-sandbox.s...",
    },
  },
  {
    id: "if-shadowfax-success",
    type: "ifCondition",
    position: { x: 1140, y: 190 },
    data: { label: "Did Shadowfax Return Success?" },
  },
  {
    id: "attach-awb",
    type: "httpRequest",
    position: { x: 1360, y: 70 },
    data: {
      label: "Shopify GraphQL (Attach AWB Tracking)",
      subtext: "POST: https://3xbr00-f7.mys...",
      hasPlus: true,
    },
  },
  {
    id: "log-error",
    type: "codeTransform",
    position: { x: 1360, y: 310 },
    data: {
      label: "Log Error / Alert",
      hasPlus: true,
    },
  },
];

const INITIAL_EDGES: Edge[] = [
  {
    id: "e-trigger-if",
    source: "shopify-trigger",
    target: "if-shipping-address",
    animated: false,
    style: { stroke: "#4B5563", strokeWidth: 2 },
  },
  {
    id: "e-if-fulfillment",
    source: "if-shipping-address",
    sourceHandle: "true",
    target: "fetch-fulfillment",
    animated: false,
    style: { stroke: "#4B5563", strokeWidth: 2 },
  },
  {
    id: "e-if-graphql",
    source: "if-shipping-address",
    sourceHandle: "false",
    target: "fetch-full-order",
    animated: false,
    style: { stroke: "#4B5563", strokeWidth: 2 },
  },
  {
    id: "e-fulfillment-translate",
    source: "fetch-fulfillment",
    target: "translate-schema",
    animated: false,
    style: { stroke: "#4B5563", strokeWidth: 2 },
  },
  {
    id: "e-graphql-translate",
    source: "fetch-full-order",
    target: "translate-schema",
    animated: false,
    style: { stroke: "#4B5563", strokeWidth: 2 },
  },
  {
    id: "e-translate-shadowfax",
    source: "translate-schema",
    target: "shadowfax-order",
    animated: false,
    style: { stroke: "#4B5563", strokeWidth: 2 },
  },
  {
    id: "e-shadowfax-if",
    source: "shadowfax-order",
    target: "if-shadowfax-success",
    animated: false,
    style: { stroke: "#4B5563", strokeWidth: 2 },
  },
  {
    id: "e-if-awb",
    source: "if-shadowfax-success",
    sourceHandle: "true",
    target: "attach-awb",
    animated: false,
    style: { stroke: "#4B5563", strokeWidth: 2 },
  },
  {
    id: "e-if-error",
    source: "if-shadowfax-success",
    sourceHandle: "false",
    target: "log-error",
    animated: false,
    style: { stroke: "#4B5563", strokeWidth: 2 },
  },
];

const ACTIVE_SEQUENCE = [
  { nodeId: "shopify-trigger", edgeId: null },
  { nodeId: "if-shipping-address", edgeId: "e-trigger-if" },
  { nodeId: "fetch-fulfillment", edgeId: "e-if-fulfillment" },
  { nodeId: "translate-schema", edgeId: "e-fulfillment-translate" },
  { nodeId: "shadowfax-order", edgeId: "e-translate-shadowfax" },
  { nodeId: "if-shadowfax-success", edgeId: "e-shadowfax-if" },
  { nodeId: "attach-awb", edgeId: "e-if-awb" },
];

export function InteractiveWorkflowCanvas(): ReactNode {
  const [nodes, setNodes, onNodesChange] = useNodesState(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(INITIAL_EDGES);

  const [executionStep, setExecutionStep] = useState<number>(-1);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Inspector State
  const [inspectedNodeId, setInspectedNodeId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"parameters" | "summary">("parameters");
  const [edgeFeedback, setEdgeFeedback] = useState<string | null>(null);
  const [executingStep, setExecutingStep] = useState(false);
  const [stepExecuted, setStepExecuted] = useState(false);

  const nodeTypes = useMemo(
    () => ({
      shopifyTrigger: ShopifyTriggerNode,
      ifCondition: IfConditionNode,
      httpRequest: HttpRequestNode,
      codeTransform: CodeTransformNode,
    }),
    []
  );

  // Reconnecting edges
  const onConnect = useCallback(
    (params: Connection) => {
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            animated: false,
            style: { stroke: "#10B981", strokeWidth: 2 },
          },
          eds
        )
      );
      setEdgeFeedback("New path connected! Drag handles to reconnect, click to sever.");
      setTimeout(() => setEdgeFeedback(null), 3500);
    },
    [setEdges]
  );

  // Disconnecting edge on click
  const onEdgeClick = useCallback(
    (_event: React.MouseEvent, edge: Edge) => {
      setEdges((eds) => eds.filter((e) => e.id !== edge.id));
      setEdgeFeedback(`Path disconnected: ${edge.source} ➔ ${edge.target}`);
      setTimeout(() => setEdgeFeedback(null), 3500);
    },
    [setEdges]
  );

  // Inspect node handler
  const handleInspect = useCallback((nodeId: string) => {
    setInspectedNodeId(nodeId);
    setActiveTab("parameters");
    setExecutingStep(false);
    setStepExecuted(false);
  }, []);

  // Reset topology
  const handleResetTopology = useCallback(() => {
    setNodes(INITIAL_NODES);
    setEdges(INITIAL_EDGES);
    setExecutionStep(-1);
    setIsExecuting(false);
    setEdgeFeedback("Workflow connections and positions reset.");
    setTimeout(() => setEdgeFeedback(null), 3000);
  }, [setNodes, setEdges]);

  // Compute reactive node state
  const computedNodes = useMemo(() => {
    return nodes.map((node) => {
      const seqIndex = ACTIVE_SEQUENCE.findIndex((s) => s.nodeId === node.id);
      const isSelected = inspectedNodeId === node.id;

      if (executionStep === -1 || seqIndex === -1) {
        return {
          ...node,
          data: {
            ...node.data,
            onInspect: handleInspect,
            isExecuted: false,
            isExecuting: false,
            isSelected,
          },
        };
      }

      const isCurrent = seqIndex === executionStep;
      const isPast = seqIndex <= executionStep;

      return {
        ...node,
        data: {
          ...node.data,
          onInspect: handleInspect,
          isExecuted: isPast,
          isExecuting: isCurrent,
          isSelected,
        },
      };
    });
  }, [nodes, executionStep, inspectedNodeId, handleInspect]);

  // Compute reactive edge state
  const computedEdges = useMemo(() => {
    return edges.map((edge) => {
      const seqIndex = ACTIVE_SEQUENCE.findIndex((s) => s.edgeId === edge.id);

      if (executionStep === -1 || seqIndex === -1) {
        return {
          ...edge,
          animated: false,
          label: undefined,
          style: { stroke: "#4B5563", strokeWidth: 2, cursor: "pointer" },
        };
      }

      if (seqIndex <= executionStep) {
        const isCurrent = seqIndex === executionStep;
        return {
          ...edge,
          animated: isCurrent,
          label: "1 item",
          labelStyle: {
            fill: "#10B981",
            fontWeight: 700,
            fontSize: "10px",
            fontFamily: "monospace",
          },
          labelBgStyle: {
            fill: "#064E3B",
            fillOpacity: 0.95,
            rx: 6,
            ry: 6,
          },
          labelBgPadding: [6, 3] as [number, number],
          style: {
            stroke: "#10B981",
            strokeWidth: isCurrent ? 3 : 2.5,
            cursor: "pointer",
            filter: isCurrent
              ? "drop-shadow(0 0 6px rgba(16, 185, 129, 0.6))"
              : undefined,
          },
        };
      }

      return {
        ...edge,
        animated: false,
        label: undefined,
        style: { stroke: "#4B5563", strokeWidth: 2, cursor: "pointer" },
      };
    });
  }, [edges, executionStep]);

  // Run test workflow
  const handleExecute = useCallback(() => {
    if (isExecuting) return;

    if (timerRef.current) clearInterval(timerRef.current);

    setIsExecuting(true);
    setExecutionStep(0);

    let current = 0;
    timerRef.current = setInterval(() => {
      current += 1;
      if (current >= ACTIVE_SEQUENCE.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setExecutionStep(ACTIVE_SEQUENCE.length - 1);
        setIsExecuting(false);
      } else {
        setExecutionStep(current);
      }
    }, 450);
  }, [isExecuting]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && inspectedNodeId) {
        setInspectedNodeId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [inspectedNodeId]);

  const activeSpec = inspectedNodeId ? N8N_NODE_SPECS[inspectedNodeId] : null;

  return (
    <div className="relative w-full rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-[#121316] shadow-2xl overflow-hidden select-none font-sans">
      {/* 1. Authentic n8n Navigation & Workflow Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-neutral-800 bg-[#18191E] text-xs">
        {/* Left: n8n Branding & Workflow Title */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#EA4B71]/15 text-[#EA4B71] font-bold">
            <N8nLogo size={18} />
            <span className="font-mono text-[11px] tracking-tight">n8n</span>
          </div>

          <div className="h-4 w-px bg-neutral-800" />

          <div className="flex items-center gap-1 text-neutral-400 font-mono text-[11px]">
            <span>Workflows</span>
            <ChevronRight className="h-3 w-3 text-neutral-500" />
            <span className="font-semibold text-neutral-100 font-sans text-xs">
              Shopify - Shadowfax Fulfillment &amp; Order Processing
            </span>
          </div>

          <span className="hidden md:inline-flex px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-800 text-neutral-300">
            Production
          </span>
        </div>

        {/* Right: Actions, Reset, & Test Workflow */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={handleResetTopology}
            title="Reset node positions and connections"
            className="flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg border border-neutral-700 bg-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-500 text-xs font-mono transition-colors cursor-pointer touch-manipulation"
          >
            <RotateCcw className="h-3 w-3" />
            <span className="hidden sm:inline">Reset Flow</span>
          </button>

          <button
            type="button"
            onClick={handleExecute}
            disabled={isExecuting}
            className={`flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg font-semibold text-xs shadow-md transition-all cursor-pointer touch-manipulation ${
              isExecuting
                ? "bg-[#EA4B71] text-white opacity-90 cursor-not-allowed"
                : executionStep >= 0
                ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                : "bg-[#EA4B71] hover:bg-[#d63f64] active:scale-95 text-white"
            }`}
          >
            {isExecuting ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : executionStep >= 0 ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 fill-current" />
            )}
            <span>
              {isExecuting
                ? "Processing order..."
                : executionStep >= 0
                ? "Test again"
                : "Test workflow"}
            </span>
          </button>
        </div>
      </div>

      {/* Helper Banner */}
      <div className="px-4 py-1.5 bg-[#14151a] border-b border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-400 font-mono">
        <div className="flex items-center gap-2 truncate">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>
            {edgeFeedback ||
              "Interactive: Drag nodes · Click path to disconnect · Click any node to open n8n config modal"}
          </span>
        </div>
        <span className="hidden md:inline text-neutral-500 text-[10px]">
          Live Production Pipeline
        </span>
      </div>

      {/* 2. React Flow Canvas */}
      <div
        className="relative w-full h-[400px] sm:h-[540px]"
        style={{ touchAction: "pan-y" }}
      >
        <ReactFlow
          nodes={computedNodes}
          edges={computedEdges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onEdgeClick={onEdgeClick}
          fitView
          fitViewOptions={{ padding: 0.16 }}
          proOptions={{ hideAttribution: true }}
          zoomOnScroll={false}
          panOnScroll={false}
          preventScrolling={false}
          panOnDrag={[1, 2]}
          zoomOnPinch={false}
          zoomOnDoubleClick={false}
          nodesDraggable={true}
          nodesConnectable={true}
          elementsSelectable={true}
          className="react-flow-n8n touch-pan-y"
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1.2}
            color="#71717A35"
          />
          <Controls
            showInteractive={false}
            className="!bg-[#18191E] !border-neutral-800 !shadow-lg !rounded-lg text-neutral-300"
          />
        </ReactFlow>

        {/* 3. Authentic n8n Node Modal Overlay (Exact match to real n8n UI, zero raw JSON) */}
        {inspectedNodeId && activeSpec && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="n8n-node-title"
            className="absolute inset-0 bg-black/65 backdrop-blur-xs z-50 flex items-center justify-center p-2 sm:p-4 animate-in fade-in duration-150"
          >
            <div className="relative w-full max-w-4xl max-h-[92%] bg-[#1E2228] border border-[#2E323E] rounded-xl shadow-2xl flex flex-col overflow-hidden font-sans text-neutral-200">
              {/* Modal Top Bar */}
              <div className="px-5 py-3.5 bg-[#17191E] border-b border-[#2E323E] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-[#2A2E37] text-white">
                    {activeSpec.iconType === "shopify" ? (
                      <ShopifyLogo size={18} />
                    ) : activeSpec.iconType === "if" ? (
                      <Milestone className="h-4 w-4 text-emerald-400" />
                    ) : activeSpec.iconType === "code" ? (
                      <Code2 className="h-4 w-4 text-amber-400" />
                    ) : (
                      <Globe className="h-4 w-4 text-sky-400" />
                    )}
                  </div>

                  <div>
                    <h3 id="n8n-node-title" className="text-sm font-bold text-white leading-tight">
                      {activeSpec.name}
                    </h3>
                    <span className="text-[10px] font-mono text-neutral-400">
                      {activeSpec.nodeTypeTag}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-neutral-400 font-mono">
                    <span>Docs</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>

                  <button
                    type="button"
                    onClick={() => setInspectedNodeId(null)}
                    aria-label="Close modal"
                    className="h-8 w-8 rounded-lg bg-[#2A2E37] hover:bg-[#343946] text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* 3-Column n8n Body (Matching User Screenshot Layout) */}
              <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#2E323E] bg-[#1E2228]">
                {/* Column 1: INPUT (25%) */}
                <div className="lg:col-span-3 p-4 bg-[#181A20] flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400 block mb-3">
                      Input Data
                    </span>

                    {/* Green Input Pill matching screenshot */}
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-[#22252C] border border-[#2E323E] text-xs font-medium text-emerald-400 mb-4">
                      <span className="text-emerald-400">⟡</span>
                      <span className="truncate">{activeSpec.inputSourceNode}</span>
                    </div>

                    <div className="space-y-3">
                      {activeSpec.inputSummary.map((item) => (
                        <div key={item.label} className="p-2.5 rounded-lg bg-[#141519] border border-[#262A34]">
                          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                            {item.label}
                          </span>
                          <span className="text-xs font-semibold text-neutral-200 mt-0.5 block">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#2A2E37] text-[10px] font-mono text-neutral-500">
                    Input stream: 1 item verified
                  </div>
                </div>

                {/* Column 2: PARAMETERS FORM (50%) */}
                <div className="lg:col-span-6 p-5 bg-[#1E2228] overflow-y-auto">
                  {/* Tabs & Execute Button Bar */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#2E323E]">
                    <div className="flex items-center gap-4 text-xs font-semibold">
                      <button
                        type="button"
                        onClick={() => setActiveTab("parameters")}
                        className={`pb-1 border-b-2 transition-colors cursor-pointer ${
                          activeTab === "parameters"
                            ? "border-[#EA4B71] text-white"
                            : "border-transparent text-neutral-400 hover:text-neutral-200"
                        }`}
                      >
                        Parameters
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("summary")}
                        className={`pb-1 border-b-2 transition-colors cursor-pointer ${
                          activeTab === "summary"
                            ? "border-[#EA4B71] text-white"
                            : "border-transparent text-neutral-400 hover:text-neutral-200"
                        }`}
                      >
                        Settings
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-neutral-400 hidden sm:inline">
                        Import cURL
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (executingStep) return;
                          setExecutingStep(true);
                          setTimeout(() => {
                            setExecutingStep(false);
                            setStepExecuted(true);
                          }, 450);
                        }}
                        className="px-3 py-1.5 rounded bg-[#EA4B71] hover:bg-[#d63f63] text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all cursor-pointer active:scale-95"
                      >
                        {executingStep ? (
                          <>
                            <RefreshCw className="h-3 w-3 animate-spin" />
                            <span>Executing...</span>
                          </>
                        ) : stepExecuted ? (
                          <>
                            <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                            <span>Executed</span>
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3 fill-current" />
                            <span>Execute step</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Form Controls Styled Directly as n8n Form Inputs */}
                  <div className="space-y-4">
                    {activeSpec.parameters.map((field) => (
                      <div key={field.label}>
                        <label className="text-xs font-semibold text-neutral-300 block mb-1.5">
                          {field.label}
                        </label>

                        {field.type === "select" ? (
                          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#14151A] border border-[#2E323E] text-xs font-mono text-white">
                            <span>{field.value}</span>
                            <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
                          </div>
                        ) : field.type === "toggle" ? (
                          <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#14151A] border border-[#2E323E] text-xs">
                            <span className="font-mono text-white">{field.value === "true" ? "Enabled" : "Disabled"}</span>
                            <div
                              className={`w-9 h-5 rounded-full p-0.5 transition-colors ${
                                field.value === "true" ? "bg-emerald-500" : "bg-neutral-600"
                              }`}
                            >
                              <div
                                className={`h-4 w-4 rounded-full bg-white transition-transform ${
                                  field.value === "true" ? "translate-x-4" : "translate-x-0"
                                }`}
                              />
                            </div>
                          </div>
                        ) : field.type === "headers" ? (
                          <div className="p-3 rounded-lg bg-[#14151A] border border-[#2E323E] space-y-2">
                            {(field.extra as { name: string; value: string }[])?.map((h) => (
                              <div key={h.name} className="flex items-center justify-between text-xs font-mono">
                                <span className="text-neutral-400">{h.name}:</span>
                                <span className="text-emerald-400 font-semibold">{h.value}</span>
                              </div>
                            ))}
                          </div>
                        ) : field.type === "conditions" ? (
                          <div className="p-3 rounded-lg bg-[#14151A] border border-[#2E323E] space-y-2 text-xs font-mono">
                            {(field.extra as string[])?.map((cond, idx) => (
                              <div key={idx} className="p-2 rounded bg-[#1D2027] text-emerald-300 flex items-start gap-2">
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{cond}</span>
                              </div>
                            ))}
                          </div>
                        ) : field.type === "code_summary" ? (
                          <div className="p-3 rounded-lg bg-[#14151A] border border-[#2E323E] text-xs text-neutral-300 leading-relaxed font-sans">
                            {field.value}
                          </div>
                        ) : (
                          <div className="p-2.5 rounded-lg bg-[#14151A] border border-[#2E323E] text-xs font-mono text-white truncate">
                            {field.value}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Column 3: OUTPUT (25%) */}
                <div className="lg:col-span-3 p-4 bg-[#181A20] flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-neutral-400">
                        Output Data
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/20 text-emerald-400 font-bold">
                        1 item
                      </span>
                    </div>

                    {/* Human-Readable Output Cards */}
                    <div className="space-y-2.5">
                      {activeSpec.outputSummary.map((item) => (
                        <div
                          key={item.label}
                          className={`p-2.5 rounded-lg border text-xs ${
                            item.highlight
                              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                              : "bg-[#141519] border-[#262A34] text-neutral-200"
                          }`}
                        >
                          <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider block">
                            {item.label}
                          </span>
                          <span className={`font-semibold mt-0.5 block ${item.highlight ? "text-emerald-400" : "text-white"}`}>
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#2A2E37] flex items-center justify-between text-[11px] font-mono text-neutral-400">
                    <span>Latency: {activeSpec.executionTime}</span>
                    <span className="text-emerald-400">Status: {activeSpec.status}</span>
                  </div>
                </div>
              </div>

              {/* Modal Bottom Bar */}
              <div className="px-5 py-3 bg-[#17191E] border-t border-[#2E323E] flex items-center justify-between text-xs">
                <span className="text-neutral-400 font-mono text-[11px]">
                  Configured for Arif Systems Production Orchestration
                </span>

                <button
                  type="button"
                  onClick={() => setInspectedNodeId(null)}
                  className="px-4 py-1.5 rounded-lg bg-[#2A2E37] hover:bg-[#343946] text-white font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
