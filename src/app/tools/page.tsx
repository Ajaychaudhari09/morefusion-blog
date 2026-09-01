import React from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { TOOLS_BY_CATEGORY, TOOLS_REGISTRY } from "@/lib/tools";
import ToolsExplorer from "@/components/tools/ToolsExplorer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tools & Browser Utilities",
  description:
    "Explore our collection of 25+ free, high-performance browser tools for developers, calculators, formatters, and converters.",
  alternates: {
    canonical: "https://morefusion.in/tools",
  },
};

const categoryInfo = [
  { id: "calculator", title: "Calculators", icon: "percent", desc: "Precision financial and mathematical calculators." },
  { id: "generator", title: "Generators", icon: "zap", desc: "Instantly create passwords, UUIDs, and more." },
  { id: "formatter", title: "Formatters", icon: "code", desc: "Clean up and validate your code data." },
  { id: "converter", title: "Converters", icon: "refresh", desc: "Switch between units and formats easily." },
  { id: "developer", title: "Developer Tools", icon: "binary", desc: "Advanced utilities for software engineers." },
  { id: "seo", title: "SEO Tools", icon: "search", desc: "Optimize your web presence for search engines." },
  { id: "writing", title: "Writing Tools", icon: "type", desc: "Perfect your content with text analysis." },
  { id: "productivity", title: "Productivity", icon: "clock", desc: "Stay organized and track your goals." },
  { id: "analysis", title: "Career & Analysis", icon: "fileUser", desc: "Build your professional future." },
];

export default function ToolsPage() {
  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-50/40">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center max-w-4xl mx-auto relative">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10" />

          <div className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-xs mb-8 bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
            <Icons.sparkles className="w-4 h-4" />
            <span>Power Up Your Workflow</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9] text-slate-950">
            Free Browser <span className="text-vibrant">Utilities</span> &amp; <br />
            Developer Tools.
          </h1>

          <p className="text-xl md:text-2xl text-text-secondary font-medium leading-relaxed max-w-2xl mx-auto">
            Explore 25+ client-side tools built for speed, privacy, and productivity. Zero registration required.
          </p>
        </header>

        {/* Interactive Filter & Search */}
        <React.Suspense
          fallback={
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200/80 shadow-xl text-center py-16 text-slate-400 font-bold">
              Loading utilities explorer...
            </div>
          }
        >
          <ToolsExplorer
            categories={categoryInfo}
            toolsByCategory={TOOLS_BY_CATEGORY}
            allTools={TOOLS_REGISTRY}
          />
        </React.Suspense>

        {/* Request Tool CTA */}
        <section className="mt-40 p-12 md:p-24 rounded-[3.5rem] text-center bg-white border border-slate-200/80 shadow-xl overflow-hidden relative">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="w-16 h-16 bg-primary/10 text-primary flex items-center justify-center rounded-2xl mx-auto shadow-md">
              <Icons.zap className="w-8 h-8" />
            </div>

            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-slate-950 leading-[0.92]">
              Need a <span className="text-vibrant">Custom</span> Tool?
            </h2>

            <p className="text-lg md:text-xl text-text-secondary font-medium leading-relaxed">
              We update our platform weekly. Suggest a tool or calculator, and we will build it for free!
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-10 py-4 text-base font-black text-white bg-slate-900 hover:bg-slate-800 rounded-2xl transition-all shadow-lg"
            >
              Request a Tool
              <Icons.arrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
