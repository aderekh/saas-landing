"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const steps = [
  {
    n: "01",
    label: "Connect",
    color: "#3B82F6",
    body:
      "Plug into your stack — SSO and IdP, model providers, agent frameworks, and tool APIs.",
  },
  {
    n: "02",
    label: "Govern",
    color: "#8B5CF6",
    body:
      "Author policy as code. Permissions, budgets, and approvals are enforced at the action layer.",
  },
  {
    n: "03",
    label: "Operate",
    color: "#22D3EE",
    body:
      "Run with full visibility — live graph, audit trail, spend telemetry, and anomaly detection.",
  },
];

export function HowItWorks() {
  return (
    <section className="relative py-24 md:py-32">
      <Container>
        <SectionHeader eyebrow="How it works" title="From connect to operate in three steps." />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative mt-14 overflow-hidden rounded-card border border-line bg-white/[0.015] md:mt-16"
        >
          {/* connecting animated line (desktop) */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[88px] hidden h-px md:block"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(59,130,246,0.4), rgba(139,92,246,0.4), rgba(34,211,238,0.4), transparent)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-[88px] hidden h-px overflow-hidden md:block"
          >
            <motion.div
              initial={{ x: "-30%" }}
              animate={{ x: "100%" }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "linear",
              }}
              className="h-px w-[30%]"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)",
              }}
            />
          </div>

          <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
            {steps.map((s) => (
              <motion.div
                key={s.n}
                variants={fadeUp}
                className="flex flex-col gap-4 p-7 md:p-9"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="numeric text-[13px] tracking-[0.1em]"
                    style={{ color: s.color }}
                  >
                    {s.n}
                  </span>
                  <span className="h-px w-6" style={{ background: `${s.color}80` }} />
                  <span className="text-eyebrow uppercase text-ink-tertiary">
                    {s.label}
                  </span>
                </div>
                <div className="relative">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{
                      background: s.color,
                      boxShadow: `0 0 0 4px ${s.color}20, 0 0 16px ${s.color}80`,
                    }}
                  />
                </div>
                <h3 className="text-[22px] font-medium leading-[1.15] tracking-[-0.02em] text-ink-primary md:text-[24px]">
                  {s.label}
                </h3>
                <p className="max-w-[300px] text-[14px] leading-[1.6] text-ink-secondary">
                  {s.body}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
