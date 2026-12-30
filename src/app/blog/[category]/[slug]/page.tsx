import remarkGfm from "remark-gfm";
import normalizeMdxProse from "@/lib/normalize-mdx-prose";
import { ArticleBookmark } from "@/components/blog/ArticleBookmark";
import Link from "next/link";
import ArticleCover from "@/components/blog/ArticleCover";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";

import { getAllPosts, getAllPostsAsync, getPostBySlugAsync, toSlug, getArticleSocialImage } from "@/lib/blog";
import { notFound } from "next/navigation";
import ArticleMarkdown from "@/components/platform/ArticleMarkdown";
import BlogCard from "@/components/blog/BlogCard";
import "@/components/blog/journal.css";
import TableOfContents from "@/components/blog/TableOfContents";
import { Icons, TopicIcon } from "@/lib/icons";
import { mdxComponents } from "@/components/blog/MdxComponents";
import { SocialShare } from "@/components/blog/SocialShare";
import { RelatedTools } from "@/components/blog/RelatedTools";

export const dynamicParams = true;

function formatDate(date: string) {
  const dateObj = new Date(date);
  if (Number.isNaN(dateObj.getTime())) return date;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(dateObj);
}

// Generate static params for all existing blog posts from content/blog
export async function generateStaticParams() {
  if (process.env.NODE_ENV === "development") {
    return [];
  }
  const posts = getAllPosts();
  return posts.map((post) => {
    const segments = post.slug.split("/");
    return {
      category: segments[0],
      slug: segments[1],
    };
  });
}

