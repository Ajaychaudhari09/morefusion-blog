import "./journal.css";
import { SavedArticles } from "./ArticleBookmark";
import Link from "next/link";
import BlogCard from "./BlogCard";
import type { Post } from "@/lib/blog";
import { toSlug } from "@/lib/utils";

export default function ArticleArchive({ posts, categories, category, requestedPage }: {
  posts: Post[];
  categories: string[];
  category?: string;
  requestedPage?: string;
}) {
  const uniqueCategories = [...new Map(categories.map((name) => [toSlug(name), name]))];
  const pageSize = 9;
  const last = Math.max(1, Math.ceil(posts.length / pageSize));
  const value = Number(requestedPage);
  const page = Number.isSafeInteger(value) ? Math.max(1, Math.min(last, value)) : 1;
  const path = category ? `/blog/${toSlug(category)}` : "/blog";
  const pageUrl = (number: number) => `${path}?page=${number}`;

  const visible = posts.slice((page - 1) * pageSize, page * pageSize);
  const featured = page === 1 && visible.length >= 3;

  return <main className="edition journal-archive">
    <header className="edition-masthead journal-masthead">
      <div><p className="edition-kicker">MoreFusion Journal</p><h1>{category ?? "The journal"}</h1></div>
      <p>{category ? `Browse ${posts.length} articles in ${category}.` : "Reporting, guides, and essays on technology and digital culture."}</p>
    </header>
    <nav className="edition-topics" aria-label="Article categories">
      <Link href="/blog" aria-current={!category ? "page" : undefined}>All articles</Link>
      {uniqueCategories.map(([slug, name]) => <Link key={slug} href={`/blog/${slug}`} aria-current={category && slug === toSlug(category) ? "page" : undefined}>{name}</Link>)}
    </nav>
    {featured && <div className="journal-front" aria-label="Latest articles">
      <BlogCard post={visible[0]} priority lead journal />
      <div className="journal-front-support">
        {visible.slice(1, 3).map((post) => <BlogCard key={post.slug} post={post} headingLevel="h2" compact journal />)}
      </div>
    </div>}
    <div className="edition-grid journal-grid">
      {(featured ? visible.slice(3) : visible).map((post) => <BlogCard key={post.slug} post={post} headingLevel="h2" journal />)}
    </div>
    {last > 1 && <nav className="edition-pager" aria-label="Article pages">
      {page > 1 && <Link href={pageUrl(page - 1)}>Previous</Link>}
      <span>Page {page} of {last}</span>
      {page < last && <Link href={pageUrl(page + 1)}>Next</Link>}
    </nav>}
    {!category && <SavedArticles />}
  </main>;
}
