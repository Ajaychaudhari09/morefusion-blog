"use client";

import React from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { type Tool } from "@/lib/tools";
import { cn } from "@/lib/utils";

export default function ToolCard({ tool, className }: { tool: Tool; className?: string }) {
  const Icon = Icons[tool.icon as keyof typeof Icons] || Icons.sparkles;

  return (
    <div
      className={cn(
        "group relative flex flex-col p-8 glassmorphism rounded-[2.5rem] border border-slate-100 transition-all duration-500 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10 bg-white hover:-translate-y-2 cursor-pointer",
        className
      )}
    >
      {/* Absolute clickable overlay covering the entire card */}
      <Link
        href={`/tools/${tool.slug}`}
        className="absolute inset-0 z-10 rounded-[2.5rem]"
        aria-label={`Launch ${tool.title}`}
      />

      <div className="relative z-20 flex flex-col h-full grow pointer-events-none">
        <div className="flex items-start justify-between mb-8">
          <div className="w-16 h-16 liquid-morphism flex items-center justify-center text-white rounded-2xl shadow-xl shadow-primary/20 group-hover:rotate-6 transition-transform duration-500">
            <Icon className="w-8 h-8" />
          </div>
          <div className="flex flex-col items-end gap-2">
            {tool.isTrending && (
              <span className="px-3 py-1 bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-1">
                <Icons.zap className="w-3 h-3" /> Trending
              </span>
            )}
            {tool.isNew && (
              <span className="px-3 py-1 bg-green-100 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-full">
                New
              </span>
            )}
          </div>
        </div>

        <h3 className="text-2xl font-black mb-3 text-slate-900 group-hover:text-primary transition-colors leading-tight">
          {tool.title.split("-")[0].trim()}
        </h3>

        <p className="text-sm text-text-secondary mb-8 line-clamp-2 font-medium leading-relaxed">
          {tool.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-sm font-black text-primary group-hover:gap-3 transition-all">
            Launch Tool
            <Icons.arrowRight className="w-4 h-4" />
          </div>
          <span className={cn(
            "text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg flex items-center gap-1",
            tool.processingLocation === "server"
              ? "bg-purple-50 text-purple-700 border border-purple-200"
              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
          )}>
            {tool.processingLocation === "server" ? "🤖 AI Server" : "⚡ 100% Local"}
          </span>
        </div>
      </div>

      <div className="absolute inset-0 border-2 border-primary/0 rounded-4xl group-hover:border-primary/5 transition-all pointer-events-none" />
    </div>
  );
}
