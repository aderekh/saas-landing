import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "blue" | "cyan" | "purple" | "amber" | "green";

type Props = {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  dot?: boolean;
  icon?: ReactNode;
};

const tones: Record<Tone, { border: string; text: string; dot: string; bg: string }> = {
  neutral: {
    border: "border-line",
    text: "text-ink-secondary",
    dot: "bg-ink-tertiary",
    bg: "bg-white/[0.02]",
  },
  blue: {
    border: "border-brand-blue/30",
    text: "text-[#9DBEFE]",
    dot: "bg-brand-blue",
    bg: "bg-brand-blue/[0.08]",
  },
  cyan: {
    border: "border-brand-cyan/30",
    text: "text-[#8EE9FA]",
    dot: "bg-brand-cyan",
    bg: "bg-brand-cyan/[0.08]",
  },
  purple: {
    border: "border-brand-purple/30",
    text: "text-[#C2ADFC]",
    dot: "bg-brand-purple",
    bg: "bg-brand-purple/[0.08]",
  },
  amber: {
    border: "border-brand-amber/30",
    text: "text-[#FBC97A]",
    dot: "bg-brand-amber",
    bg: "bg-brand-amber/[0.08]",
  },
  green: {
    border: "border-brand-green/30",
    text: "text-[#86E2A0]",
    dot: "bg-brand-green",
    bg: "bg-brand-green/[0.08]",
  },
};

export function Badge({ children, tone = "neutral", className, dot, icon }: Props) {
  const t = tones[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] tracking-[0.04em]",
        t.border,
        t.text,
        t.bg,
        className,
      )}
    >
      {dot && (
        <span className="relative inline-flex">
          <span className={cn("h-1.5 w-1.5 rounded-full", t.dot)} />
          <span
            className={cn(
              "absolute inset-0 h-1.5 w-1.5 rounded-full animate-pulse-dot",
              t.dot,
            )}
          />
        </span>
      )}
      {icon}
      {children}
    </span>
  );
}
