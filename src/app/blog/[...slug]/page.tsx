import Link from "next/link";
import Image from "next/image";
import { Icons } from "@/lib/icons";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import { cn } from "@/lib/utils";

import { getAllPostsAsync, getPostBySlugAsync, toSlug } from "@/lib/blog";

export const dynamicParams = false;

function formatDate(date: string) {
  const dateObj = new Date(date);
  if (Number.isNaN(dateObj.getTime())) return date;
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(dateObj);
}

// Generate static params for all existing blog posts
export async function generateStaticParams() {
  const posts = await getAllPostsAsync();
  return posts.map((post) => ({
    slug: post.slug.split("/"),
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.join("/");
  const post = await getPostBySlugAsync(slug);

  if (!post) {
    return { title: "Post Not Found | MoreFusion" };
  }

  return {
    title: `${post.title} | MoreFusion`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://morefusion.in/blog/${slug}`,
      siteName: "MoreFusion",
      images: [
        {
          url: post.image || "https://morefusion.in/og-image.jpg",
          width: 1200,
          height: 630,
          alt: post.title,
        }
      ],
      type: "article",
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string[] }> }) {
  const resolvedParams = await params;
  const slug = resolvedParams.slug.join("/");
  const post = await getPostBySlugAsync(slug);

  if (!post) {
    return (
      <main className="pt-40 pb-24 px-6 min-h-screen flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 neumorphism flex items-center justify-center mb-8 text-primary">
          <Icons.search className="w-10 h-10" />
        </div>
        <h1 className="text-4xl md:text-5xl font-black mb-4">Post Not Found</h1>
        <p className="text-xl text-text-secondary mb-12 max-w-md mx-auto font-medium">
          The blog post you're looking for doesn't exist or has been moved.
        </p>
        <Link 
          href="/blog" 
          className="btn-primary"
        >
          <Icons.arrowLeft className="w-5 h-5" />
          Back to all posts
        </Link>
      </main>
    );
  }

  const categorySlug = post.category ? toSlug(post.category) : "";

  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-background-primary relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -z-10 animate-morph" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px] -z-10 animate-morph [animation-delay:3s]" />

      <article className="max-w-4xl mx-auto">
        <nav className="mb-12 flex flex-wrap items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-text-tertiary">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Icons.arrowRight className="w-3 h-3 text-primary/30" />
          <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
          {categorySlug && (
            <>
              <Icons.arrowRight className="w-3 h-3 text-primary/30" />
              <Link href={`/blog/${categorySlug}`} className="hover:text-primary transition-colors text-primary glassmorphism px-3 py-1 rounded-full">
                {post.category}
              </Link>
            </>
          )}
        </nav>

        {/* Header */}
        <header className="mb-20">
          <h1 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-[1.05] text-slate-900">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-8 text-xs font-bold text-text-tertiary mb-12">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 glassmorphism flex items-center justify-center text-primary rounded-xl">
                <Icons.calendar className="w-4 h-4" />
              </div>
              <span>{formatDate(post.date).toUpperCase()}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 glassmorphism flex items-center justify-center text-secondary rounded-xl">
                <Icons.clock className="w-4 h-4" />
              </div>
              <span>{post.readingTime} MIN READ</span>
            </div>
          </div>

          <div className="relative aspect-16/9 w-full rounded-[3.5rem] overflow-hidden shadow-2xl skeuomorphism group">
            {post.image ? (
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
                quality={80}
              />
            ) : (
              <div className="absolute inset-0 liquid-morphism opacity-30" />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent opacity-60" />
          </div>
        </header>

        {/* Content */}
        <div className="prose prose-slate lg:prose-xl max-w-none mb-20 prose-headings:font-black prose-headings:tracking-tighter prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-[3rem] prose-img:shadow-2xl">
          <MDXRemote source={post.content} />
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between py-12 border-t border-slate-100 gap-8">
          <div className="flex gap-4">
            <button className="btn-premium neumorphism group px-6 py-3">
              <Icons.share className="w-5 h-5 group-hover:scale-110 transition-transform text-primary" />
              <span className="text-sm font-bold">Share Story</span>
            </button>
            <button className="btn-premium neumorphism group px-6 py-3">
              <Icons.bookmark className="w-5 h-5 group-hover:scale-110 transition-transform text-secondary" />
              <span className="text-sm font-bold">Save Post</span>
            </button>
          </div>
          
          <div className="flex items-center gap-6">
            <span className="text-sm font-black uppercase tracking-widest text-text-tertiary">Follow Fusion</span>
            <div className="flex gap-3">
              {[Icons.twitter, Icons.github, Icons.linkedin].map((Icon, i) => (
                <button
                  key={i}
                  className="w-12 h-12 neumorphism flex items-center justify-center text-text-secondary hover:text-primary hover:scale-110 transition-all"
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
