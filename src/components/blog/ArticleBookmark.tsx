"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";

type SavedArticle = { slug: string; title: string };
const key = "morefusion-saved-articles";

function readSaved(): SavedArticle[] {
  try {
    const entries: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(entries) ? entries.filter((item) => typeof item?.slug === "string" && typeof item?.title === "string") : [];
  } catch { return []; }
}

export function ArticleBookmark({ slug, title }: SavedArticle) {
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { setSaved(readSaved().some((item) => item.slug === slug)); }, [slug]);

  return <div>
    <button type="button" className="edition-button article-save-button" aria-pressed={saved} onClick={() => {
      const articles = readSaved();
      const exists = articles.some((item) => item.slug === slug);
      try {
        localStorage.setItem(key, JSON.stringify(exists ? articles.filter((item) => item.slug !== slug) : [{ slug, title }, ...articles]));
        setSaved(!exists);
        setError("");
      } catch { setError("Could not save to this browser."); }
    }}><Icons.bookmark size={18} aria-hidden="true" fill={saved ? "currentColor" : "none"} /> {saved ? "Saved" : "Save"}</button>
    {error && <p role="status">{error}</p>}
  </div>;
}

export function SavedArticles() {
  const [items, setItems] = useState<SavedArticle[]>([]);
  useEffect(() => { setItems(readSaved()); }, []);
  if (!items.length) return null;
  return <section className="edition-section">
    <header><h2>Saved articles on this device</h2></header>
    <ul className="edition-directory">{items.map((item) => <li key={item.slug}><Link href={`/blog/${item.slug}`}>{item.title}</Link></li>)}</ul>
  </section>;
}
