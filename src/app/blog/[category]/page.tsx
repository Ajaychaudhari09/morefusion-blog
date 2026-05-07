import Link from "next/link";
import type { Metadata } from "next";

import BlogCard from "@/components/blog/BlogCard";
import { getCategories, getAllPostsAsync, toSlug } from "@/lib/blog";
import { Icons } from "@/lib/icons";

export const dynamicParams = false;

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((category) => ({ category: toSlug(category) }));
}

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const categoryName = resolvedParams.category
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const url = `https://morefusion.in/blog/${resolvedParams.category}`;

  return {
    title: `${categoryName} | MoreFusion Blog`,
    description: `Discover the latest insights, trends, and tutorials about ${categoryName} on MoreFusion.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${categoryName} | MoreFusion Blog`,
      url,
      siteName: "MoreFusion",
      type: "website",
    },
  };
}

export default async function BlogCategoryPage({ params }: Props) {
  const resolvedParams = await params;
  const allPosts = await getAllPostsAsync();
  const posts = allPosts.filter(p => toSlug(p.category) === resolvedParams.category);

  const categoryConfigs: Record<string, { color: string, icon: any }> = {
    ai: { color: "bg-blue-600 shadow-blue-500/20", icon: Icons.sparkles },
    coding: { color: "bg-emerald-600 shadow-emerald-500/20", icon: Icons.zap },
    news: { color: "bg-orange-600 shadow-orange-500/20", icon: Icons.trendingUp },
    shopping: { color: "bg-pink-600 shadow-pink-500/20", icon: Icons.shoppingCart },
    health: { color: "bg-green-600 shadow-green-500/20", icon: Icons.heart },
    drama: { color: "bg-purple-600 shadow-purple-500/20", icon: Icons.video },
    film: { color: "bg-cyan-600 shadow-cyan-500/20", icon: Icons.film },
  };

  const config = categoryConfigs[resolvedParams.category.toLowerCase()] || { color: "bg-primary shadow-primary/20", icon: Icons.tag };
  const CategoryIcon = config.icon;

  const categoryName = resolvedParams.category
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-50/30">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <Link
              href="/blog"
              className="btn-premium glassmorphism px-6 py-2.5 text-sm font-bold text-text-secondary hover:text-primary transition-all"
            >
              <Icons.arrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>

          <div className={`inline-flex items-center gap-3 px-6 py-2.5 rounded-full ${config.color} text-white font-black uppercase tracking-widest text-xs mb-10 shadow-xl`}>
            <CategoryIcon className="w-5 h-5" />
            <span>{categoryName}</span>
          </div>

          <h1 className="font-black mb-8 tracking-tighter leading-tight text-slate-900">
            {categoryName} <span className="text-gradient">Hub</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl font-medium leading-relaxed">
            Discover the latest trends, deep dives, and expert perspectives in the world of {categoryName.toLowerCase()}.
          </p>
        </header>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 glassmorphism rounded-[4rem] border-white/40 shadow-2xl">
            <div className="w-24 h-24 neumorphism flex items-center justify-center mx-auto mb-10 text-text-tertiary opacity-50">
              <Icons.tag className="w-10 h-10" />
            </div>
            <h2 className="text-4xl font-black mb-6 text-slate-900">No posts yet</h2>
            <p className="text-xl text-text-secondary mb-12 max-w-md mx-auto font-medium">
              We're still gathering insights for this category. Check back soon for fresh content!
            </p>
            <Link
              href="/blog"
              className="btn-primary"
            >
              Explore Other Categories
              <Icons.arrowRight className="w-5 h-5" />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
