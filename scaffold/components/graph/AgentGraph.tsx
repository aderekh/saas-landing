"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

type Tier = "identity" | "dept" | "agent" | "tool";
type Tone = "blue" | "purple" | "cyan" | "amber" | "neutral";

type Node = {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  tier: Tier;
  tone: Tone;
  highlight?: boolean;
};

type Edge = {
  from: string;
  to: string;
  tone: Tone;
  dashed?: boolean;
};

const COLORS: Record<Tone, string> = {
  blue: "#3B82F6",
  purple: "#8B5CF6",
  cyan: "#22D3EE",
  amber: "#F59E0B",
  neutral: "#7C8AA8",
};

const nodes: Node[] = [
  // Identity
  { id: "org", label: "Acme · ORG", sub: "identity", x: 70, y: 160, tier: "identity", tone: "blue" },

  // Departments
  { id: "sales", label: "Sales", sub: "12 agents", x: 250, y: 70, tier: "dept", tone: "purple" },
  { id: "ops", label: "Ops", sub: "18 agents", x: 250, y: 160, tier: "dept", tone: "cyan" },
  { id: "finance", label: "Finance", sub: "7 agents", x: 250, y: 250, tier: "dept", tone: "amber" },

  // Agents
  { id: "prospect", label: "prospect-research-v4", x: 470, y: 40, tier: "agent", tone: "purple" },
  { id: "outreach", label: "outreach-writer-v2", x: 470, y: 100, tier: "agent", tone: "purple" },
  { id: "ticket", label: "ticket-router-v7", x: 470, y: 160, tier: "agent", tone: "cyan" },
  { id: "enrich", label: "data-enrichment", x: 470, y: 220, tier: "agent", tone: "cyan" },
  { id: "invoice", label: "invoice-agent", x: 470, y: 280, tier: "agent", tone: "amber", highlight: true },

  // Tools
  { id: "salesforce", label: "Salesforce", x: 700, y: 60, tier: "tool", tone: "neutral" },
  { id: "gmail", label: "Gmail · scoped", x: 700, y: 130, tier: "tool", tone: "neutral" },
  { id: "zendesk", label: "Zendesk", x: 700, y: 200, tier: "tool", tone: "neutral" },
  { id: "netsuite", label: "NetSuite · held", x: 700, y: 280, tier: "tool", tone: "amber" },
];

const edges: Edge[] = [
  { from: "org", to: "sales", tone: "blue" },
  { from: "org", to: "ops", tone: "blue" },
  { from: "org", to: "finance", tone: "blue" },

  { from: "sales", to: "prospect", tone: "purple" },
  { from: "sales", to: "outreach", tone: "purple" },
  { from: "ops", to: "ticket", tone: "cyan" },
  { from: "ops", to: "enrich", tone: "cyan" },
  { from: "finance", to: "invoice", tone: "amber" },

  { from: "prospect", to: "salesforce", tone: "purple" },
  { from: "outreach", to: "gmail", tone: "purple" },
  { from: "ticket", to: "zendesk", tone: "cyan" },
  { from: "enrich", to: "salesforce", tone: "cyan" },
  { from: "invoice", to: "netsuite", tone: "amber", dashed: true },
];

function nodeMap(): Record<string, Node> {
  const m: Record<string, Node> = {};
  for (const n of nodes) m[n.id] = n;
  return m;
}

