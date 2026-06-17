import React from "react";
import { getAllPosts } from "@/lib/blog";
import { TOOLS_REGISTRY } from "@/lib/tools";
import SearchClient from "@/components/search/SearchClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Universal Search | MoreFusion",
  description: "Search across all developers tools, math calculators, writing utilities, and technical blogs instantly.",
  alternates: {
    canonical: "https://morefusion.in/search",
  },
};

export default function SearchPage() {
  const posts = getAllPosts().map(p => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: p.date,
    readingTime: p.readingTime,
    image: p.image
  }));

  const tools = TOOLS_REGISTRY.map(t => ({
    slug: t.slug,
    title: t.title,
    shortDescription: t.shortDescription,
    category: t.category,
    icon: t.icon,
    tags: t.tags
  }));

  return (
    <React.Suspense fallback={<div className="min-h-screen pt-40 text-center text-text-tertiary">Loading search...</div>}>
      <SearchClient initialPosts={posts} initialTools={tools} />
    </React.Suspense>
  );
}
