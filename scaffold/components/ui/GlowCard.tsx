"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  glowColor?: string;
  interactive?: boolean;
};

export function GlowCard({
  children,
  className,
  innerClassName,
  glowColor = "rgba(59,130,246,0.18)",
  interactive = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (!interactive || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        "group relative overflow-hidden rounded-card border border-line bg-white/[0.02] transition-colors duration-200",
        interactive && "hover:border-line-strong",
        className,
      )}
      style={
        {
          "--glow": glowColor,
        } as React.CSSProperties
      }
    >
      {interactive && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), var(--glow), transparent 60%)",
          }}
        />
      )}
      <div className={cn("relative h-full", innerClassName)}>{children}</div>
    </div>
  );
}