function curvePath(x1: number, y1: number, x2: number, y2: number) {
  const dx = (x2 - x1) * 0.55;
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

function nodeRadius(tier: Tier): number {
  switch (tier) {
    case "identity":
      return 22;
    case "dept":
      return 18;
    case "agent":
      return 6;
    case "tool":
      return 5;
  }
}

type Props = {
  className?: string;
};

export function AgentGraph({ className }: Props) {
  const m = nodeMap();
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSecs((s) => {
        const next = s + 0.4;
        return next > 5 ? 0.4 : next;
      });
    }, 400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={cn("relative w-full", className)}>
      <svg
        viewBox="0 0 800 320"
        role="img"
        aria-label="Agent graph showing organization identity branching into Sales, Ops, and Finance departments, then into named agents and the tools they have scoped access to."
        className="h-auto w-full select-none"
      >
        <defs>
          {/* Edge flowing gradients */}
          {(["blue", "purple", "cyan", "amber"] as Tone[]).map((tone) => (
            <linearGradient
              key={tone}
              id={`edge-${tone}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor={COLORS[tone]} stopOpacity="0" />
              <stop offset="45%" stopColor={COLORS[tone]} stopOpacity="0.7" />
              <stop offset="55%" stopColor={COLORS[tone]} stopOpacity="0.7" />
              <stop offset="100%" stopColor={COLORS[tone]} stopOpacity="0" />
            </linearGradient>
          ))}

          {/* Identity radial glow */}
          <radialGradient id="root-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#3B82F6" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>

          {/* Amber escalation glow */}
          <radialGradient id="amber-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>

          {/* Flowing pulse: bright dot moving along path */}
          <linearGradient id="flow-pulse" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="50%" stopColor="#fff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Root glow halo */}
        <circle cx={70} cy={160} r="70" fill="url(#root-glow)" />

        {/* Edges */}
        <g strokeLinecap="round" fill="none">
          {edges.map((e, i) => {
            const from = m[e.from];
            const to = m[e.to];
            const r1 = nodeRadius(from.tier);
            const r2 = nodeRadius(to.tier);
            const x1 = from.x + r1 + 6;
            const x2 = to.x - r2 - 6;
            const d = curvePath(x1, from.y, x2, to.y);
            return (
              <g key={`${e.from}-${e.to}-${i}`}>
                {/* base subtle line */}
                <path
                  d={d}
                  stroke={COLORS[e.tone]}
                  strokeOpacity={0.18}
                  strokeWidth={1}
                  strokeDasharray={e.dashed ? "3 3" : undefined}
                />
                {/* flowing animated stroke */}
                <motion.path
                  d={d}
                  stroke={`url(#edge-${e.tone})`}
                  strokeWidth={1.2}
                  strokeDasharray="60 240"
                  initial={{ strokeDashoffset: 300 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: 3.6 + (i % 3) * 0.4,
                    repeat: Infinity,
                    ease: "linear",
                    delay: -((i * 0.35) % 3.6),
                  }}
                />
              </g>
            );
          })}
        </g>

        {/* Nodes */}
        <g>
          {nodes.map((n) => {
            const r = nodeRadius(n.tier);
            const color = COLORS[n.tone];

            if (n.tier === "identity") {
              return (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r={r + 6} fill={color} fillOpacity={0.08} />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={r}
                    fill="#0F1626"
                    stroke={color}
                    strokeWidth={1.2}
                  />
                  <circle cx={n.x} cy={n.y} r={r - 8} fill={color} fillOpacity={0.65} />
                  <text
                    x={n.x}
                    y={n.y + r + 18}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="500"
                    fill="#F5F7FB"
                  >
                    {n.label}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + r + 32}
                    textAnchor="middle"
                    fontSize="9"
                    fill="#7C8AA8"
                    style={{ letterSpacing: "0.08em", textTransform: "uppercase" }}
                  >
                    {n.sub}
                  </text>
                </g>
              );
            }

            if (n.tier === "dept") {
              return (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r={r + 3} fill={color} fillOpacity={0.06} />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={r}
                    fill="#0F1626"
                    stroke={color}
                    strokeOpacity={0.9}
                    strokeWidth={1}
                  />
                  <circle cx={n.x} cy={n.y} r={r - 7} fill={color} fillOpacity={0.7} />
                  <text
                    x={n.x + r + 8}
                    y={n.y - 1}
                    fontSize="11"
                    fontWeight="500"
                    fill="#F5F7FB"
                  >
                    {n.label}
                  </text>
                  <text x={n.x + r + 8} y={n.y + 12} fontSize="9.5" fill="#7C8AA8">
                    {n.sub}
                  </text>
                </g>
              );
            }

            if (n.tier === "agent") {
              return (
                <g key={n.id}>
                  {n.highlight && (
                    <>
                      <circle cx={n.x} cy={n.y} r={18} fill="url(#amber-glow)" />
                      <motion.circle
                        cx={n.x}
                        cy={n.y}
                        r={r + 2}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth={1}
                        initial={{ scale: 1, opacity: 0.9 }}
                        animate={{ scale: [1, 1.9, 1], opacity: [0.9, 0, 0.9] }}
                        transition={{
                          duration: 2.4,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                        style={{ transformOrigin: `${n.x}px ${n.y}px` }}
                      />
                    </>
                  )}
                  <motion.circle
                    cx={n.x}
                    cy={n.y}
                    r={r}
                    fill={n.highlight ? "#F59E0B" : color}
                    fillOpacity={n.highlight ? 1 : 0.95}
                    animate={
                      n.highlight
                        ? { opacity: [1, 0.7, 1] }
                        : { opacity: [0.85, 1, 0.85] }
                    }
                    transition={{
                      duration: n.highlight ? 1.8 : 3 + (n.y % 7) * 0.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <text
                    x={n.x + r + 8}
                    y={n.y + 3.5}
                    fontSize="10.5"
                    fill={n.highlight ? "#FBC97A" : "#F5F7FB"}
                    fontFamily="var(--font-jetbrains), ui-monospace, monospace"
                  >
                    {n.label}
                  </text>
                </g>
              );
            }

            // Tools
            return (
              <g key={n.id}>
                <rect
                  x={n.x - r}
                  y={n.y - r}
                  width={r * 2}
                  height={r * 2}
                  rx={1.5}
                  fill={n.tone === "amber" ? "#F59E0B" : "#A6B0C6"}
                  fillOpacity={n.tone === "amber" ? 0.9 : 0.6}
                />
                <text
                  x={n.x + r + 8}
                  y={n.y + 3.5}
                  fontSize="10.5"
                  fill={n.tone === "amber" ? "#FBC97A" : "#A6B0C6"}
                  fontFamily="var(--font-jetbrains), ui-monospace, monospace"
                >
                  {n.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      {/* Legend + live updated */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px]">
          <LegendDot color={COLORS.blue} label="Identity" />
          <LegendDot color={COLORS.purple} label="Department" />
          <LegendDot color={COLORS.cyan} label="Agent" />
          <LegendDot color={COLORS.amber} label="Escalation" dashed />
        </div>
        <div className="flex items-center gap-2 text-[11px] text-ink-tertiary">
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 rounded-full bg-brand-green opacity-70 animate-pulse-dot" />
            <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
          </span>
          <span className="numeric">
            Updated {secs.toFixed(1)}s ago
          </span>
        </div>
      </div>
    </div>
  );
}

function LegendDot({
  color,
  label,
  dashed,
}: {
  color: string;
  label: string;
  dashed?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className="inline-block h-1.5 w-3 rounded-sm"
        style={{
          background: dashed
            ? `repeating-linear-gradient(90deg, ${color} 0 3px, transparent 3px 6px)`
            : color,
        }}
      />
      <span className="text-ink-secondary">{label}</span>
    </span>
  );
}
