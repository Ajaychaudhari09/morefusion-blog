"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icons } from "@/lib/icons";
import { TOOLS_REGISTRY, type Tool } from "@/lib/tools";

const POPULAR_TOOLS = [
  { name: "BMI Calculator", slug: "bmi-calculator", icon: "activity" },
  { name: "GST Calculator", slug: "gst-calculator", icon: "receipt" },
  { name: "Merge PDF", slug: "merge-pdf", isPdf: true, icon: "fileText" },
  { name: "QR Generator", slug: "qr-code-generator", icon: "qrCode" },
  { name: "Base64 Tool", slug: "base64-tool", icon: "refresh" },
  { name: "Password Generator", slug: "password-generator", icon: "shield" },
  { name: "Word Counter", slug: "word-counter", icon: "type" },
];

export default function Hero() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [recentTools, setRecentTools] = useState<Tool[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Load recently viewed tools safely from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("morefusion_recent_tools");
      if (stored) {
        const slugs: string[] = JSON.parse(stored);
        if (Array.isArray(slugs)) {
          const matched = slugs
            .map((s) => TOOLS_REGISTRY.find((t) => t.slug === s))
            .filter((t): t is Tool => Boolean(t))
            .slice(0, 4);
          setRecentTools(matched);
        }
      }
    } catch {
      // Gracefully handle storage failures
    }
  }, []);

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Search filter across titles, tags, categories, descriptions, and synonyms
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    return TOOLS_REGISTRY.filter((t) => {
      const matchTitle = t.title.toLowerCase().includes(q);
      const matchCategory = t.category.toLowerCase().includes(q);
      const matchDesc = t.shortDescription.toLowerCase().includes(q);
      const matchTags = t.tags.some((tag) => tag.toLowerCase().includes(q));

      // Synonyms
      const matchSynonyms =
        (q.includes("pdf") && (t.slug.includes("pdf") || t.tags.includes("pdf"))) ||
        (q.includes("calc") && (t.category === "calculator" || t.slug.includes("calculator"))) ||
        (q.includes("convert") && (t.category === "converter" || t.slug.includes("converter"))) ||
        (q.includes("hash") && t.slug.includes("hasher")) ||
        (q.includes("image") && (t.slug.includes("jpg") || t.slug.includes("pdf")));

      return matchTitle || matchCategory || matchDesc || matchTags || matchSynonyms;
    }).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      const topResult = searchResults[0];
      router.push(topResult.slug === "merge-pdf" ? "/pdf-tools/merge-pdf" : `/tools/${topResult.slug}`);
      setIsFocused(false);
    } else if (searchQuery.trim()) {
      router.push(`/tools?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsFocused(false);
    }
  };

  return (
    <section className="relative border-b border-blue-100 bg-[#f5f8ff] px-4 pt-36 pb-16 text-slate-950 sm:px-6 md:pt-40 md:pb-24">
      <div className="relative mx-auto max-w-5xl space-y-8 text-center">
        <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl">
          Browser tools and <span className="text-blue-800">technical guides</span>
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-700 sm:text-xl">
          Format code, run calculations, and work with PDFs. Read practical guides in Digital Chronicles.
        </p>
        {/* Instant Search Bar Box */}
        <div ref={containerRef} className="max-w-2xl mx-auto relative pt-4 text-left">
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="relative flex items-center">
              <Icons.search className="w-5 h-5 text-slate-400 absolute left-5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsFocused(true)}
                onKeyDown={(event) => { if (event.key === "Escape") setIsFocused(false); }}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsFocused(true);
                }}
                placeholder="Search tools"
                className="w-full h-16 pl-14 pr-24 rounded-xl bg-white border border-slate-300 focus:border-blue-800 focus:ring-2 focus:ring-blue-800 text-slate-900 font-bold text-sm sm:text-base outline-hidden transition-all placeholder:text-slate-400 placeholder:font-medium"
                aria-label="Search utilities"
              />
              <button
                type="submit"
                className="absolute right-3 h-11 px-5 rounded-lg bg-blue-800 hover:bg-blue-900 text-white font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Find</span>
                <Icons.arrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          {/* Autocomplete Dropdown */}
          {isFocused && (searchQuery.trim() || recentTools.length > 0) && (
            <div className="absolute top-full left-0 right-0 mt-3 p-4 bg-white border-2 border-slate-100 rounded-3xl shadow-2xl z-50 animate-fade-in space-y-3">
              {searchQuery.trim() ? (
                searchResults.length > 0 ? (
                  <div className="space-y-1">
                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3 py-1">
                      Matching Tools ({searchResults.length})
                    </div>
                    {searchResults.map((tool) => {
                      const Icon = Icons[tool.icon as keyof typeof Icons] || Icons.sparkles;
                      const href =
                        tool.slug === "merge-pdf"
                          ? "/pdf-tools/merge-pdf"
                          : `/tools/${tool.slug}`;
                      return (
                        <Link
                          key={tool.slug}
                          href={href}
                          onClick={() => setIsFocused(false)}
                          className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors group"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-black text-sm text-slate-900 group-hover:text-primary transition-colors truncate">
                                {tool.title}
                              </h4>
                              <p className="text-xs text-slate-500 truncate font-medium">
                                {tool.shortDescription}
                              </p>
                            </div>
                          </div>
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 shrink-0 ml-2">
                            {tool.category}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-6 text-center text-slate-500 space-y-1">
                    <p className="text-sm font-bold text-slate-700">No matching tools found</p>
                    <p className="text-xs">
                      Try searching &quot;PDF&quot;, &quot;calculator&quot;, &quot;converter&quot;, or &quot;formatter&quot;.
                    </p>
                  </div>
                )
              ) : recentTools.length > 0 ? (
                <div className="space-y-1">
                  <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-3 py-1 flex items-center gap-1.5">
                    <Icons.clock className="w-3 h-3 text-primary" />
                    Recently Used Tools
                  </div>
                  {recentTools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      onClick={() => setIsFocused(false)}
                      className="flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-50 transition-colors text-xs font-bold text-slate-800"
                    >
                      <span>{tool.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono">Launch →</span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="space-y-3 pt-2">
          <span className="text-xs font-black uppercase tracking-widest text-slate-400 block">
            Popular tools
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto">
            {POPULAR_TOOLS.map((item) => (
              <Link
                key={item.slug}
                href={item.isPdf ? `/pdf-tools/${item.slug}` : `/tools/${item.slug}`}
                className="px-4 py-2 rounded-xl bg-white hover:bg-slate-900 hover:text-white border border-slate-200/80 text-xs font-bold text-slate-700 transition-all shadow-2xs hover:shadow-sm"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <Link className="inline-block rounded px-3 py-2 font-semibold text-blue-800 underline underline-offset-4" href="/blog">
          Read Digital Chronicles
        </Link>
      </div>
    </section>
  );
}
