import { cache } from "react";
import { cachedPublicDatabase } from "./supabase";
import type { Post } from "@/lib/blog";

export type ArticleRow = {
  id: string;
  category: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover_url: string | null;
  cover_alt: string;
  seo_title: string;
  seo_description: string;
  featured: boolean;
  publish_at: string | null;
  updated_at: string;
  legacy: boolean;
  tags: string[];
};

export const getPublishedArticles = cache(async (): Promise<Post[]> => {
  const database = cachedPublicDatabase("public-articles");
  if (!database) return [];
  const articles: ArticleRow[] = [];
  const limit = 250;
  for (let offset = 0; ; offset += limit) {
    const { data, error } = await database.from("cms_posts").select("*")
      .order("publish_at", { ascending: false }).order("id").range(offset, offset + limit - 1);
    if (error) {
      console.error("CMS articles unavailable", error.code);
      return [];
    }
    articles.push(...data);
    if (data.length < limit) break;
  }
  return articles.map((row) => ({
    slug: `${row.category}/${row.slug}`,
    category: row.category,
    title: row.title,
    excerpt: row.excerpt,
    content: row.body,
    date: row.publish_at!,
    updatedAt: row.updated_at,
    image: row.cover_url ?? undefined,
    imageAlt: row.cover_alt,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    featured: row.featured,
    tags: row.tags,
    readingTime: Math.max(1, Math.ceil(row.body.trim().split(/\s+/).length / 200)),
    format: "markdown",
  }));
});
