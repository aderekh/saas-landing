"use client";

import { motion } from "framer-motion";
import { Activity, ChevronRight, MoreHorizontal } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { MetricTile } from "@/components/ui/MetricTile";
import { AgentGraph } from "@/components/graph/AgentGraph";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Dashboard() {
  return (
    <section className="relative py-12 md:py-16">
      <Container>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative"
        >
          {/* gradient border */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-px rounded-[20px] opacity-70"
            style={{
              background:
                "linear-gradient(135deg, rgba(59,130,246,0.45), rgba(139,92,246,0.32) 50%, rgba(34,211,238,0.32))",
              padding: 1,
              WebkitMask:
                "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
              borderRadius: 20,
            }}
          />

          <motion.div
            variants={fadeUp}
            className="relative overflow-hidden rounded-[20px] surface-elevated"
            style={{
              background:
                "radial-gradient(ellipse 100% 60% at 50% 0%, rgba(59,130,246,0.08), transparent 60%), rgba(15,22,38,0.65)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Top status bar */}
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5 md:px-7">
              <div className="flex items-center gap-3">
                <div className="text-eyebrow uppercase text-ink-tertiary flex items-center gap-1.5">
                  <span className="relative inline-flex h-1.5 w-1.5">
                    <span className="absolute inset-0 animate-pulse-dot rounded-full bg-brand-green" />
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                  </span>
                  Control plane · Live
                </div>
                <div className="hidden h-3 w-px bg-line md:block" />
                <div className="hidden text-[12.5px] text-ink-secondary md:block">
                  Agent operations · last 24h
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-1.5 text-[12px] text-ink-tertiary md:flex">
                  <Activity className="h-3 w-3 text-brand-green" />
                  <span className="numeric">42 agents online</span>
                </div>
                <button
                  aria-label="More"
                  className="rounded-md border border-line p-1 text-ink-tertiary hover:text-ink-primary"
                >
                  <MoreHorizontal className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Metric tiles */}
            <div className="grid grid-cols-2 gap-3 px-5 py-5 md:grid-cols-4 md:gap-4 md:px-7 md:py-6">
              <MetricTile
                label="Actions / hr"
                value={14820}
                tone="up"
                delta="+8.2%"
                caption="vs 24h avg"
              />
              <MetricTile
                label="Spend · 24h"
                value={3847}
                prefix="$"
                tone="neutral"
                caption="62% of cap"
              />
              <MetricTile
                label="Policy denials"
                value={23}
                tone="warning"
                delta="3 require review"
              />
              <MetricTile
                label="Trust score"
                value={94.7}
                decimals={1}
                tone="up"
                delta="+0.4"
                caption="rolling 7d"
              />
            </div>

            {/* Graph area */}
            <div className="border-t border-line px-3 py-5 md:px-7 md:py-7">
              <div className="mb-4 flex items-center justify-between px-2 md:px-0">
                <div className="text-[12.5px] text-ink-secondary">
                  <span className="text-ink-primary">Agent graph</span>
                  <span className="ml-2 text-ink-tertiary">/ org → dept → agent → tool</span>
                </div>
                <button className="hidden items-center gap-1 rounded-full border border-line px-2.5 py-1 text-[11.5px] text-ink-secondary transition-colors hover:border-line-strong hover:text-ink-primary md:inline-flex">
                  View topology
                  <ChevronRight className="h-3 w-3" />
                </button>
              </div>
              <AgentGraph />
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
