"use client";

import { motion } from "framer-motion";
import {
  FileCheck,
  Globe2,
  HeartPulse,
  Landmark,
  ScrollText,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const badges = [
  { icon: <ShieldCheck className="h-3.5 w-3.5" />, label: "SOC 2 Type II" },
  { icon: <FileCheck className="h-3.5 w-3.5" />, label: "ISO 27001" },
  { icon: <HeartPulse className="h-3.5 w-3.5" />, label: "HIPAA" },
  { icon: <Globe2 className="h-3.5 w-3.5" />, label: "GDPR" },
  { icon: <Landmark className="h-3.5 w-3.5" />, label: "EU AI Act" },
  { icon: <ScrollText className="h-3.5 w-3.5" />, label: "SSO / SCIM" },
];

export function Security() {
  return (
    <section id="security" className="relative py-12 md:py-16">
      <Container>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="surface flex flex-wrap items-center justify-center gap-2.5 rounded-card px-5 py-6 md:gap-4 md:px-8"
        >
          {badges.map((b) => (
            <motion.div
              key={b.label}
              variants={fadeUp}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.02] px-3 py-1.5 text-[12px] text-ink-secondary"
            >
              <span className="text-ink-tertiary">{b.icon}</span>
              {b.label}
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
