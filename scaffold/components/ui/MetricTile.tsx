"use client";

import { useEffect, useRef, useState } from "react";
import {
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  motion,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/cn";

type Tone = "up" | "down" | "neutral" | "warning";

type Props = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: string;
  tone?: Tone;
  caption?: string;
  className?: string;
};

const toneStyles: Record<Tone, { text: string; icon: React.ReactNode | null }> = {
  up: { text: "text-brand-green", icon: <ArrowUpRight className="h-3 w-3" /> },
  down: { text: "text-[#F87171]", icon: <ArrowDownRight className="h-3 w-3" /> },
  neutral: { text: "text-ink-tertiary", icon: null },
  warning: {
    text: "text-brand-amber",
    icon: <AlertTriangle className="h-3 w-3" />,
  },
};

function formatNumber(n: number, decimals: number) {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function MetricTile({
  label,
  value,
  prefix,
  suffix,
  decimals = 0,
  delta,
  tone = "neutral",
  caption,
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 18, mass: 1 });
  const display = useTransform(spring, (v) => formatNumber(v, decimals));
  const [text, setText] = useState(formatNumber(0, decimals));

  useEffect(() => {
    const unsub = display.on("change", setText);
    return () => unsub();
  }, [display]);

  useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, value, mv]);

  const t = toneStyles[tone];

  return (
    <div
      ref={ref}
      className={cn(
        "surface flex flex-col gap-2 rounded-card px-4 py-3.5",
        className,
      )}
    >
      <div className="text-eyebrow uppercase text-ink-tertiary">{label}</div>
      <div className="flex items-baseline gap-1">
        {prefix && (
          <span className="numeric text-[18px] text-ink-secondary">{prefix}</span>
        )}
        <motion.span className="numeric text-[28px] leading-none text-ink-primary tracking-tight">
          {text}
        </motion.span>
        {suffix && (
          <span className="numeric text-[14px] text-ink-tertiary">{suffix}</span>
        )}
      </div>
      <div className="flex items-center gap-1.5 text-[12px]">
        {delta && (
          <span className={cn("inline-flex items-center gap-0.5", t.text)}>
            {t.icon}
            {delta}
          </span>
        )}
        {caption && (
          <span className="text-ink-tertiary">
            {delta && "· "}
            {caption}
          </span>
        )}
      </div>
    </div>
  );
}
