"use client";

import { cn } from "@/lib/utils";

/* ─── Types ─── */
type WNode = {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  accent: string;
  emoji: string;
};

type WConn = {
  from: string;
  to: string;
  fromOutput?: number;
  label?: string;
  color?: string;
};

/* ─── Layout ─── */
const NODE_H = 56;
const NODE_W = 155;
const SMALL_W = 100;
const GAP = 35;

const NODES: WNode[] = [
  /* ── Row 1 — Acquisition & Scoring ── */
  { id: "trigger", label: "Schedule Trigger", sub: "Daily · 9 AM",       x: 40,                              y: 50, w: NODE_W, accent: "#8B5CF6", emoji: "⏰" },
  { id: "scrape",  label: "Sales Navigator",  sub: "Extract ICP leads",  x: 40 + (NODE_W + GAP),             y: 50, w: NODE_W, accent: "#0A66C2", emoji: "🔍" },
  { id: "enrich",  label: "Data Enrichment",  sub: "Clearbit API",       x: 40 + (NODE_W + GAP) * 2,         y: 50, w: NODE_W, accent: "#4FA3E8", emoji: "✨" },
  { id: "score",   label: "Lead Scoring",     sub: "ICP fit · Code",     x: 40 + (NODE_W + GAP) * 3,         y: 50, w: NODE_W, accent: "#F59E0B", emoji: "🧠" },
  { id: "if",      label: "IF",               sub: "Score ≥ 70",         x: 40 + (NODE_W + GAP) * 4,         y: 50, w: SMALL_W, accent: "#EF4444", emoji: "⚡" },

  /* No branch (same row, continues right) */
  { id: "cold_sh", label: "Google Sheets", sub: "Log for later",  x: 40 + (NODE_W + GAP) * 4 + SMALL_W + 55, y: 50,  w: NODE_W, accent: "#34A853", emoji: "📋" },
  { id: "cold_hs", label: "HubSpot",       sub: "Cold sequence",  x: 40 + (NODE_W + GAP) * 4 + SMALL_W + 55 + NODE_W + GAP, y: 50,  w: NODE_W, accent: "#FF7A59", emoji: "❄️" },

  /* ── Row 2 — Execution & Nurturing (Yes path, starts left) ── */
  { id: "sheets",   label: "Google Sheets", sub: "Qualified leads", x: 40,                              y: 205, w: NODE_W, accent: "#34A853", emoji: "📊" },
  { id: "sf",       label: "Salesforce",    sub: "Create Lead",     x: 40 + (NODE_W + GAP),             y: 205, w: NODE_W, accent: "#00A1E0", emoji: "☁️" },
  { id: "li_inv",   label: "LinkedIn",      sub: "Send invite",     x: 40 + (NODE_W + GAP) * 2,         y: 205, w: NODE_W, accent: "#0A66C2", emoji: "🤝" },
  { id: "wait",     label: "Wait",          sub: "48 hours",        x: 40 + (NODE_W + GAP) * 3,         y: 205, w: SMALL_W, accent: "#6B7280", emoji: "⏳" },
  { id: "li_msg",   label: "LinkedIn",      sub: "Intro message",   x: 40 + (NODE_W + GAP) * 3 + SMALL_W + GAP, y: 205, w: NODE_W, accent: "#0A66C2", emoji: "💬" },
  { id: "hs_nrt",   label: "HubSpot",       sub: "Nurture seq.",    x: 40 + (NODE_W + GAP) * 3 + SMALL_W + GAP + (NODE_W + GAP),   y: 205, w: NODE_W, accent: "#FF7A59", emoji: "🔄" },
  { id: "slack",    label: "Slack",         sub: "Alert team",      x: 40 + (NODE_W + GAP) * 3 + SMALL_W + GAP + (NODE_W + GAP) * 2, y: 205, w: NODE_W, accent: "#E01E5A", emoji: "🔔" },
];

const CONNS: WConn[] = [
  { from: "trigger", to: "scrape" },
  { from: "scrape",  to: "enrich" },
  { from: "enrich",  to: "score" },
  { from: "score",   to: "if" },
  { from: "if", to: "cold_sh", fromOutput: 0, label: "false", color: "#EF4444" },
  { from: "cold_sh", to: "cold_hs" },
  { from: "if", to: "sheets",  fromOutput: 1, label: "true",  color: "#22C55E" },
  { from: "sheets",  to: "sf" },
  { from: "sf",      to: "li_inv" },
  { from: "li_inv",  to: "wait" },
  { from: "wait",    to: "li_msg" },
  { from: "li_msg",  to: "hs_nrt" },
  { from: "hs_nrt",  to: "slack" },
];

const rightEdge = Math.max(...NODES.map((n) => n.x + n.w));
const CANVAS_W = rightEdge + 40;
const CANVAS_H = 295;

/* ─── Helpers ─── */
function nodeById(id: string) {
  return NODES.find((n) => n.id === id)!;
}

function outPos(n: WNode, idx = 0) {
  const x = n.x + n.w;
  if (n.id === "if") {
    return { x, y: n.y + NODE_H * (idx === 0 ? 0.3 : 0.7) };
  }
  return { x, y: n.y + NODE_H / 2 };
}

