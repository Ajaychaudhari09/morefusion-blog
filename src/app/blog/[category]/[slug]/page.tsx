import Link from "next/link";
import { Icons } from "@/lib/icons";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";

import { getAllPosts, toSlug, getPostBySlug, getPostsByCategorySlug } from "@/lib/blog";
import { TOOLS_REGISTRY } from "@/lib/tools";
import BlogCard from "@/components/blog/BlogCard";

export const dynamicParams = false;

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

  return (
    <main className="pt-32 pb-24 px-6 min-h-screen">
      <article className="max-w-4xl mx-auto">
        <nav className="mb-12 text-sm font-bold text-text-tertiary flex flex-wrap items-center gap-2">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-primary transition-colors">
            Blog
          </Link>
          {categorySlug ? (
            <>
              <span>/</span>
              <Link href={`/blog/${categorySlug}`} className="hover:text-primary transition-colors">
                {categoryDisplay}
              </Link>
            </>
          ) : null}
          <span>/</span>
          <span className="text-text-primary truncate max-w-[200px]">{post.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-16">
          <div className="flex flex-wrap items-center gap-6 text-sm text-text-tertiary mb-8">
            {post.category ? (
              <Link
                href={categorySlug ? `/blog/${categorySlug}` : "/blog"}
                className="flex items-center gap-2 px-4 py-1.5 rounded-full glassmorphism text-primary font-bold hover:bg-white transition-all shadow-sm"
              >
                <Icons.tag className="w-4 h-4" />
                {categoryDisplay}
              </Link>
            ) : null}
            <div className="flex items-center gap-2">
              <Icons.calendar className="w-4 h-4 text-secondary" />
              {formatDate(post.date)}
            </div>
            <div className="flex items-center gap-2">
              <Icons.clock className="w-4 h-4 text-secondary" />
              {post.readingTime} min read
            </div>
          </div>

          <h1 className="text-4xl md:text-7xl font-black mb-10 tracking-tighter leading-[1.1]">
            {post.title}
          </h1>

          {post.image ? (
            <div className="aspect-21/9 w-full rounded-[3rem] mb-8 overflow-hidden relative">
              <div
                className="absolute inset-0 bg-center bg-cover"
                style={{ backgroundImage: `url(${post.image})` }}
              />
              <div className="absolute inset-0 liquid-morphism opacity-20" />
            </div>
          ) : (
            <div className="aspect-21/9 w-full liquid-morphism opacity-30 rounded-[3rem] mb-8" />
          )}
        </header>

        <div className="prose prose-xl prose-slate max-w-none mb-16 dark:prose-invert">
          <MDXRemote source={post.content} />
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between py-12 border-t border-black/5">
          <div className="flex gap-4">
            <button
              type="button"
              suppressHydrationWarning
              className="flex items-center gap-2 neumorphism px-6 py-3 rounded-xl font-bold text-sm hover:text-primary transition-colors"
            >
              <Icons.share className="w-4 h-4" />
              Share
            </button>
            <button
              type="button"
              suppressHydrationWarning
              className="flex items-center gap-2 neumorphism px-6 py-3 rounded-xl font-bold text-sm hover:text-primary transition-colors"
            >
              <Icons.bookmark className="w-4 h-4" />
              Save
            </button>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-text-tertiary">Follow us</span>
            <div className="flex gap-2">
              {[Icons.twitter, Icons.github].map((Icon, i) => (
                <button
                  key={i}
                  type="button"
                  suppressHydrationWarning
                  className="w-10 h-10 neumorphism flex items-center justify-center hover:text-primary transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </article>

        {/* Related Tools Section */}
        {(() => {
          const categoryToolsMapping: Record<string, string[]> = {
            coding: ["json-formatter", "base64-encoder-decoder", "form-builder"],
            ai: ["resume-builder", "password-generator", "uuid-generator"],
            general: ["percentage-calculator", "age-calculator", "word-counter"],
            health: ["age-calculator", "time-calculator"],
          };

          const relatedToolSlugs = categoryToolsMapping[categorySlug] || ["percentage-calculator", "json-formatter"];
          const tools = TOOLS_REGISTRY;
          const relatedTools = tools.filter((t: any) => relatedToolSlugs.includes(t.slug)).slice(0, 3);

          if (relatedTools.length === 0) return null;

          return (
            <div className="mt-24 p-10 skeuomorphism rounded-[3rem] bg-slate-50/50">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 liquid-morphism flex items-center justify-center text-white">
                  <Icons.zap className="w-5 h-5" />
                </div>
                <h3 className="text-2xl font-black text-slate-900">Try Related Tools</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedTools.map((tool: any) => {
                  const Icon = Icons[tool.icon as keyof typeof Icons] || Icons.sparkles;
                  return (
                    <Link 
                      key={tool.slug} 
                      href={`/tools/${tool.slug}`}
                      className="group p-6 bg-white rounded-3xl border border-slate-100 hover:border-primary/20 transition-all flex flex-col h-full"
                    >
                      <div className="w-10 h-10 neumorphism flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-black text-slate-900 group-hover:text-primary transition-colors">{tool.title}</h4>
                      <p className="text-[10px] font-bold text-text-tertiary mt-2 uppercase tracking-widest">{tool.category.replace("-", " ")}</p>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {(() => {
          const relatedPosts = getPostsByCategorySlug(post.category ? toSlug(post.category) : "")
            .filter((p: any) => p.slug !== fullSlug)
            .slice(0, 3);

          if (relatedPosts.length === 0) return null;

          return (
            <div className="max-w-7xl mx-auto mt-24">
              <h2 className="text-3xl font-black mb-8 text-center">Recommended For You</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedPosts.map((relatedPost: any) => (
                  <BlogCard key={relatedPost.slug} post={relatedPost} />
                ))}
              </div>
            </div>
          );
        })()}

    </main>
  );
}
