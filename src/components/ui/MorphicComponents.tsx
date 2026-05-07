import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  vibrant?: boolean;
}

export function GlassCard({ children, className, vibrant, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass rounded-[2.5rem] p-8 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10",
        vibrant && "border-primary/40 ring-1 ring-primary/20",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export function LiquidButton({ children, className, variant = 'primary', ...props }: LiquidButtonProps) {
  return (
    <button
      className={cn(
        "relative group px-8 py-4 font-black text-white overflow-hidden transition-all duration-300 active:scale-95 rounded-2xl",
        className
      )}
      {...props}
    >
      <div className={cn(
        "absolute inset-0 transition-opacity duration-500",
        variant === 'primary' ? "bg-linear-to-br from-primary via-primary/80 to-accent animate-gradient-x" : "bg-linear-to-br from-secondary via-secondary/80 to-orange-500 animate-gradient-x",
        "opacity-90 group-hover:opacity-100"
      )} />
      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity" />
      <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-md">
        {children}
      </span>
    </button>
  );
}
