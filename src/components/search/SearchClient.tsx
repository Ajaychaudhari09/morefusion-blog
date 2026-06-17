"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: number;
  image?: string;
}

interface Tool {
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  icon: string;
  tags: string[];
}

interface Category {
  name: string;
  slug: string;
  type: "blog" | "tool";
  href: string;
}

const BLOG_CATEGORIES: Category[] = [
  { name: "AI Tools", slug: "ai", type: "blog", href: "/blog/ai" },
  { name: "Web Dev", slug: "coding", type: "blog", href: "/blog/coding" },
  { name: "Pop Culture", slug: "film", type: "blog", href: "/blog/film" },
  { name: "Pop Culture", slug: "drama", type: "blog", href: "/blog/drama" },
  { name: "Fitness Tech", slug: "health", type: "blog", href: "/blog/health" },
  { name: "Tech News", slug: "news", type: "blog", href: "/blog/news" },
  { name: "Gadgets", slug: "shopping", type: "blog", href: "/blog/shopping" },
  { name: "General", slug: "general", type: "blog", href: "/blog/general" },
];

const TOOL_CATEGORIES: Category[] = [
  { name: "Calculators", slug: "calculator", type: "tool", href: "/tools#calculator" },
  { name: "Generators", slug: "generator", type: "tool", href: "/tools#generator" },
  { name: "Formatters", slug: "formatter", type: "tool", href: "/tools#formatter" },
  { name: "Converters", slug: "converter", type: "tool", href: "/tools#converter" },
  { name: "Developer Tools", slug: "developer", type: "tool", href: "/tools#developer" },
  { name: "SEO Tools", slug: "seo", type: "tool", href: "/tools#seo" },
  { name: "Writing Tools", slug: "writing", type: "tool", href: "/tools#writing" },
  { name: "Productivity", slug: "productivity", type: "tool", href: "/tools#productivity" },
  { name: "Career & Analysis", slug: "analysis", type: "tool", href: "/tools#analysis" },
];

const ALL_CATEGORIES = [...BLOG_CATEGORIES, ...TOOL_CATEGORIES];

function formatDate(date: string) {
  const dateObj = new Date(date);
  if (Number.isNaN(dateObj.getTime())) return date;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(dateObj);
}

interface SearchClientProps {
  initialPosts: Post[];
  initialTools: Tool[];
}