function inPos(n: WNode) {
  return { x: n.x, y: n.y + NODE_H / 2 };
}

function makePath(a: { x: number; y: number }, b: { x: number; y: number }) {
  if (b.x < a.x) {
    const midY = (a.y + b.y) / 2 + 15;
    return `M${a.x},${a.y} C${a.x},${midY} ${b.x},${midY} ${b.x},${b.y}`;
  }
  const dx = Math.abs(b.x - a.x);
  const dy = Math.abs(b.y - a.y);
  if (dy > dx * 0.8) {
    const cp = dy * 0.45;
    return `M${a.x},${a.y} C${a.x},${a.y + cp} ${b.x},${b.y - cp} ${b.x},${b.y}`;
  }
  const cp = Math.max(dx * 0.35, 25);
  return `M${a.x},${a.y} C${a.x + cp},${a.y} ${b.x - cp},${b.y} ${b.x},${b.y}`;
}

/* ─── Section labels rendered on canvas ─── */
const SECTIONS = [
  { text: "ACQUISITION & SCORING", x: 42, y: 40 },
  { text: "EXECUTION & NURTURING", x: 42, y: 195 },
];

/* ─── Component ─── */
export default function N8nWorkflowDemo({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border border-zinc-200 overflow-hidden shadow-md", className)}>
      {/* ── Title bar ── */}
      <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <span className="text-sm font-extrabold tracking-tight text-[#EA4B71]">n8n</span>
          <span className="text-zinc-300">|</span>
          <span className="text-xs font-medium text-zinc-600 tracking-tight">
            Vibe Prospecting Pipeline
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-600">
            Active
          </span>
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
            <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
            <div className="h-3 w-3 rounded-full bg-[#27c93f]" />
          </div>
        </div>
      </div>

      {/* ── Canvas ── */}
      <div className="relative overflow-x-auto overflow-y-hidden">
        <div
          className="relative"
          style={{
            width: CANVAS_W,
            height: CANVAS_H,
            background: "#fafafa",
            backgroundImage: "radial-gradient(circle, #e4e4e7 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          {/* SVG layer */}
          <svg
            className="absolute inset-0 pointer-events-none"
            width={CANVAS_W}
            height={CANVAS_H}
          >
            {/* Section labels */}
            {SECTIONS.map((s) => (
              <text
                key={s.text}
                x={s.x}
                y={s.y}
                fill="#a1a1aa"
                fontSize={9}
                fontWeight={600}
                letterSpacing="0.12em"
                fontFamily="system-ui, sans-serif"
              >
                {s.text}
              </text>
            ))}

            {/* Connections */}
            {CONNS.map((c, i) => {
              const fn = nodeById(c.from);
              const tn = nodeById(c.to);
              const a = outPos(fn, c.fromOutput);
              const b = inPos(tn);
              const backward = b.x < a.x;
              const mx = (a.x + b.x) / 2;
              const my = (a.y + b.y) / 2;

              return (
                <g key={i}>
                  <path
                    d={makePath(a, b)}
                    fill="none"
                    stroke={c.color || "#cbd5e1"}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeDasharray={backward ? "6 4" : undefined}
                  />
                  {c.label && (
                    <text
                      x={backward ? mx : mx}
                      y={backward ? my + 4 : my - 8}
                      fill={c.color}
                      fontSize={10}
                      fontWeight={700}
                      textAnchor="middle"
                      fontFamily="system-ui, sans-serif"
                    >
                      {c.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {/* Nodes */}
          {NODES.map((node) => (
            <div
              key={node.id}
              className="absolute flex items-center rounded-[10px] border border-zinc-200 bg-white shadow-sm hover:border-zinc-300 transition-colors cursor-default"
              style={{ left: node.x, top: node.y, width: node.w, height: NODE_H }}
            >
              {/* Input handle */}
              <div className="absolute -left-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-[1.5px] border-zinc-300 bg-white" />

              {/* Icon */}
              <div
                className="ml-2 flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-lg text-[15px]"
                style={{ background: `${node.accent}20` }}
              >
                {node.emoji}
              </div>

              {/* Label */}
              <div className="ml-2 mr-2 flex min-w-0 flex-col">
                <span className="truncate text-[11px] font-semibold leading-tight text-zinc-800">
                  {node.label}
                </span>
                <span className="truncate text-[9px] leading-tight text-zinc-400">
                  {node.sub}
                </span>
              </div>

              {/* Output handle(s) */}
              {node.id === "if" ? (
                <>
                  <div className="absolute -right-[5px] top-[30%] h-2.5 w-2.5 -translate-y-1/2 rounded-full border-[1.5px] border-[#EF4444] bg-white" />
                  <div className="absolute -right-[5px] top-[70%] h-2.5 w-2.5 -translate-y-1/2 rounded-full border-[1.5px] border-[#22C55E] bg-white" />
                </>
              ) : (
                <div className="absolute -right-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full border-[1.5px] border-zinc-300 bg-white" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
