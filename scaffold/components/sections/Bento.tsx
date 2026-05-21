"use client";

import { motion } from "framer-motion";
import {
  Activity,
  AlertOctagon,
  ClipboardCheck,
  GitBranch,
  Lock,
  PlayCircle,
  ShieldCheck,
  UserCheck,
  Wallet,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { GlowCard } from "@/components/ui/GlowCard";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Bento() {
  return (
    <section id="platform" className="relative py-24 md:py-32">
      <Container>
        <SectionHeader
          eyebrow="Platform"
          title={
            <>
              One operational graph for every agent,
              <br className="hidden md:block" /> action, and dollar.
            </>
          }
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-12 md:grid-rows-[auto_auto_auto]"
        >
          {/* Row 1: Agent graph (wide) + Permissions */}
          <motion.div variants={fadeUp} className="md:col-span-7">
            <BentoAgentGraph />
          </motion.div>
          <motion.div variants={fadeUp} className="md:col-span-5">
            <BentoPermissions />
          </motion.div>

          {/* Row 2: Actions + Spend control + Spend trajectory */}
          <motion.div variants={fadeUp} className="md:col-span-4">
            <BentoActions />
          </motion.div>
          <motion.div variants={fadeUp} className="md:col-span-4">
            <BentoSpendControl />
          </motion.div>
          <motion.div variants={fadeUp} className="md:col-span-4">
            <BentoSpendTrajectory />
          </motion.div>

          {/* Row 3: 4 small icon cards */}
          <motion.div variants={fadeUp} className="md:col-span-3">
            <SmallIconCard
              icon={<ClipboardCheck className="h-4 w-4" />}
              title="Audit log"
              desc="Every tool call signed, immutable, and replayable for compliance review."
            />
          </motion.div>
          <motion.div variants={fadeUp} className="md:col-span-3">
            <SmallIconCard
              icon={<AlertOctagon className="h-4 w-4" />}
              title="Anomaly engine"
              desc="Flags off-pattern actions, runaway loops, and credential misuse in real time."
            />
          </motion.div>
          <motion.div variants={fadeUp} className="md:col-span-3">
            <SmallIconCard
              icon={<UserCheck className="h-4 w-4" />}
              title="Human-in-loop"
              desc="Tiered approval gates: from quiet auto-approve to executive sign-off."
            />
          </motion.div>
          <motion.div variants={fadeUp} className="md:col-span-3">
            <SmallIconCard
              icon={<ShieldCheck className="h-4 w-4" />}
              title="Compliance"
              desc="EU AI Act, SOC 2, and HIPAA mappings generated from your policy graph."
            />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

function CardHeader({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <div className="grid h-7 w-7 place-items-center rounded-md border border-line bg-white/[0.03] text-ink-secondary">
          {icon}
        </div>
        <h3 className="text-[15px] font-medium tracking-[-0.01em] text-ink-primary">
          {title}
        </h3>
      </div>
      <p className="mt-3 max-w-[460px] text-[13.5px] leading-[1.55] text-ink-secondary">
        {desc}
      </p>
    </div>
  );
}

function BentoAgentGraph() {
  return (
    <GlowCard className="h-full" glowColor="rgba(59,130,246,0.18)">
      <div className="flex h-full flex-col gap-5 p-6">
        <CardHeader
          icon={<GitBranch className="h-4 w-4 text-brand-blue" />}
          title="Agent graph"
          desc="Every agent, sub-agent, and tool mapped as one operational graph — with inherited policy and revocable scopes."
        />
        <div className="flex flex-wrap gap-2">
          <Badge tone="blue">42 agents</Badge>
          <Badge tone="purple">7 teams</Badge>
          <Badge tone="cyan">218 tools</Badge>
        </div>
        <div className="mt-auto">
          <MiniGraph />
        </div>
      </div>
    </GlowCard>
  );
}

function MiniGraph() {
  return (
    <svg viewBox="0 0 400 140" className="h-auto w-full" aria-hidden>
      <defs>
        <linearGradient id="mg-blue" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mg-purple" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
          <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mg-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
          <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* edges */}
      <g fill="none" strokeLinecap="round">
        {[
          { d: "M 40 70 C 110 70, 110 30, 180 30", g: "mg-purple" },
          { d: "M 40 70 C 110 70, 110 70, 180 70", g: "mg-blue" },
          { d: "M 40 70 C 110 70, 110 110, 180 110", g: "mg-cyan" },
          { d: "M 180 30 C 260 30, 260 20, 340 20", g: "mg-purple" },
          { d: "M 180 30 C 260 30, 260 50, 340 50", g: "mg-purple" },
          { d: "M 180 70 C 260 70, 260 75, 340 75", g: "mg-blue" },
          { d: "M 180 110 C 260 110, 260 100, 340 100", g: "mg-cyan" },
          { d: "M 180 110 C 260 110, 260 125, 340 125", g: "mg-cyan" },
        ].map((e, i) => (
          <g key={i}>
            <path d={e.d} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <motion.path
              d={e.d}
              stroke={`url(#${e.g})`}
              strokeWidth="1.2"
              strokeDasharray="40 160"
              initial={{ strokeDashoffset: 200 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{
                duration: 3 + (i % 3) * 0.4,
                repeat: Infinity,
                ease: "linear",
                delay: -((i * 0.4) % 3),
              }}
            />
          </g>
        ))}
      </g>
      {/* nodes */}
      <g>
        <circle cx={40} cy={70} r="14" fill="#0F1626" stroke="#3B82F6" strokeWidth="1.2" />
        <circle cx={40} cy={70} r="5" fill="#3B82F6" fillOpacity="0.8" />
        {[
          { x: 180, y: 30, c: "#8B5CF6" },
          { x: 180, y: 70, c: "#3B82F6" },
          { x: 180, y: 110, c: "#22D3EE" },
        ].map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r="9" fill="#0F1626" stroke={n.c} strokeWidth="1" />
            <circle cx={n.x} cy={n.y} r="3.5" fill={n.c} fillOpacity="0.85" />
          </g>
        ))}
        {[
          { x: 340, y: 20, c: "#8B5CF6" },
          { x: 340, y: 50, c: "#8B5CF6" },
          { x: 340, y: 75, c: "#3B82F6" },
          { x: 340, y: 100, c: "#22D3EE" },
          { x: 340, y: 125, c: "#22D3EE" },
        ].map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r="3" fill={n.c} />
        ))}
      </g>
    </svg>
  );
}

