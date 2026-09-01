import React from "react";
import { Tool } from "@/lib/tools";
import { Icons } from "@/lib/icons";

export default function SEOContent({ tool }: { tool: Tool }) {
  const howToUseSteps =
    tool.instructions?.split("\n").map((s) => s.trim()).filter(Boolean) ?? [];
  const intro = tool.explanation ?? tool.description;

  return (
    <div className="space-y-20 mt-24">
      {/* Introduction */}
      <section className="prose prose-slate max-w-none">
        <h2 className="text-3xl font-black text-slate-900 mb-6">What is {tool.title}?</h2>
        <p className="text-lg text-text-secondary leading-relaxed font-medium">
          {intro}
        </p>
      </section>

      {/* How to Use */}
      {howToUseSteps.length > 0 && (
        <section>
        <h2 className="text-3xl font-black text-slate-900 mb-8">How to Use This Tool</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {howToUseSteps.map((step, i) => (
            <div key={i} className="flex gap-4 p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <div className="w-10 h-10 bg-primary text-white flex items-center justify-center rounded-xl font-black shrink-0">
                {i + 1}
              </div>
              <p className="text-slate-700 font-medium leading-relaxed">{step}</p>
            </div>
          ))}
        </div>
      </section>
      )}

      <section className="p-12 bg-slate-900 text-white rounded-[3rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <h2 className="text-3xl font-black mb-4 flex items-center gap-3">
            <Icons.sparkles className="w-8 h-8 text-primary" />
            Tip
          </h2>
          <p className="text-white/70 font-medium leading-relaxed">
            Bookmark this tool page and share it with your team for faster, repeatable workflows.
          </p>
        </div>
      </section>
    </div>
  );
}
