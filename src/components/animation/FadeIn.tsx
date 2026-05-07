"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

export default function FadeIn({ children, delay = 0, direction = "up", className }: FadeInProps) {
  const directionClasses = {
    up: "animate-fade-in-up",
    down: "animate-fade-in-down",
    left: "animate-fade-in-left",
    right: "animate-fade-in-right",
  };

  return (
    <div 
      className={cn(directionClasses[direction], className)}
      style={{ 
        animationDelay: `${delay}s`,
        opacity: 0 // Ensure it starts invisible before animation
      }}
    >
      {children}
    </div>
  );
}