function BentoPermissions() {
  return (
    <GlowCard className="h-full" glowColor="rgba(139,92,246,0.18)">
      <div className="flex h-full flex-col gap-5 p-6">
        <CardHeader
          icon={<Lock className="h-4 w-4 text-brand-purple" />}
          title="Permissions"
          desc="Scoped, revocable, time-bound. Least-privilege by default. Inherits from team and role."
        />
        <div className="mt-auto flex flex-col gap-2 rounded-lg border border-line bg-white/[0.015] p-3">
          {[
            { scope: "salesforce:read", ttl: "30d", tone: "green" as const },
            { scope: "email:send", ttl: "approval", tone: "amber" as const },
            { scope: "netsuite:write", ttl: "denied", tone: "neutral" as const },
            { scope: "github:read", ttl: "7d", tone: "green" as const },
          ].map((p) => (
            <div
              key={p.scope}
              className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-[12px] hover:bg-white/[0.02]"
            >
              <span className="numeric text-ink-secondary">{p.scope}</span>
              <span
                className={
                  p.tone === "green"
                    ? "text-brand-green"
                    : p.tone === "amber"
                      ? "text-brand-amber"
                      : "text-ink-tertiary line-through"
                }
              >
                {p.ttl}
              </span>
            </div>
          ))}
        </div>
      </div>
    </GlowCard>
  );
}

