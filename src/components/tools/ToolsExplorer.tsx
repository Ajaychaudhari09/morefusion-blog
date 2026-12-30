"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Icons } from "@/lib/icons";
import ToolCard from "./ToolCard";
import { type Tool } from "@/lib/tools";
import "./tools-workspace.css";

function SearchParamSync({ onChange }: {onChange: (value: string) => void}) {
 const params = useSearchParams();
 useEffect(() => {onChange(params.get("search") ?? "");}, [params,onChange]);
 return null;
}

interface CategoryInfo {
  id: string;
  title: string;
  icon: string;
  desc: string;
}

interface ToolsExplorerProps {
  categories: CategoryInfo[];
  toolsByCategory: Partial<Record<string, Tool[]>>;
  allTools: Tool[];
}

export default function ToolsExplorer({
  categories,
  toolsByCategory,
  allTools,
}: ToolsExplorerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(
        localStorage.getItem("morefusion_recent_tools") ?? "[]"
      );
      if (Array.isArray(stored))
        setRecent(stored.filter((item) => typeof item === "string").slice(0, 3));
    } catch {
      /* Browser storage is optional. */
    }
  }, []);

  const featured = allTools.filter((tool) => tool.isTrending).slice(0, 3);
  const recentTools = recent.flatMap((slug) =>
    allTools.filter((tool) => tool.slug === slug)
  );
  const [activeTab, setActiveTab] = useState<string>("all");


  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return allTools.filter((t) => {
      const matchesCategory =
        activeTab === "all" ||
        t.category.toLowerCase() === activeTab.toLowerCase();

      if (!matchesCategory) return false;
      if (!q) return true;

      const matchTitle = t.title.toLowerCase().includes(q);
      const matchCategory = t.category.toLowerCase().includes(q);
      const matchDesc = t.shortDescription.toLowerCase().includes(q);
      const matchTags = t.tags.some((tag) => tag.toLowerCase().includes(q));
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
    <div className="tools-explorer mf-tool-directory">
      <React.Suspense fallback={null}><SearchParamSync onChange={setSearchQuery}/></React.Suspense>
      <div className="mf-search-row">
        <div className="mf-search-label"><strong>What do you need to do?</strong><small>Find a calculator, formatter, generator or converter.</small></div>
        <div className="tools-search-wrap">
          <Icons.search className="tools-search-icon" size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Try JSON, password or percentage…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="tools-search-input"
            aria-label="Search tools"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="tools-search-clear"
              aria-label="Clear search query"
            >
              <Icons.close size={16} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      <div className="tools-controls-glass">
        <label className="mf-tool-filter-select">
          <span className="mf-icon-label"><Icons.filter size={16} aria-hidden="true"/> Category</span>
          <select value={activeTab} onChange={(event) => setActiveTab(event.target.value)}>
            <option value="all">All tools ({allTools.length})</option>
            {categories.filter((cat) => (toolsByCategory[cat.id]?.length ?? 0) > 0).map((cat) =>
              <option key={cat.id} value={cat.id}>{cat.title} ({toolsByCategory[cat.id]?.length})</option>
            )}
          </select>
        </label>
        <p className="mf-tool-rail-title"><Icons.filter size={15} aria-hidden="true"/> Browse by category</p>
        <div className="tools-filter-pills mf-tool-filter-desktop" role="group" aria-label="Tool categories">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            aria-pressed={activeTab === "all"}
            className={`tools-pill ${activeTab === "all" ? "tools-pill-active" : ""}`}
          >
            <Icons.grid size={15} aria-hidden="true"/> All ({allTools.length})
          </button>
          {categories.map((cat) => {
            const count = (toolsByCategory[cat.id] || []).length;
            if (count === 0) return null;
            const Icon = Icons[cat.icon as keyof typeof Icons] || Icons.tool;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                aria-pressed={activeTab === cat.id}
                className={`tools-pill ${activeTab === cat.id ? "tools-pill-active" : ""}`}
              >
                <Icon size={15} aria-hidden="true"/> {cat.title} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {searchQuery || activeTab !== "all" ? (
        <section className="tools-group">
          <div className="tools-group-head">
            <h2 aria-live="polite">Matching tools ({filteredTools.length})</h2>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveTab("all");
              }}
              className="edition-button"
            >
              <Icons.refresh size={15} aria-hidden="true"/> Reset filters
            </button>
          </div>

          {filteredTools.length > 0 ? (
            <div className="tools-quick-grid">
              {filteredTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} />
              ))}
            </div>
          ) : (
            <div className="tools-empty-glass">
              <span className="tool-icon-box" aria-hidden="true">
                <Icons.search size={20} />
              </span>
              <h3>No matching tools found</h3>
              <p>
                Try searching for &ldquo;PDF&rdquo;, &ldquo;calculator&rdquo;,
                &ldquo;JSON&rdquo;, or &ldquo;password&rdquo;.
              </p>
              <div className="tools-filter-pills" style={{ justifyContent: "center" }}>
                {["PDF", "BMI", "GST", "Password", "QR Code", "UUID"].map((suggested) => (
                  <button
                    key={suggested}
                    type="button"
                    onClick={() => setSearchQuery(suggested.toLowerCase())}
                    className="tools-pill"
                  >
                    {suggested}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      ) : (
        <div className="tools-groups-stack">
          {[
            { title: "Popular tools", tools: featured },
          ].map(
            (group) =>
              group.tools.length > 0 && (
                <section key={group.title} className="tools-group mf-featured-utilities">
                  <div className="tools-group-head">
                    <div><h2>{group.title}</h2><p>Quick access to frequently featured utilities.</p></div>
                  </div>
                  <div className="tools-quick-grid">
                    {group.tools.map((tool) => (
                      <ToolCard key={tool.slug} tool={tool} />
                    ))}
                  </div>
                </section>
              )
          )}

          {categories
            .filter((cat) => (toolsByCategory[cat.id] || []).length > 0)
            .map((category) => {
              const categoryTools = toolsByCategory[category.id] || [];
              const Icon =
                Icons[category.icon as keyof typeof Icons] || Icons.sparkles;

              return (
                <section
                  key={category.id}
                  id={category.id}
                  className="tools-group scroll-mt-28"
                >
                  <div className="tools-group-head">
                    <div className="tools-group-title">
                      <span className="tool-icon-box" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h2>{category.title}</h2>
                        <p>{category.desc}</p>
                      </div>
                    </div>
                    <span className="edition-meta">
                      {categoryTools.length}{" "}
                      {categoryTools.length === 1 ? "tool" : "tools"}
                    </span>
                  </div>

                  <div className="tools-quick-grid">
                    {categoryTools.map((tool) => (
                      <ToolCard key={tool.slug} tool={tool} />
                    ))}
                  </div>
                </section>
              );
            })}
          {recentTools.length > 0 && <section className="tools-group"><div className="tools-group-head"><h2>Recently used</h2></div><div className="tools-quick-grid">{recentTools.map(tool=><ToolCard key={tool.slug} tool={tool}/>)}</div></section>}
        </div>
      )}
    </div>
  );
}
