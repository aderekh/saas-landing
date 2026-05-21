"use client";

import { ArrowRight } from "lucide-react";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
  trailingArrow?: boolean;
  children: ReactNode;
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-10 px-4 text-[14px]",
  lg: "h-12 px-5 text-[15px]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-white text-[#0A0E1A] hover:bg-white/90 border border-transparent shadow-[0_0_0_1px_rgba(255,255,255,0.16),0_8px_24px_-12px_rgba(59,130,246,0.5)]",
  secondary:
    "bg-white/[0.04] text-ink-primary border border-line hover:border-line-strong hover:bg-white/[0.06]",
  ghost: "bg-transparent text-ink-secondary hover:text-ink-primary",
};

export const Button = forwardRef<HTMLButtonElement, Props>(function Button(
  { variant = "primary", size = "md", trailingArrow, className, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        "group inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-all duration-200 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg-base",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizes[size],
        variants[variant],
        className,
      )}
      {...rest}
    >
      <span className="whitespace-nowrap">{children}</span>
      {trailingArrow && (
        <ArrowRight
          aria-hidden
          className="h-[14px] w-[14px] transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </button>
  );
});
