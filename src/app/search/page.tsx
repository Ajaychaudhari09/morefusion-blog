import Link from "next/link";
import type { Metadata } from "next";
import { getAllPostsAsync, toSlug } from "@/lib/blog";
import { getToolDirectory } from "@/lib/platform/tool-metadata";
import { Icons } from "@/lib/icons";
import { publicDatabase } from "@/lib/platform/supabase";

export const metadata: Metadata = {
  title: "Search",
  robots: {index:false, follow:true},
  description: "Find articles, comics, and browser tools on MoreFusion.",
  alternates: { canonical: "https://morefusion.in/search" },
};

const types = ["Articles", "Comics", "Tools", "Topics"] as const;
type ResultType = typeof types[number];
type Item = { type: ResultType; href: string; title: string; detail?: string; terms?: string[] };

async function comicResults(): Promise<Item[]> {
  const database = publicDatabase();
  if (!database) return [];
  const [{ data: series }, { data: chapters }] = await Promise.all([
    database.from("comic_series").select("id,slug,title,description,genre"),
    database.from("comic_chapters").select("series_id,number,title"),
  ]);
  const byId = new Map((series ?? []).map((comic) => [comic.id, comic]));
  return [
    ...(series ?? []).map((comic): Item => ({
      type: "Comics", href: `/comics/${comic.slug}`, title: comic.title, detail: comic.description, terms: [comic.genre],
    })),
    ...(chapters ?? []).flatMap((chapter): Item[] => {
      const comic = byId.get(chapter.series_id);
      return comic ? [{
        type: "Comics", href: `/comics/${comic.slug}/${chapter.number}`, title: chapter.title, detail: comic.title, terms: [comic.genre],
      }] : [];
    }),
  ];
}

export default async function SearchPage({ searchParams }: {
  searchParams: Promise<{ q?: string | string[]; type?: string | string[]; category?: string | string[] }>;
}) {
  const [params, posts, tools, comics] = await Promise.all([searchParams, getAllPostsAsync(), getToolDirectory(), comicResults()]);
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 120) : "";
  const category = typeof params.category === "string" ? params.category : "";
  const categories = [...new Map(posts.map((post) => [toSlug(post.category), post.category]))];
  const selectedType = types.find((type) => type === params.type) ?? "";
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const items: Item[] = [
    ...posts.filter((post) => !category || toSlug(post.category) === category).map((post): Item => ({
      type: "Articles", href: `/blog/${post.slug}`, title: post.title, detail: post.excerpt, terms: [post.category, ...post.tags],
    })),
    ...comics,
    ...tools.map((tool): Item => ({
      type: "Tools", href: `/tools/${tool.slug}`, title: tool.title, detail: tool.shortDescription, terms: [tool.category, ...tool.tags],
    })),
    ...categories.map(([slug, title]): Item => ({ type: "Topics", href: `/blog/${slug}`, title })),
  ];
  const matches = items.filter((item) => (!selectedType || item.type === selectedType)
    && (!category || item.type === "Articles")
    && terms.every((term) => [item.title, item.detail, ...(item.terms ?? [])].join(" ").toLowerCase().includes(term)));

  return <main className="edition search-page">
    <header className="edition-masthead"><div><p className="edition-kicker">MoreFusion</p><h1>Search</h1></div><p>Find an article, comic, chapter, or tool.</p></header>
    <form className="search-controls utility-workspace" action="/search">
      <label>Search terms<input type="search" name="q" list="search-suggestions" defaultValue={query} maxLength={120} /><datalist id="search-suggestions">{[...new Set([...categories.map(([, name]) => name), ...tools.slice(0, 12).map((tool) => tool.title)])].map((title) => <option key={title} value={title} />)}</datalist></label>
      <label>Content type<select name="type" defaultValue={selectedType}><option value="">All content</option>{types.map((type) => <option key={type}>{type}</option>)}</select></label>
      <label>Article category<select name="category" defaultValue={category}><option value="">All categories</option>{categories.map(([slug, title]) => <option key={slug} value={slug}>{title}</option>)}</select></label>
      <button className="edition-button mf-icon-label"><Icons.search size={17} aria-hidden="true"/> Search</button>
    </form>
    {query || selectedType || category ? <section className="edition-section search-results">
      <header><h2>{matches.length} {matches.length === 1 ? "result" : "results"}</h2></header>
      {matches.length ? <ul>{matches.map((item) => <li key={item.href}><p className="edition-kicker">{item.type}</p><h3><Link href={item.href}>{item.title}</Link></h3>{item.detail && <p>{item.detail}</p>}</li>)}</ul> :
        <p>Try a shorter search or browse the journal, comics, and tools below.</p>}
    </section> : null}
    <nav className="edition-topics" aria-label="Browse MoreFusion"><Link href="/blog"><Icons.bookOpen size={16} aria-hidden="true"/> Journal</Link><Link href="/comics"><Icons.layers size={16} aria-hidden="true"/> Comics</Link><Link href="/tools"><Icons.tool size={16} aria-hidden="true"/> Tools</Link></nav>
  </main>;
}
