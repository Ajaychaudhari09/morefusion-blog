"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Icons } from '@/lib/icons';
import { TOOLS_REGISTRY } from '@/lib/tools';
import { cn } from '@/lib/utils';

export default function InteractiveTools() {
  const featuredTools = TOOLS_REGISTRY.filter(t => t.isTrending).slice(0, 4);
  const [activeTool, setActiveTool] = useState(0);

  return (
    <section className="py-32 px-6 bg-slate-50/50 overflow-hidden relative">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Left Side: Content */}
          <div className="flex-1 space-y-10 animate-fade-in-left">
            <div className="space-y-4">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
                The Powerbox
              </span>
              <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-[0.9]">
                Tools that <span className="text-gradient">Work</span> for you.
              </h2>
              <p className="text-xl text-text-secondary font-medium max-w-xl">
                Experience the next generation of productivity. High-performance utilities built with precision and speed in mind.
              </p>
            </div>

            <div className="space-y-4">
              {featuredTools.map((tool, idx) => (
                <button
                  key={tool.slug}
                  onClick={() => setActiveTool(idx)}
                  className={cn(
                    "w-full text-left p-6 rounded-3xl transition-all duration-500 flex items-center justify-between group",
                    activeTool === idx 
                      ? "bg-white shadow-premium scale-105 border border-slate-100" 
                      : "hover:bg-white/50"
                  )}
                >
                  <div className="flex items-center gap-6">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500",
                      activeTool === idx ? "liquid-morphism text-white" : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                    )}>
                      {React.createElement(Icons[tool.icon as keyof typeof Icons] || Icons.sparkles, { className: "w-6 h-6" })}
                    </div>
                    <div>
                      <h3 className={cn(
                        "font-black text-lg transition-colors",
                        activeTool === idx ? "text-slate-900" : "text-slate-400"
                      )}>
                        {tool.title}
                      </h3>
                      <p className={cn(
                        "text-sm font-medium transition-colors",
                        activeTool === idx ? "text-text-secondary" : "text-slate-300"
                      )}>
                        {tool.shortDescription}
                      </p>
                    </div>
                  </div>
                  <Icons.arrowRight className={cn(
                    "w-5 h-5 transition-all duration-500",
                    activeTool === idx ? "text-primary translate-x-0 opacity-100" : "text-slate-200 -translate-x-4 opacity-0"
                  )} />
                </button>
              ))}
            </div>

            <Link href="/tools" className="btn-primary w-fit">
              Explore All 25+ Tools <Icons.arrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Right Side: Interactive Preview */}
          <div className="flex-1 relative animate-fade-in-right">
            <div className="relative aspect-square w-full max-w-[500px] mx-auto">
              {/* Morphing Background Shape */}
              <div className="absolute inset-0 liquid-morphism opacity-20 blur-3xl animate-morph" />
              
              {/* Floating Cards Mockup */}
              <div className="relative z-10 w-full h-full glassmorphism rounded-[4rem] p-12 flex flex-col justify-center items-center text-center space-y-8">
                <div className="w-32 h-32 liquid-morphism flex items-center justify-center text-white rounded-[3rem] shadow-2xl shadow-primary/40 animate-float">
                  {React.createElement(Icons[featuredTools[activeTool].icon as keyof typeof Icons] || Icons.sparkles, { className: "w-16 h-16" })}
                </div>
                <div className="space-y-4">
                  <h3 className="text-4xl font-black text-slate-900 tracking-tighter">
                    {featuredTools[activeTool].title}
                  </h3>
                  <p className="text-lg text-text-secondary font-medium">
                    {featuredTools[activeTool].description}
                  </p>
                </div>
                <div className="flex gap-2">
                  {featuredTools[activeTool].tags.map(tag => (
                    <span key={tag} className="px-4 py-2 rounded-full bg-slate-100 text-slate-500 text-xs font-black uppercase tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Simulated UI Elements */}
                <div className="absolute -top-10 -right-10 w-48 p-6 skeuomorphism rounded-3xl animate-float" style={{ animationDelay: '1s' }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-black uppercase text-slate-400">Live Status</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-2/3 animate-gradient-x bg-linear-to-r from-primary to-secondary" />
                  </div>
                </div>

                <div className="absolute -bottom-10 -left-10 w-48 p-6 skeuomorphism rounded-3xl animate-float" style={{ animationDelay: '2s' }}>
                   <Icons.zap className="w-6 h-6 text-secondary mb-2" />
                   <div className="text-[10px] font-black uppercase text-slate-400 mb-1">Performance</div>
                   <div className="text-xl font-black text-slate-900">99.9%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
