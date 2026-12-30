"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Tab {
  label: string;
  value: string;
  icon?: ReactNode;
  active: boolean;
  onClick: () => void;
}

export default function Tabs({ tabs, className }: { tabs: Tab[]; className?: string }) {
  return (
    <div role="group" aria-label="Calculation mode" className={cn("tool-tabs flex flex-wrap gap-1", className)}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          type="button"
          aria-pressed={tab.active}
          onClick={tab.onClick}
          className="flex items-center gap-2 text-sm"
        >
          {tab.icon && <span aria-hidden="true">{tab.icon}</span>}
          {tab.label}
        </button>
      ))}
    </div>
  );
}
