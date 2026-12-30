import { ReactNode } from "react";
import { clsx } from "clsx";

type LiquidGlassProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "nav" | "section" | "button";
  variant?: "nav" | "panel" | "button";
};

export default function LiquidGlass({
  children,
  className,
  as = "div",
  variant = "panel",
}: LiquidGlassProps) {
  const Tag = as as any;
  return (
    <Tag
      className={clsx(
        "relative overflow-hidden rounded-2xl border backdrop-blur-xl saturate-150",
        "bg-[var(--sheet)] border-[var(--glass-border)] shadow-[var(--glass-shadow)]",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/40 before:to-transparent before:opacity-60",
        "transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
        variant === "button" && "hover:-translate-y-0.5 active:scale-[0.97]",
        className
      )}
    >
      {children}
    </Tag>
  );
}