export async function generateMetadata({ params }: { params: Promise<{ category: string, slug: string }> }): Promise<Metadata> {
  const { category, slug: postSlug } = await params;
  const fullSlug = `${category}/${postSlug}`;

  const post = await getPostBySlugAsync(fullSlug);

  if (!post) notFound();

  const url = `https://morefusion.in/blog/${category}/${postSlug}`;

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt || undefined,
    openGraph: {
      title: post.title || 'Blog',
      description: post.excerpt || undefined,
      url: url,
      siteName: "MoreFusion",
      images: [
        {
          url: getArticleSocialImage(post.image),
          alt: post.imageAlt || post.title || 'Blog post image',
        }
      ],
      type: "article",
    },
    twitter: { card: "summary_large_image", title: post.seoTitle || post.title, description: post.seoDescription || post.excerpt, images: [getArticleSocialImage(post.image)] },
    alternates: {
      canonical: url,
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ category: string, slug: string }> }) {
  const { category, slug: postSlug } = await params;
  const fullSlug = `${category}/${postSlug}`;

  const post = await getPostBySlugAsync(fullSlug);

  if (!post) notFound();

  const allPosts = await getAllPostsAsync();
  const current = allPosts.findIndex((article) => article.slug === post.slug);
  const newer = current > 0 ? allPosts[current - 1] : undefined;
  const older = current >= 0 ? allPosts[current + 1] : undefined;
  const related = allPosts.filter((article) => article.slug !== post.slug && article.category === post.category).slice(0, 3);

  const categorySlug = post.category ? toSlug(post.category) : "";

  const categoryMapping: Record<string, string> = {
    ai: "AI Tools",
    coding: "Web Dev",
    film: "Movies",
    drama: "Web series",
    health: "Fitness Tech",
    news: "Tech News",
    shopping: "Gadgets",
    general: "General"
  };
  const categoryDisplay = categoryMapping[categorySlug] || post.category;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": [getArticleSocialImage(post.image)],
    "datePublished": post.date ? new Date(post.date).toISOString() : new Date().toISOString(),
    "dateModified": post.updatedAt || (post.date ? new Date(post.date).toISOString() : new Date().toISOString()),
    "author": {
      "@type": "Organization",
      "name": post.author ?? "MoreFusion Editorial Team",
      "url": "https://morefusion.in"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MoreFusion",
      "logo": {
        "@type": "ImageObject",
        "url": "https://morefusion.in/logo.png"
      }
    },
    "description": post.excerpt,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://morefusion.in/blog/${category}/${postSlug}`
    }
  };

  const breadcrumbs = {
    "@context":"https://schema.org",
    "@type":"BreadcrumbList",
    itemListElement:[
      {"@type":"ListItem",position:1,name:"Journal",item:"https://morefusion.in/blog"},
      {"@type":"ListItem",position:2,name:categoryDisplay,item:`https://morefusion.in/blog/${categorySlug}`},
      {"@type":"ListItem",position:3,name:post.title,item:`https://morefusion.in/blog/${fullSlug}`},
    ]
  };
  return (
    <main className="edition reading-page journal-reading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd,breadcrumbs]).replace(/</g, "\\u003c") }} />
      <article>
        <nav aria-label="Breadcrumb" className="article-breadcrumb">
          <Link href="/blog"><Icons.bookOpen size={16} aria-hidden="true"/> Journal</Link>
          <Icons.chevronRight size={14} aria-hidden="true"/>
          <Link href={`/blog/${categorySlug}`}><TopicIcon topic={categorySlug}/> {categoryDisplay}</Link>
        </nav>
        <header>
          <h1 className="reading-title">{post.title}</h1>
          <p className="reading-deck">{post.excerpt}</p>
          <div className="reading-byline-bar">
            <div className="edition-meta article-author-meta">
              <span><Icons.user size={14} aria-hidden="true"/> <strong>{post.author ?? "MoreFusion Editorial"}</strong></span>
              <span><Icons.calendar size={14} aria-hidden="true"/><time dateTime={post.date}>{formatDate(post.date)}</time></span>
              <span><Icons.clock size={14} aria-hidden="true"/>{post.readingTime} min read</span>
              {post.updatedAt && <span>Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time></span>}
            </div>
            <div className="reading-byline-actions">
              <ArticleBookmark slug={post.slug} title={post.title} />
              <SocialShare title={post.title} url={`https://morefusion.in/blog/${fullSlug}`} />
            </div>
          </div>
        </header>
        {post.image && <ArticleCover src={post.image} alt={post.imageAlt ?? post.title} />}
        <div className="reading-column">
          <div className="reading-content">
            <TableOfContents key={post.slug} />
            {post.summary?.length ? <section className="reading-summary">
              <h2>At a glance</h2>
              <ul>{post.summary.map((point) => <li key={point}>{point}</li>)}</ul>
            </section> : null}
            <div className="article-body reading-prose">
              {post.format === "markdown" ? <ArticleMarkdown source={post.content} /> : <MDXRemote source={post.content} components={mdxComponents} options={{ mdxOptions: { remarkPlugins: [remarkGfm, normalizeMdxProse] } }} />}
            </div>
            {post.tags.length > 0 && <nav className="edition-topics" aria-label="Article tags">
              {post.tags.map((tag) => <Link key={tag} href={`/search?q=${encodeURIComponent(tag)}`}><Icons.tag size={14} aria-hidden="true"/> {tag}</Link>)}
            </nav>}
            <nav className="edition-topics" aria-label="More articles">
              {older && <Link href={`/blog/${older.slug}`}><Icons.arrowLeft size={16} aria-hidden="true"/> Previous article</Link>}
              {newer && <Link href={`/blog/${newer.slug}`}>Next article <Icons.arrowRight size={16} aria-hidden="true"/></Link>}
            </nav>
            <RelatedTools category={categorySlug} tags={post.tags} maxTools={3} />
          </div>
        </div>
      </article>
      {related.length > 0 && <section className="edition-section">
        <header><h2>Related articles</h2><Link href="/blog">Browse the journal</Link></header>
        <div className="edition-grid">{related.map((story) => <BlogCard key={story.slug} post={story} journal />)}</div>
      </section>}
    </main>
  );
}