export default function SearchClient({ initialPosts, initialTools }: SearchClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Sync with URL query param on mount
  useEffect(() => {
    const q = searchParams.get("q");
    if (q) {
      setQuery(q);
    }
    inputRef.current?.focus();
  }, [searchParams]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, []);

  // Handle URL updates as query changes
  const handleQueryChange = (val: string) => {
    setQuery(val);
    setSelectedIndex(-1);
    
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      if (val) {
        params.set("q", val);
      } else {
        params.delete("q");
      }
      router.replace(`/search?${params.toString()}`, { scroll: false });
    }, 400);
  };

  // Perform search filtering
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { tools: [], posts: [], categories: [] };

    const filteredTools = initialTools.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
    );

    const filteredPosts = initialPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );

    const filteredCategories = ALL_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.slug.toLowerCase().includes(q)
    );

    return {
      tools: filteredTools,
      posts: filteredPosts,
      categories: filteredCategories,
    };
  }, [query, initialPosts, initialTools]);

  // Flattened results list for keyboard navigation
  const flatResults = useMemo(() => {
    const list: { type: "tool" | "post" | "category"; url: string; label: string }[] = [];
    results.categories.forEach((c) =>
      list.push({ type: "category", url: c.href, label: c.name })
    );
    results.tools.forEach((t) =>
      list.push({ type: "tool", url: `/tools/${t.slug}`, label: t.title })
    );
    results.posts.forEach((p) =>
      list.push({ type: "post", url: `/blog/${p.slug}`, label: p.title })
    );
    return list;
  }, [results]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < flatResults.length - 1 ? prev + 1 : prev));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === "Enter") {
      if (selectedIndex >= 0 && selectedIndex < flatResults.length) {
        e.preventDefault();
        router.push(flatResults[selectedIndex].url);
      }
    } else if (e.key === "Escape") {
      setQuery("");
      setSelectedIndex(-1);
    }
  };

  const hasResults = query.trim() !== "" && (results.tools.length > 0 || results.posts.length > 0 || results.categories.length > 0);

  return (
    <main className="pt-32 pb-24 px-6 min-h-screen bg-slate-50/30">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 text-center max-w-2xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">
            Universal <span className="text-gradient">Search</span>
          </h1>
          <p className="text-lg text-text-secondary font-medium mb-8">
            Instantly search across all tools, technical blogs, and categories.
          </p>

          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              placeholder="Search for tools, posts, or categories..."
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full pl-8 pr-16 py-6 rounded-3xl bg-white border border-slate-200 shadow-premium focus:outline-none focus:ring-2 focus:ring-primary/20 text-xl placeholder:text-text-tertiary transition-all"
              aria-label="Universal Search input"
              aria-expanded={hasResults}
              aria-autocomplete="list"
            />
            <div className="absolute right-4 top-4 flex items-center gap-2">
              {query && (
                <button
                  onClick={() => handleQueryChange("")}
                  className="p-3 text-text-tertiary hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-all"
                  aria-label="Clear search query"
                >
                  <Icons.close className="w-5 h-5" />
                </button>
              )}
              <div className="p-3 liquid-morphism text-white rounded-2xl shadow-lg">
                <Icons.search className="w-5 h-5" />
              </div>
            </div>
          </div>
        </header>

        {/* Categories Quick Filter when search is empty */}
        {!query.trim() && (
          <section className="animate-fade-in max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/5">
              <h3 className="font-bold text-text-secondary uppercase tracking-widest text-xs">Popular Topics</h3>
            </div>
            <div className="flex flex-wrap gap-4">
              {ALL_CATEGORIES.slice(0, 8).map((cat) => (
                <button
                  key={cat.slug + cat.type}
                  onClick={() => handleQueryChange(cat.slug)}
                  className="px-6 py-3 rounded-2xl bg-white border border-slate-200 font-bold text-sm text-text-secondary hover:text-primary hover:border-primary/30 transition-all flex items-center gap-2"
                >
                  {cat.name}
                  <Icons.arrowRight className="w-4 h-4 text-primary" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Search Results Display */}
        {query.trim() && (
          <div className="space-y-12">
            <div className="sr-only" aria-live="polite">
              {flatResults.length} results found.
            </div>

            {hasResults ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Categories Column */}
                {results.categories.length > 0 && (
                  <div className="lg:col-span-3 space-y-6">
                    <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Icons.tag className="w-4 h-4 text-secondary" />
                      Categories ({results.categories.length})
                    </h2>
                    <div className="flex flex-col gap-3">
                      {results.categories.map((cat, idx) => {
                        const globalIndex = idx;
                        const isSelected = globalIndex === selectedIndex;
                        return (
                          <Link
                            key={cat.href}
                            href={cat.href}
                            className={cn(
                              "flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-primary/20 hover:-translate-y-0.5 transition-all duration-300",
                              isSelected && "border-primary bg-primary/5 ring-1 ring-primary"
                            )}
                          >
                            <div>
                              <p className="font-bold text-slate-900">{cat.name}</p>
                              <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block mt-1">
                                {cat.type} Category
                              </span>
                            </div>
                            <Icons.chevronRight className="w-4 h-4 text-slate-400" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Tools Column */}
                {results.tools.length > 0 && (
                  <div className={cn(
                    "space-y-6",
                    results.categories.length > 0 ? "lg:col-span-4" : "lg:col-span-6"
                  )}>
                    <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Icons.tool className="w-4 h-4 text-primary" />
                      Tools ({results.tools.length})
                    </h2>
                    <div className="flex flex-col gap-4">
                      {results.tools.map((t, idx) => {
                        const globalIndex = results.categories.length + idx;
                        const isSelected = globalIndex === selectedIndex;
                        const Icon = Icons[t.icon as keyof typeof Icons] || Icons.sparkles;
                        return (
                          <Link
                            key={t.slug}
                            href={`/tools/${t.slug}`}
                            className={cn(
                              "flex items-center gap-4 p-5 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-primary/20 hover:-translate-y-0.5 transition-all duration-300",
                              isSelected && "border-primary bg-primary/5 ring-1 ring-primary"
                            )}
                          >
                            <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-primary shrink-0">
                              <Icon className="w-6 h-6" />
                            </div>
                            <div className="grow min-w-0">
                              <h3 className="font-black text-slate-900 truncate leading-tight mb-1">{t.title}</h3>
                              <p className="text-xs text-text-secondary line-clamp-1">{t.shortDescription}</p>
                            </div>
                            <Icons.arrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Articles Column */}
                {results.posts.length > 0 && (
                  <div className={cn(
                    "space-y-6",
                    results.tools.length > 0 && results.categories.length > 0
                      ? "lg:col-span-5"
                      : results.tools.length > 0 || results.categories.length > 0
                      ? "lg:col-span-6"
                      : "lg:col-span-12"
                  )}>
                    <h2 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                      <Icons.bookOpen className="w-4 h-4 text-accent" />
                      Articles ({results.posts.length})
                    </h2>
                    <div className="flex flex-col gap-4">
                      {results.posts.map((p, idx) => {
                        const globalIndex = results.categories.length + results.tools.length + idx;
                        const isSelected = globalIndex === selectedIndex;
                        return (
                          <Link
                            key={p.slug}
                            href={`/blog/${p.slug}`}
                            className={cn(
                              "flex flex-col p-6 bg-white border border-slate-100 rounded-2xl shadow-sm hover:border-primary/20 hover:-translate-y-0.5 transition-all duration-300",
                              isSelected && "border-primary bg-primary/5 ring-1 ring-primary"
                            )}
                          >
                            <div className="flex items-center justify-between gap-4 mb-2">
                              <span className="text-[10px] font-black uppercase tracking-wider text-primary bg-primary/5 px-2.5 py-1 rounded-md">
                                {p.category}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400">
                                {formatDate(p.date)}
                              </span>
                            </div>
                            <h3 className="font-black text-slate-900 leading-snug mb-2 group-hover:text-primary">
                              {p.title}
                            </h3>
                            <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed">
                              {p.excerpt}
                            </p>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* No Results State */
              <div className="text-center py-24 bg-white border border-slate-100 rounded-[3rem] shadow-sm max-w-md mx-auto">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-400">
                  <Icons.close className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2">No results found</h3>
                <p className="text-sm text-text-secondary px-6">
                  We couldn't find anything matching "{query}". Try checking your spelling or search for broader keywords.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
