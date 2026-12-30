import "./journal.css";
import { SavedArticles } from "./ArticleBookmark";
import Link from "next/link";
import BlogCard from "./BlogCard";
import type { Post } from "@/lib/blog";
import { toSlug } from "@/lib/utils";
import { TopicIcon, topicLabel, Icons } from "@/lib/icons";
import { archivePageNumber, ARCHIVE_PAGE_SIZE } from "@/lib/blog";

export default function ArticleArchive({ posts, categories, category, requestedPage }: {
  posts: Post[];
  categories: string[];
  category?: string;
  requestedPage?: string;
}) {
  const uniqueCategories = [...new Map(categories.map((name) => [toSlug(name), name]))];
  const pageSize = ARCHIVE_PAGE_SIZE;
  const last = Math.max(1, Math.ceil(posts.length / pageSize));
  const page = archivePageNumber(requestedPage, posts.length);
  const path = category ? `/blog/${toSlug(category)}` : "/blog";
  const pageUrl = (number: number) => number === 1 ? path : `${path}?page=${number}`;

  const visible = posts.slice((page - 1) * pageSize, page * pageSize);
  const featured = page === 1 && visible.length >= 3;

  return <main className="edition journal-archive">
    <header className="edition-masthead journal-masthead">
      <div><p className="edition-kicker">The MoreFusion edition</p><h1>{category ? topicLabel(category) : "Latest articles"}</h1></div>
      <p>{category ? `Browse ${posts.length} articles in ${topicLabel(category)}.` : "Technology, entertainment and useful guides, organized for easy discovery."}</p>
    </header>
    <nav className="edition-topics" aria-label="Article categories">
      <Link href="/blog" aria-current={!category ? "page" : undefined}><TopicIcon topic="all" /> All articles</Link>
      {uniqueCategories.map(([slug, name]) => <Link key={slug} href={`/blog/${slug}`} aria-current={category && slug === toSlug(category) ? "page" : undefined}><TopicIcon topic={slug} /> {topicLabel(name)}</Link>)}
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
      {page > 1 && <Link href={pageUrl(page - 1)}><Icons.arrowLeft size={15} aria-hidden="true"/> Previous</Link>}
      <span>Page {page} of {last}</span>
      {page < last && <Link href={pageUrl(page + 1)}>Next <Icons.arrowRight size={15} aria-hidden="true"/></Link>}
    </nav>}
    {!category && <SavedArticles />}
  </main>;
}
