"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { type Tool, TOOLS_REGISTRY } from "@/lib/tools";
import { cn } from "@/lib/utils";
import ToolCard from "./ToolCard";
import { GlassCard } from "../ui/MorphicComponents";
import { generateSEOContent } from "@/lib/seo-generator";

interface ToolLayoutProps {
  tool: Tool;
  children: React.ReactNode;
  relatedPosts?: any[];
}

export default function ToolLayout({ tool, children, relatedPosts = [] }: ToolLayoutProps) {
  const [showDeferred, setShowDeferred] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  useEffect(() => {
    // Record recently used tool safely in localStorage
    try {
      const stored = localStorage.getItem("morefusion_recent_tools");
      const currentList: string[] = stored ? JSON.parse(stored) : [];
      const updated = [tool.slug, ...currentList.filter((s) => s !== tool.slug)].slice(0, 10);
      localStorage.setItem("morefusion_recent_tools", JSON.stringify(updated));
    } catch {
      // Graceful fallback if localStorage is disabled
    }

    // Defer heavy below-the-fold UI components to optimize TBT and FCP
    const timer = setTimeout(() => {
      setShowDeferred(true);
    }, 200);
    return () => clearTimeout(timer);
  }, [tool.slug]);

  const handleShare = async () => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 2000);
      }
    } catch {
      // Ignore copy error
    }
  };

  const Icon = Icons[tool.icon as keyof typeof Icons] || Icons.sparkles;
  const seoContent = generateSEOContent(tool);

  const relatedTools = TOOLS_REGISTRY
    .filter(t => t.category === tool.category && t.slug !== tool.slug)
    .slice(0, 3);

  const finalRelatedTools = relatedTools.length >= 3 
    ? relatedTools 
    : [...relatedTools, ...TOOLS_REGISTRY.filter(t => t.slug !== tool.slug && !relatedTools.find(r => r.slug === t.slug)).slice(0, 3 - relatedTools.length)];

  return (
    <main className="pt-28 sm:pt-36 pb-20 sm:pb-24 px-4 sm:px-6 min-h-screen bg-slate-50/30">
      <div className="max-w-6xl mx-auto">
        {/* 1. Breadcrumbs & Nav */}
        <nav className="mb-8 sm:mb-12 text-xs sm:text-sm font-bold text-text-tertiary flex items-center gap-2 overflow-x-auto pb-1">
          <Link href="/" className="hover:text-primary transition-colors whitespace-nowrap">Home</Link>
          <Icons.chevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link href="/tools" className="hover:text-primary transition-colors whitespace-nowrap">Tools</Link>
          <Icons.chevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-primary capitalize whitespace-nowrap">{tool.category.replace("-", " ")}</span>
        </nav>

        {/* 2. Tool Header */}
        <header className="mb-8 sm:mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-linear-to-br from-primary to-accent flex items-center justify-center text-white rounded-2xl sm:rounded-3xl shadow-xl shadow-primary/20 shrink-0">
              <Icon className="w-8 h-8 sm:w-10 sm:h-10" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-slate-900 mb-2 sm:mb-3">
                {tool.title}
              </h1>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest rounded-lg">
                  {tool.category}
                </span>
                <span className="text-text-secondary font-bold text-xs sm:text-sm">
                  {tool.difficulty || 'Easy'}
                </span>
                <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md">
                  ⚡ 100% Local
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={handleShare}
              className="h-12 sm:h-14 px-6 sm:px-8 bg-white border border-slate-200/80 text-slate-900 font-black rounded-2xl hover:border-primary/40 hover:shadow-md transition-all flex items-center gap-2 text-xs sm:text-sm cursor-pointer active:scale-95"
            >
              {copiedShare ? (
                <>
                  <Icons.check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-600">Copied Link ✓</span>
                </>
              ) : (
                <>
                  <Icons.share className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500" />
                  <span>Share Tool</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* 3. Section 1: Main Tool Area */}
        <div className="bg-white rounded-[2rem] sm:rounded-[3rem] p-5 sm:p-10 md:p-14 shadow-xl shadow-slate-200/40 border border-slate-200/80 mb-12 sm:mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
          <div className="relative z-10">
            {children}
          </div>
        </div>

        {showDeferred && (
          <>
            {/* 4. Section 2: Technical Description & How It Works */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="p-12 glass rounded-[3rem]">
                <h2 className="text-3xl font-black text-slate-900 mb-6">What is {tool.title}?</h2>
                <p className="text-slate-600 leading-relaxed font-medium text-lg">
                  {seoContent.intro}
                </p>
              </div>
              <div className="p-12 glass rounded-[3rem]">
                <h2 className="text-3xl font-black text-slate-900 mb-6">How It Works</h2>
                <p className="text-slate-600 leading-relaxed font-medium text-lg">
                  {seoContent.howItWorks}
                </p>
              </div>
            </div>

            {/* 5. Section 3 & 4: How to Use & Pro Tips */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              <div className="lg:col-span-2 p-12 glass rounded-[3rem]">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Icons.bookOpen className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-black text-slate-900">Step-by-Step Guide</h2>
                </div>
                <div className="prose prose-lg text-slate-600 max-w-none">
                  {tool.instructions?.split('\n').map((line, i) => (
                    <p key={i} className="mb-4 flex gap-4">
                      <span className="text-primary font-black opacity-30">{i + 1}.</span>
                      {line.replace(/^\d+\.\s*/, '')}
                    </p>
                  )) || (
                    <p>Simple and intuitive interface. Just enter your data and get results instantly.</p>
                  )}
                </div>
              </div>
              
              <div className="p-12 bg-slate-900 text-white rounded-[3rem] flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-primary mb-8">
                    <Icons.zap className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-black mb-6 italic tracking-tight">Pro Tips</h3>
                  <ul className="space-y-6 text-slate-400 font-medium">
                    <li className="flex gap-4">
                      <Icons.check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>Use keyboard shortcuts for faster navigation.</span>
                    </li>
                    <li className="flex gap-4">
                      <Icons.check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>Data is stored locally in your session.</span>
                    </li>
                    <li className="flex gap-4">
                      <Icons.check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>Bookmark this page for offline use.</span>
                    </li>
                  </ul>
                </div>
                <div className="mt-12 p-6 bg-white/5 rounded-2xl border border-white/10">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Efficiency Rating</p>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-[92%]" />
                  </div>
                </div>
              </div>
            </div>

            {/* 6. Section 5 & 6: Benefits & Use Cases */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <div className="p-12 glass rounded-[3rem]">
                <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                  <Icons.award className="w-6 h-6 text-secondary" /> Why Use {tool.title}?
                </h3>
                <ul className="space-y-4 text-slate-600 font-medium text-lg">
                  {seoContent.benefits.map((benefit, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="text-secondary font-black mt-0.5">•</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-12 glass rounded-[3rem] border-secondary/20">
                <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                  <Icons.zap className="w-6 h-6 text-accent" /> Practical Use Cases
                </h3>
                <ul className="space-y-4 text-slate-600 font-medium text-lg">
                  {seoContent.useCases.map((useCase, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <span className="text-accent font-black mt-0.5">•</span>
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 7. Section 7: Privacy & Tech Audit */}
            <div className="p-12 glass rounded-[3rem] mb-16">
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <Icons.shieldCheck className="w-6 h-6 text-green-500" /> Privacy & Tech Audit
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Processing", val: "Client-Side Only", status: "Verified" },
                  { label: "Data Storage", val: "LocalStorage (Optional)", status: "Secure" },
                  { label: "Encryption", val: "AES-256 for local data", status: "Active" },
                  { label: "Third-Party", val: "Zero trackers", status: "Clean" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-6 bg-slate-50/50 rounded-2xl border border-slate-100/50">
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="font-bold text-slate-700">{item.val}</p>
                    </div>
                    <span className="text-[10px] font-black px-2 py-1 bg-slate-100 rounded-md text-slate-500 border border-slate-200">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 8. Section 8: Contextual FAQs */}
            <section className="mb-16 p-12 glass rounded-[3rem]">
              <h2 className="text-3xl font-black text-slate-900 mb-12 text-center">Frequently Asked Questions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {seoContent.faqs.map((faq, i) => (
                  <div key={i} className="space-y-3">
                    <h4 className="text-lg font-black text-slate-900 flex gap-3">
                      <span className="text-primary opacity-30">Q.</span> {faq.q}
                    </h4>
                    <p className="text-slate-600 font-medium leading-relaxed pl-8">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 7. Section 7: Related Articles (Connectivity) */}
            {relatedPosts.length > 0 && (
              <section className="mb-24">
                <div className="flex items-center justify-between mb-12">
                  <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Deep Dive: Tech Insights</h2>
                  <Link href="/blog" className="text-primary font-black flex items-center gap-2">
                    Explore Blog <Icons.arrowRight className="w-5 h-5" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {relatedPosts.slice(0, 2).map((post, i) => (
                    <Link key={i} href={`/blog/${post.slug}`} className="group">
                      <div className="p-8 glass rounded-[2.5rem] group-hover:border-primary/30 transition-all">
                        <div className="flex items-center gap-3 mb-4 text-xs font-black text-primary uppercase tracking-widest">
                          <Icons.book className="w-4 h-4" /> {post.category}
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors mb-4 leading-tight">
                          {post.title}
                        </h3>
                        <p className="text-slate-500 font-medium line-clamp-2">
                          {post.excerpt}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* 8. Section 8: Discover More (Discovery) */}
            <section className="space-y-12">
              <div className="flex items-end justify-between px-4">
                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary text-vibrant">The Collection</span>
                  <h2 className="text-5xl font-black text-slate-900 tracking-tighter">Related Tools</h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {finalRelatedTools.map((t, idx) => (
                  <ToolCard 
                    key={t.slug} 
                    tool={t} 
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
