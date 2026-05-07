"use client";

import React from "react";
import { Icons } from "@/lib/icons";

export default function ToolPlaceholder({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center min-h-[400px]">
      <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mb-8 animate-pulse">
        <Icons.zap className="w-10 h-10 text-primary" />
      </div>
      <h2 className="text-3xl font-black mb-4">{title}</h2>
      <p className="text-xl text-text-secondary max-w-md mx-auto">
        We are working hard to bring this tool to life. Stay tuned for updates!
      </p>
    </div>
  );
}
