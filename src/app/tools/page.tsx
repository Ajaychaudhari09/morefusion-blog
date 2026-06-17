import React from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import ToolCard from "@/components/tools/ToolCard";
import { TOOLS_BY_CATEGORY } from "@/lib/tools";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tools & Utilities | MoreFusion",
  description: "Explore our collection of free, high-performance tools for developers, calculators, and career growth.",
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
    <main className="pt-40 pb-24 px-6 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto">
        <header className="mb-32 text-center max-w-4xl mx-auto relative">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10" />
          
          <div className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-xs mb-8 bg-primary/5 px-4 py-2 rounded-full">
            <Icons.sparkles className="w-4 h-4" />
            <span>Power Up Your Workflow</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9] text-slate-950">
            Smart <span className="text-gradient">Tools</span> for <br />
            Modern Creators.
          </h1>
          
          <p className="text-xl md:text-2xl text-text-secondary font-medium leading-relaxed max-w-2xl mx-auto">
            A comprehensive suite of high-performance, browser-native tools 
            designed to simplify your daily tasks.
          </p>
        </header>

        <div className="space-y-40">
          {categoryInfo.map((category, catIdx) => {
            const categoryTools = TOOLS_BY_CATEGORY[category.id as keyof typeof TOOLS_BY_CATEGORY] || [];
            if (categoryTools.length === 0) return null;
            
            const Icon = Icons[category.icon as keyof typeof Icons] || Icons.sparkles;

            return (
              <section key={category.id} className="relative">
                {/* Section Indicator */}
                <div className="absolute -left-12 top-0 bottom-0 w-px bg-linear-to-b from-slate-200 to-transparent hidden xl:block" />
                
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 glassmorphism flex items-center justify-center text-primary rounded-[2rem] shadow-2xl border-primary/10">
                      <Icon className="w-10 h-10" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary mb-1 block">
                        Category {catIdx + 1}
                      </span>
                      <h2 className="text-4xl font-black text-slate-900 tracking-tighter leading-none">
                        {category.title}
                      </h2>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                     <p className="text-text-tertiary font-bold text-lg hidden lg:block max-w-sm text-right">
                        {category.desc}
                     </p>
                     <div className="h-12 w-px bg-slate-200 mx-4 hidden lg:block" />
                     <span className="text-slate-900 font-black text-sm uppercase tracking-widest bg-slate-100 px-6 py-3 rounded-2xl">
                       {categoryTools.length} Utilities
                     </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {categoryTools.map((tool) => (
                    <ToolCard key={tool.slug} tool={tool} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Call to action */}
        <section className="mt-60 p-12 md:p-32 glassmorphism rounded-[5rem] text-center bg-white border-primary/5 overflow-hidden relative">
          <div className="absolute inset-0 liquid-morphism opacity-[0.03] animate-morph -z-10 scale-150" />
          
          <div className="max-w-3xl mx-auto space-y-10">
            <div className="w-20 h-20 liquid-morphism flex items-center justify-center text-white rounded-3xl mx-auto shadow-2xl shadow-primary/20 mb-12">
               <Icons.zap className="w-10 h-10" />
            </div>
            
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-slate-950 leading-[0.9]">
              Need a <span className="text-gradient">Specific</span> Tool?
            </h2>
            
            <p className="text-xl md:text-2xl text-text-secondary font-medium leading-relaxed">
              We are constantly expanding our collection. If you have a request 
              for a new tool, feel free to reach out to us!
            </p>
            
            <Link href="/contact" className="btn-primary inline-flex h-20 px-16 text-xl rounded-3xl">
              Request a Tool
              <Icons.arrowRight className="w-6 h-6" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
