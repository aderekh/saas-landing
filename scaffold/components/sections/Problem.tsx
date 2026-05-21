"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const stats = [
  {
    big: "37×",
    desc: "Shadow agents running without scoped permissions or audit trail",
    tone: "rgba(139,92,246,0.18)",
  },
  {
    big: "$4.2M",
    desc: "Median annual AI spend with zero attribution per agent or team",
    tone: "rgba(59,130,246,0.18)",
  },
  {
    big: "68%",
    desc: "Of agent actions execute without a clear approval policy in place",
    tone: "rgba(34,211,238,0.16)",
  },
];

export function Problem() {
  return (
    <section className="relative py-24 md:py-36">
      <Container>
        <SectionHeader
          eyebrow="The problem"
          title={
            <>
              Most enterprises deploy AI agents
              <br className="hidden md:block" /> faster than they can govern them.
            </>
          }
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-3 md:gap-5"
        >
          {stats.map((s) => (
            <motion.div
              key={s.big}
              variants={fadeUp}
              className="surface relative overflow-hidden rounded-card p-6 md:p-8"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full blur-3xl"
                style={{ background: s.tone }}
              />
              <div className="numeric text-[56px] leading-none tracking-[-0.04em] text-ink-primary md:text-[72px]">
                {s.big}
              </div>
              <div className="mt-5 max-w-[280px] text-[14.5px] leading-[1.55] text-ink-secondary">
                {s.desc}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
