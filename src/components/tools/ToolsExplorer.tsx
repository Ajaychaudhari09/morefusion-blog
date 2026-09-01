"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Icons } from "@/lib/icons";
import ToolCard from "./ToolCard";
import { type Tool } from "@/lib/tools";

interface CategoryInfo {
  id: string;
  title: string;
  icon: string;
  desc: string;
}

interface ToolsExplorerProps {
  categories: CategoryInfo[];
  toolsByCategory: Record<string, Tool[]>;
  allTools: Tool[];
}

export default function ToolsExplorer({
  categories,
  toolsByCategory,
  allTools,
}: ToolsExplorerProps) {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<string>("all");

  // Read initial search query from URL if present
  useEffect(() => {
    const urlQuery = searchParams.get("search");
    if (urlQuery) {
      setSearchQuery(urlQuery);
    }
  }, [searchParams]);

  // Enhanced Filter with multi-keyword, synonyms, tags, and category matching
  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return allTools.filter((t) => {
      const matchesCategory =
        activeTab === "all" || t.category.toLowerCase() === activeTab.toLowerCase();

      if (!matchesCategory) return false;
      if (!q) return true;

      const matchTitle = t.title.toLowerCase().includes(q);
      const matchCategory = t.category.toLowerCase().includes(q);
      const matchDesc = t.shortDescription.toLowerCase().includes(q);
      const matchTags = t.tags.some((tag) => tag.toLowerCase().includes(q));

      // Domain-specific synonym search
      const matchSynonyms =
        (q.includes("pdf") && (t.slug.includes("pdf") || t.tags.includes("pdf"))) ||
        (q.includes("calc") && (t.category === "calculator" || t.slug.includes("calculator"))) ||
        (q.includes("convert") && (t.category === "converter" || t.slug.includes("converter"))) ||
        (q.includes("hash") && t.slug.includes("hasher")) ||
        (q.includes("tax") && t.slug.includes("gst")) ||
        (q.includes("image") && (t.slug.includes("jpg") || t.slug.includes("pdf")));

      return matchTitle || matchCategory || matchDesc || matchTags || matchSynonyms;
    });
  }, [searchQuery, activeTab, allTools]);

  return (
    <div className="space-y-12 md:space-y-16">
      {/* Search & Category Filter Control */}
      <div className="bg-white p-5 sm:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-200/80 shadow-xl space-y-6">
        <div className="relative max-w-2xl mx-auto">
          <Icons.search className="w-5 h-5 text-slate-400 absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search all 25+ tools (e.g., PDF, BMI, Password, GST, Base64, UUID)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-14 pr-12 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:outline-hidden focus:border-primary focus:ring-4 focus:ring-primary/10 text-slate-900 placeholder:text-slate-400 font-bold text-sm sm:text-base transition-all"
            aria-label="Search tools"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-slate-700 cursor-pointer"
              aria-label="Clear search query"
            >
              <Icons.close className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center flex-nowrap md:flex-wrap">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              activeTab === "all"
                ? "bg-slate-900 text-white shadow-md"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            All Utilities ({allTools.length})
          </button>
          {categories.map((cat) => {
            const count = (toolsByCategory[cat.id] || []).length;
            if (count === 0) return null;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`px-4 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === cat.id
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat.title} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Search Results View */}
      {searchQuery || activeTab !== "all" ? (
        <section className="space-y-8">
          <div className="flex items-center justify-between flex-wrap gap-4 px-2">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Filtered Tools ({filteredTools.length})
            </h2>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveTab("all");
              }}
              className="text-xs font-bold text-primary hover:underline cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>

          {filteredTools.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 px-6 bg-white border border-slate-200 rounded-[2.5rem] space-y-4 max-w-xl mx-auto shadow-xs">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                <Icons.search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-slate-900">No matching tools found</h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Try searching for popular terms like &quot;PDF&quot;, &quot;calculator&quot;, &quot;converter&quot;, or &quot;format&quot;.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                {["PDF", "BMI", "GST", "Password", "QR Code", "UUID"].map((suggested) => (
                  <button
                    key={suggested}
                    onClick={() => setSearchQuery(suggested.toLowerCase())}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-primary hover:text-white text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                  >
                    {suggested}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ) : (
        /* Default Categorized View */
        <div className="space-y-24 md:space-y-32">
          {categories
            .filter((cat) => (toolsByCategory[cat.id] || []).length > 0)
            .map((category, catIdx) => {
              const categoryTools = toolsByCategory[category.id] || [];
              const Icon = Icons[category.icon as keyof typeof Icons] || Icons.sparkles;

              return (
                <section key={category.id} id={category.id} className="relative scroll-mt-32">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
                    <div className="flex items-center gap-4 sm:gap-6">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-primary/10 text-primary flex items-center justify-center rounded-2xl border border-primary/20 shadow-xs shrink-0">
                        <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary mb-0.5 block">
                          Category {catIdx + 1}
                        </span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                          {category.title}
                        </h2>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <p className="text-text-tertiary font-bold text-xs sm:text-sm hidden lg:block max-w-sm text-right">
                        {category.desc}
                      </p>
                      <span className="text-slate-900 font-black text-xs uppercase tracking-widest bg-slate-100 px-3.5 py-1.5 rounded-xl">
                        {categoryTools.length} Tools
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {categoryTools.map((tool) => (
                      <ToolCard key={tool.slug} tool={tool} />
                    ))}
                  </div>
                </section>
              );
            })}
        </div>
      )}
    </div>
  );
}
