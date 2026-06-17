import Link from "next/link";
import Image from "next/image";
import { Icons } from "@/lib/icons";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";

import { getAllPosts, toSlug, getPostBySlug, getPostsByCategorySlug } from "@/lib/blog";
import { TOOLS_REGISTRY } from "@/lib/tools";
import BlogCard from "@/components/blog/BlogCard";
import TableOfContents from "@/components/blog/TableOfContents";
import ReadingProgress from "@/components/blog/ReadingProgress";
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
  
  const { getPostBySlug } = await import("@/lib/blog");
  const post = getPostBySlug(fullSlug);

  if (!post) {
    return { title: "Post Not Found | Morefusion" };
  }

  const url = `https://morefusion.in/blog/${category}/${postSlug}`;

  return {
    title: `${post.title || 'Blog'} | Morefusion`,
    description: post.excerpt || undefined,
    openGraph: {
      title: `${post.title || 'Blog'} | Morefusion`,
      description: post.excerpt || undefined,
      url: url,
      siteName: "Morefusion",
      images: [
        {
          url: post.image || "https://morefusion.in/default-og-image.jpg",
          width: 1200,
          height: 630,
          alt: post.title || 'Blog post image',
        }
      ],
      type: "article",
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ category: string, slug: string }> }) {
  const { category, slug: postSlug } = await params;
  const fullSlug = `${category}/${postSlug}`;

  const { getPostBySlug } = await import("@/lib/blog");
  const post = getPostBySlug(fullSlug);

  const popularTools = TOOLS_REGISTRY.slice(0, 3);
  const trendingArticles = getAllPosts()
    .filter(p => p.slug !== fullSlug)
    .slice(0, 3);

  if (!post) {
    return (
      <main className="pt-32 pb-24 px-6 min-h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl md:text-5xl font-black mb-4 text-text-primary">Post Not Found</h1>
        <p className="text-xl text-text-secondary mb-8 max-w-md mx-auto">The blog post you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 px-6 py-3 neumorphism font-bold rounded-xl hover:text-primary transition-colors"
        >
          <Icons.arrowLeft className="w-4 h-4" />
          Back to all posts
        </Link>
      </main>
    );
  }

  const categorySlug = post.category ? toSlug(post.category) : "";
  
  const categoryMapping: Record<string, string> = {
    ai: "AI Tools",
    coding: "Web Dev",
    film: "Pop Culture",
    drama: "Pop Culture",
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
    "image": post.image ? [post.image.startsWith("http") ? post.image : `https://morefusion.in${post.image}`] : ["https://morefusion.in/default-og-image.jpg"],
    "datePublished": post.date ? new Date(post.date).toISOString() : new Date().toISOString(),
    "dateModified": post.date ? new Date(post.date).toISOString() : new Date().toISOString(),
    "author": {
      "@type": "Organization",
      "name": "MoreFusion Editorial Team",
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

  return (
    <main className="pt-20 pb-24 px-6 min-h-screen bg-slate-50/30">
      {/* JSON-LD Article Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* JSON-LD BreadcrumbList Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://morefusion.in"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Blog",
                "item": "https://morefusion.in/blog"
              },
              ...(categorySlug ? [{
                "@type": "ListItem",
                "position": 3,
                "name": categoryDisplay,
                "item": `https://morefusion.in/blog/${categorySlug}`
              }, {
                "@type": "ListItem",
                "position": 4,
                "name": post.title,
                "item": `https://morefusion.in/blog/${category}/${postSlug}`
              }] : [{
                "@type": "ListItem",
                "position": 3,
                "name": post.title,
                "item": `https://morefusion.in/blog/${category}/${postSlug}`
              }])
            ]
          })
        }}
      />
      {/* Reading Progress Bar (Client Component) */}
      <ReadingProgress />

      <article className="max-w-7xl mx-auto">
        <nav className="mb-12 pt-12 text-sm font-bold text-text-tertiary flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Icons.chevronRight className="w-3 h-3 opacity-50" />
          <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
          {categorySlug && (
            <>
              <Icons.chevronRight className="w-3 h-3 opacity-50" />
              <Link href={`/blog/${categorySlug}`} className="hover:text-primary transition-colors">{categoryDisplay}</Link>
            </>
          )}
          <Icons.chevronRight className="w-3 h-3 opacity-50" />
          <span className="text-text-primary truncate max-w-[200px]">{post.title}</span>
        </nav>

        {/* Header Section */}
        <div className="max-w-5xl mb-16">
          <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-text-tertiary mb-8">
            <span className="px-5 py-2 rounded-2xl bg-primary text-white shadow-lg shadow-primary/20 uppercase tracking-widest text-[11px] font-black">
              {categoryDisplay}
            </span>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl border border-slate-100 shadow-sm" suppressHydrationWarning>
              <Icons.calendar className="w-4 h-4 text-primary" />
              {formatDate(post.date)}
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <Icons.clock className="w-4 h-4 text-secondary" />
              {post.readingTime} min read
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-2xl border border-green-100 shadow-sm">
              <Icons.shieldCheck className="w-4 h-4" />
              Fact Checked & Expert Verified
            </div>
          </div>

          <h1 className="text-4xl md:text-7xl lg:text-8xl font-black mb-10 tracking-tight leading-[0.95] text-slate-900 drop-shadow-sm">
            {post.title}
          </h1>

          <p className="text-lg md:text-2xl lg:text-3xl text-text-secondary leading-relaxed max-w-4xl mb-12 font-medium">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-6 py-8 border-y border-slate-200">
            <div className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-black text-xl shadow-xl shadow-primary/20">
              MF
            </div>
            <div>
              <p className="text-lg font-black text-slate-900 leading-none mb-1">MoreFusion Editorial Team</p>
              <p className="text-sm font-bold text-text-tertiary">Technical Research & Analysis Group</p>
              <div className="flex items-center gap-2 mt-2" suppressHydrationWarning>
                <Icons.history className="w-3.5 h-3.5 text-secondary" />
                <p className="text-xs font-black text-text-tertiary uppercase tracking-widest">Last Updated: {formatDate(post.date)}</p>
              </div>
            </div>
          </div>

          {/* Quick Summary / Key Points (Healthline Style) */}
          <div className="mt-12 p-6 md:p-8 bg-blue-50/30 rounded-[2.5rem] border border-blue-100/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Icons.zap className="w-16 h-16 text-primary" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
              <Icons.list className="w-5 h-5 text-primary" />
              In this article:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {post.summary ? (
                <>
                  <ul className="space-y-2">
                    {post.summary.slice(0, Math.ceil(post.summary.length / 2)).map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-700 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="space-y-2">
                    {post.summary.slice(Math.ceil(post.summary.length / 2)).map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-slate-700 font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-slate-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Key technical advancements in {post.category}
                    </li>
                    <li className="flex items-center gap-2 text-slate-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Impact on Indian digital ecosystem
                    </li>
                  </ul>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-slate-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Expert analysis and future outlook
                    </li>
                    <li className="flex items-center gap-2 text-slate-700 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Practical takeaways for users
                    </li>
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-20">
          {/* Main Content Column */}
          <div className="flex-1 max-w-4xl">
            {post.image && (
              <div className="aspect-[21/10] w-full rounded-[3rem] mb-16 overflow-hidden shadow-2xl shadow-slate-300 relative group">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 px-6 py-3 bg-white/90 backdrop-blur-md rounded-2xl text-xs font-black uppercase tracking-widest text-slate-900 border border-white/20">
                  Featured Content
                </div>
              </div>
            )}

            <div className="prose prose-base md:prose-lg lg:prose-xl prose-slate max-w-none dark:prose-invert">
              <MDXRemote source={post.content} components={mdxComponents} />
            </div>

            {/* Related Tools Section */}
            <RelatedTools 
              category={categorySlug} 
              tags={post.tags || []} 
              maxTools={3} 
            />

            {/* Author/Expert Section */}
            <div className="mt-24 p-6 md:p-12 bg-white rounded-[3.5rem] border border-slate-100 shadow-2xl shadow-slate-200/60 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center md:items-start text-center md:text-left">
                <div className="w-32 h-32 rounded-[2rem] bg-gradient-to-br from-primary via-secondary to-primary bg-[length:200%_200%] animate-gradient shrink-0 flex items-center justify-center text-4xl text-white font-black shadow-2xl shadow-primary/30">
                  MF
                </div>
                <div>
                  <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">About MoreFusion Editorial</h3>
                  <p className="text-xl text-text-secondary leading-relaxed mb-8 font-medium">
                    Our team of technical analysts and domain experts rigorously researches emerging technologies and cultural shifts in India. We prioritize accuracy, depth, and actionable insights to help our readers navigate the complexities of the digital age.
                  </p>
                  <div className="flex gap-4 justify-center md:justify-start">
                    <a
                      href="mailto:newsletter@morefusion.in"
                      aria-label="Email MoreFusion Editorial"
                      className="w-14 h-14 rounded-2xl neumorphism flex items-center justify-center hover:text-primary transition-all group"
                    >
                      <Icons.mail className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <aside className="w-full lg:w-96 shrink-0">
            <div className="sticky top-32 space-y-12">
              <div className="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50">
                <TableOfContents />
              </div>

              <div className="p-10 bg-slate-900 rounded-[3rem] text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-primary/30 transition-colors" />
                <h4 className="font-black text-2xl mb-4 leading-tight relative z-10">Power Your Productivity</h4>
                <p className="text-slate-400 text-lg mb-8 font-medium leading-relaxed relative z-10">Access 30+ pro tools for developers, creators, and professionals.</p>
                <Link 
                  href="/tools" 
                  className="inline-flex w-full items-center justify-center gap-3 py-4 bg-white text-slate-900 rounded-[1.25rem] font-black text-lg hover:bg-primary hover:text-white transition-all shadow-xl shadow-black/20"
                >
                  Get Started
                  <Icons.arrowRight className="w-5 h-5" />
                </Link>
              </div>

              {/* Popular Tools Widget */}
              <div className="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-6">
                <h4 className="font-black text-xl text-slate-900 flex items-center gap-2">
                  <Icons.zap className="w-5 h-5 text-primary animate-pulse" /> Popular Tools
                </h4>
                <div className="flex flex-col gap-4">
                  {popularTools.map((t) => {
                    const ToolIcon = Icons[t.icon as keyof typeof Icons] || Icons.sparkles;
                    return (
                      <Link 
                        key={t.slug} 
                        href={`/tools/${t.slug}`} 
                        className="flex items-center gap-4 group/item hover:bg-slate-50 p-2 rounded-xl transition-all"
                      >
                        <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-primary group-hover/item:bg-primary group-hover/item:text-white transition-colors shrink-0">
                          <ToolIcon className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-sm text-text-secondary group-hover/item:text-primary transition-colors">
                          {t.title}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Trending Articles Widget */}
              <div className="p-10 bg-white rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-6">
                <h4 className="font-black text-xl text-slate-900 flex items-center gap-2">
                  <Icons.trendingUp className="w-5 h-5 text-secondary" /> Trending Articles
                </h4>
                <div className="flex flex-col gap-4">
                  {trendingArticles.map((trendingPost) => (
                    <Link 
                      key={trendingPost.slug} 
                      href={`/blog/${trendingPost.slug}`} 
                      className="group/article block border-b border-slate-100 last:border-0 pb-3 last:pb-0"
                    >
                      <span className="text-[10px] font-black uppercase text-primary tracking-widest block mb-1">
                        {trendingPost.category}
                      </span>
                      <span className="font-bold text-sm text-slate-900 group-hover/article:text-primary transition-colors line-clamp-2 leading-snug">
                        {trendingPost.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <SocialShare title={post.title} />
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Recommended Section */}
      <section className="max-w-7xl mx-auto mt-40 border-t border-slate-200 pt-32 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-4">Recommended Reading</h2>
            <p className="text-xl text-text-secondary font-medium">Curated insights specifically for your interests.</p>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-2 px-8 py-4 neumorphism rounded-2xl font-black text-primary hover:scale-[1.02] transition-all">
            Browse All Articles
            <Icons.arrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        {(() => {
          const relatedPosts = getPostsByCategorySlug(categorySlug)
            .filter((p: any) => p.slug !== fullSlug)
            .slice(0, 3);

          if (relatedPosts.length === 0) return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {getAllPosts().slice(0, 3).map((p: any) => <BlogCard key={p.slug} post={p} />)}
            </div>
          );

          return (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {relatedPosts.map((relatedPost: any) => (
                <BlogCard key={relatedPost.slug} post={relatedPost} />
              ))}
            </div>
          );
        })()}
      </section>
    </main>
  );
}