function BentoActions() {
  return (
    <GlowCard className="h-full" glowColor="rgba(34,211,238,0.18)">
      <div className="flex h-full flex-col gap-4 p-6">
        <CardHeader
          icon={<PlayCircle className="h-4 w-4 text-brand-cyan" />}
          title="Actions"
          desc="Every tool call logged, replayable, and approval-gated by policy."
        />
        <div className="mt-auto space-y-2 font-mono text-[11.5px]">
          {[
            { t: "14:32:08", a: "salesforce.upsert", s: "ok", c: "text-brand-green" },
            { t: "14:32:11", a: "gmail.send (queued)", s: "review", c: "text-brand-amber" },
            { t: "14:32:14", a: "zendesk.reply", s: "ok", c: "text-brand-green" },
            { t: "14:32:18", a: "netsuite.write", s: "denied", c: "text-[#F87171]" },
          ].map((r) => (
            <div key={r.t} className="flex items-center gap-2.5">
              <span className="text-ink-tertiary numeric">{r.t}</span>
              <span className="text-ink-secondary truncate">{r.a}</span>
              <span className={`ml-auto ${r.c}`}>{r.s}</span>
            </div>
          ))}
        </div>
      </div>
    </GlowCard>
  );
}

function BentoSpendControl() {
  return (
    <GlowCard className="h-full" glowColor="rgba(59,130,246,0.18)">
      <div className="flex h-full flex-col gap-4 p-6">
        <CardHeader
          icon={<Wallet className="h-4 w-4 text-brand-blue" />}
          title="Spend control"
          desc="Per-agent, per-team, per-model budgets with hard caps and attribution."
        />
        <div className="mt-auto space-y-3">
          {[
            { l: "Sales", v: 0.74, t: "$1,840 / $2,500", c: "#22C55E" },
            { l: "Ops", v: 0.92, t: "$1,610 / $1,750", c: "#F59E0B" },
            { l: "Finance", v: 0.41, t: "$397 / $960", c: "#22D3EE" },
          ].map((b) => (
            <div key={b.l}>
              <div className="mb-1 flex items-center justify-between text-[11.5px]">
                <span className="text-ink-secondary">{b.l}</span>
                <span className="numeric text-ink-tertiary">{b.t}</span>
              </div>
              <div className="h-1 rounded-full bg-white/[0.05]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${b.v * 100}%` }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{ background: b.c }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </GlowCard>
  );
}

function BentoSpendTrajectory() {
  return (
    <GlowCard className="h-full" glowColor="rgba(139,92,246,0.18)">
      <div className="flex h-full flex-col gap-4 p-6">
        <CardHeader
          icon={<Activity className="h-4 w-4 text-brand-purple" />}
          title="Spend trajectory"
          desc="Forecasted run rate against cap with early-warning anomaly detection."
        />
        <div className="mt-auto">
          <div className="mb-2 flex items-baseline justify-between">
            <div className="numeric text-[22px] tracking-[-0.02em] text-ink-primary">
              $128.4K
            </div>
            <div className="text-[11.5px] text-brand-green">+6.1% MoM</div>
          </div>
          <Sparkline />
        </div>
      </div>
    </GlowCard>
  );
}

function Sparkline() {
  const points = [
    [0, 50],
    [20, 45],
    [40, 48],
    [60, 38],
    [80, 42],
    [100, 32],
    [120, 36],
    [140, 28],
    [160, 30],
    [180, 22],
    [200, 26],
    [220, 18],
    [240, 14],
  ];
  const d =
    "M " +
    points
      .map(([x, y], i) => {
        if (i === 0) return `${x} ${y}`;
        const [px, py] = points[i - 1];
        const cx1 = (px + x) / 2;
        return `C ${cx1} ${py}, ${cx1} ${y}, ${x} ${y}`;
      })
      .join(" ");
  const fill = `${d} L 240 70 L 0 70 Z`;
  return (
    <svg viewBox="0 0 240 70" className="h-12 w-full" aria-hidden>
      <defs>
        <linearGradient id="sl-fill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sl-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <motion.path
        d={fill}
        fill="url(#sl-fill)"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.4, delay: 0.4 }}
      />
      <motion.path
        d={d}
        fill="none"
        stroke="url(#sl-stroke)"
        strokeWidth="1.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

function SmallIconCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <GlowCard className="h-full" glowColor="rgba(59,130,246,0.12)">
      <div className="flex h-full flex-col gap-3 p-5">
        <div className="grid h-7 w-7 place-items-center rounded-md border border-line bg-white/[0.03] text-ink-secondary">
          {icon}
        </div>
        <h3 className="text-[14px] font-medium text-ink-primary">{title}</h3>
        <p className="text-[12.5px] leading-[1.5] text-ink-secondary">{desc}</p>
      </div>
    </GlowCard>
  );
}
