"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface Tab {
  label: string;
  value: string;
  icon?: React.ReactNode;
  active: boolean;
  onClick: () => void;
}

interface TabsProps {
  tabs: Tab[];
  className?: string;
}

export default function Tabs({ tabs, className }: TabsProps) {
  return (
    <div className={cn("flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-2xl w-fit", className)}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={tab.onClick}
          className={cn(
            "relative flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-black transition-all duration-300",
            tab.active
              ? "bg-white shadow-md text-primary"
              : "text-text-tertiary hover:text-text-secondary hover:bg-white/50"
          )}
        >
          <span className="relative z-10 flex items-center gap-2">
            {tab.icon}
            {tab.label}
          </span>
        </button>
      ))}
    </div>
  );
}
