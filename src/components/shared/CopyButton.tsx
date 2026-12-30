"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface CopyButtonProps {
  value: string;
  className?: string;
  label?: string;
}

export default function CopyButton({ value, className, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      toast.error("Clipboard access is unavailable.");
      return;
    }
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-xl transition-all font-bold text-sm",
        copied
          ? "bg-green-500 text-white shadow-lg shadow-green-500/20"
          : "bg-slate-100 text-text-secondary hover:bg-slate-200",
        className
      )}
    >
      {copied ? <Icons.check className="w-4 h-4" /> : <Icons.copy className="w-4 h-4" />}
      {label || (copied ? "Copied!" : "Copy")}
    </button>
  );
}
