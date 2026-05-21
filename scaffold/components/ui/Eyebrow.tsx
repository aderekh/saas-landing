import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export function Eyebrow({ children, className }: Props) {
  return (
    <div
      className={cn(
        "text-eyebrow uppercase text-ink-tertiary font-medium",
        className,
      )}
    >
      {children}
    </div>
  );
}
