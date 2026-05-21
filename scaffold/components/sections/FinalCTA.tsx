"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function FinalCTA() {
  return (
    <section className="relative py-24 md:py-32">
      <Container>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative overflow-hidden rounded-[24px] border border-line bg-white/[0.015]"
        >
          {/* mesh gradient */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 80% at 8% 10%, rgba(59,130,246,0.35), transparent 55%), radial-gradient(ellipse 60% 80% at 92% 100%, rgba(139,92,246,0.4), transparent 55%), radial-gradient(ellipse 80% 60% at 50% 50%, rgba(34,211,238,0.08), transparent 70%)",
            }}
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-50 bg-grid"
          />

          <div className="relative flex flex-col items-center px-6 py-16 text-center md:px-12 md:py-24">
            <motion.h2
              variants={fadeUp}
              className="max-w-[700px] text-[32px] leading-[1.1] tracking-[-0.025em] text-ink-primary md:text-[48px] md:leading-[1.05]"
            >
              Bring discipline to your AI workforce.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-[540px] text-[15px] leading-[1.6] text-ink-secondary md:text-[16px]"
            >
              Give every agent an identity, every action a policy, every dollar
              an owner.
            </motion.p>
            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
            >
              <Button variant="primary" size="lg" trailingArrow>
                Request demo
              </Button>
              <Button variant="secondary" size="lg">
                Talk to founding team
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
