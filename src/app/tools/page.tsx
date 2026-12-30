import React from "react";
import Link from "next/link";
import { getToolDirectory } from "@/lib/platform/tool-metadata";
import ToolsExplorer from "@/components/tools/ToolsExplorer";
import { Icons } from "@/lib/icons";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tools & Browser Utilities",
  description:
    "Explore browser tools for code, calculations, documents and everyday work.",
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

export default async function ToolsPage() {
  const tools = await getToolDirectory();
  const byCategory = { ...Object.groupBy(tools, (tool) => tool.category) };

  return (
    <main className="edition mf-tool-hub">
      <header className="fusion-hub-header fusion-tools-header mf-tool-hub-heading">
        <div>
          <p className="edition-kicker">MoreFusion Tools · {tools.length} Utilities</p>
          <h1>Free online tools</h1>
        </div>
        <div className="tools-header-aside">
          <p>
            Find the right tool. No installation needed.
          </p>
          <Link href="/pdf-tools" className="edition-button mf-tools-to-pdf">
            <Icons.files size={18} aria-hidden="true"/> PDF Tools <Icons.arrowRight size={16} aria-hidden="true"/>
          </Link>
        </div>
      </header>

      <ToolsExplorer
          categories={categoryInfo}
          toolsByCategory={byCategory}
          allTools={tools}
        />

      <section className="edition-section">
        <header>
          <h2>Suggest a tool</h2>
          <Link href="/contact">Contact MoreFusion</Link>
        </header>
        <p style={{ color: "var(--muted)" }}>
          Tell us what utility you need and how you would use it.
        </p>
      </section>
    </main>
  );
}
