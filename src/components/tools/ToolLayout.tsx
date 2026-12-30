"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import DimensionalIcon from "@/components/ui/DimensionalIcon";
import { Icons } from "@/lib/icons";
import { type Tool, TOOLS_REGISTRY } from "@/lib/tools";
import { generateSEOContent } from "@/lib/seo-generator";
import ToolCard from "./ToolCard";
import "./tools-workspace.css";

export default function ToolLayout({
  tool,
  children,
  relatedPosts = [],
}: {
  tool: Tool;
  children: ReactNode;
  relatedPosts?: { slug: string; title: string; excerpt: string }[];
}) {
  const [share, setShare] = useState<"copied" | "failed" | "">("");

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("morefusion_recent_tools") ?? "[]"
      );
      const recent = Array.isArray(saved)
        ? saved.filter((value) => typeof value === "string" && value !== tool.slug)
        : [];
      localStorage.setItem(
        "morefusion_recent_tools",
        JSON.stringify([tool.slug, ...recent].slice(0, 10))
      );
    } catch {}
  }, [tool.slug]);

  const content = generateSEOContent(tool);
  const others = TOOLS_REGISTRY.filter((entry) => entry.slug !== tool.slug);
  const related = [
    ...others.filter((entry) => entry.category === tool.category),
    ...others.filter((entry) => entry.category !== tool.category),
  ].slice(0, 3);
  const isServer = tool.processingLocation === "server";

  return (
    <main className="edition utility-page mf-tool-page" data-tool={tool.slug}>
      <nav aria-label="Breadcrumb" className="mf-tool-crumbs">
        <Link href="/tools">Tools</Link>
        <Link href={`/tools#${tool.category}`}>{tool.category}</Link>
        <span className="mf-tool-mode">{isServer ? "Server processing" : "Browser tool"}</span>
      </nav>

      <header className="utility-heading mf-tool-heading">
        <span className="tool-icon-box" aria-hidden="true">
          <DimensionalIcon name={tool.icon}/>
        </span>
        <div>
          <h1 className="edition-heading">{tool.title}</h1>
          <p>{tool.shortDescription}</p>
        </div>
        <button
          type="button"
          className="edition-button mf-share-tool"
          aria-label={share === "copied" ? "Tool link copied" : "Copy tool link"}
          title="Copy tool link"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(location.href);
              setShare("copied");
            } catch {
              setShare("failed");
            }
          }}
        >
          <Icons.copy size={16} aria-hidden="true" />
          <span>{share === "copied" ? "Copied" : "Copy tool link"}</span>
        </button>
      </header>
      {share && (
        <p role="status" className="edition-meta" style={{ marginTop: "0.5rem" }}>
          {share === "copied" ? "Link copied." : "Could not copy. Use the address bar."}
        </p>
      )}

      <section className="utility-workspace mf-tool-workspace" aria-label={tool.title}>
        {children}
      </section>

      <div className="utility-guide">
        <section className="utility-guide-card">
          <h2>How to use it</h2>
          {tool.instructions ? (
            <ol>
              {tool.instructions
                .split("\n")
                .filter(Boolean)
                .map((line, index) => (
                  <li key={index}>{line.replace(/^\d+\.\s*/, "")}</li>
                ))}
            </ol>
          ) : (
            <p>{content.howItWorks}</p>
          )}
        </section>
        <section className="utility-guide-card">
          <h2>Try this example</h2>
          <p>{content.example}</p>
          <h2>Common questions</h2>
          {content.faqs.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </div>

      <section className="edition-section">
        <header>
          <h2>Related tools</h2>
          <Link href="/tools">All tools</Link>
        </header>
        <div className="tools-quick-grid">
          {related.map((entry) => (
            <ToolCard key={entry.slug} tool={entry} />
          ))}
        </div>
      </section>

      {relatedPosts.length > 0 && (
        <section className="edition-section">
          <header>
            <h2>Related articles</h2>
            <Link href="/blog">The journal</Link>
          </header>
          <ul className="edition-directory">
            {relatedPosts.slice(0, 2).map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                <p>{post.excerpt}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
