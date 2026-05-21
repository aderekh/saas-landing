"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { wordReveal, stagger, fadeUp, easeOutExpo } from "@/lib/motion";

const headlineLine1 = "Run your AI workforce";
const headlineLine2 = "like a real organization.";

const customers = ["Northwind", "Arcadia", "Helix Bio", "Lumen", "Parallax"];

export function Hero() {
  const w1 = headlineLine1.split(" ");
  const w2 = headlineLine2.split(" ");

  return (
    <section className="relative isolate overflow-hidden pt-32 pb-24 md:pt-40 md:pb-28">
      <div aria-hidden className="bg-mesh absolute inset-0 -z-20" />
      <div aria-hidden className="bg-grid absolute inset-0 -z-10 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-32 -z-10 h-[480px]"
        style={{
          background:
            "radial-gradient(ellipse 50% 80% at 50% 30%, rgba(59,130,246,0.18), transparent 70%)",
        }}
      />

      <Container>
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            <Badge tone="blue" dot icon={<ShieldCheck className="h-3 w-3" />}>
              SOC 2 Type II · ISO 27001 · HIPAA-ready
            </Badge>
          </motion.div>

          <motion.h1
            variants={stagger}
            initial="hidden"
            animate="show"
            className="mt-8 max-w-[820px] text-[40px] leading-[1.04] tracking-[-0.035em] text-ink-primary md:text-[64px] md:leading-[1.02]"
          >
            <span className="block">
              {w1.map((w, i) => (
                <span key={`l1-${i}`} className="inline-block overflow-hidden align-bottom pr-[0.28em]">
                  <motion.span variants={wordReveal} className="inline-block">
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
            <span className="block gradient-text-blue">
              {w2.map((w, i) => (
                <span key={`l2-${i}`} className="inline-block overflow-hidden align-bottom pr-[0.28em]">
                  <motion.span variants={wordReveal} className="inline-block">
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: easeOutExpo }}
            className="mt-6 max-w-[640px] text-[16px] leading-[1.6] text-ink-secondary md:text-[17px]"
          >
            Meridian is the control plane for enterprise AI — manage every agent,
            permission, action, and dollar of spend from one operational graph.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: easeOutExpo }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Button variant="primary" size="lg" trailingArrow>
              Request early access
            </Button>
            <Button variant="secondary" size="lg">
              Book private demo
            </Button>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            transition={{ delayChildren: 1.0 }}
            className="mt-20 flex w-full flex-col items-center gap-5"
          >
            <motion.div variants={fadeUp}>
              <span className="text-eyebrow uppercase text-ink-tertiary">
                Built with teams at
              </span>
            </motion.div>
            <motion.ul
              variants={fadeUp}
              className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4"
            >
              {customers.map((c) => (
                <li
                  key={c}
                  className="text-[15px] font-medium tracking-[-0.01em] text-ink-tertiary transition-colors hover:text-ink-secondary"
                >
                  {c}
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
