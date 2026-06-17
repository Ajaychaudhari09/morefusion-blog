import Link from "next/link";
import type { Metadata } from "next";

import BlogCard from "@/components/blog/BlogCard";
import { getCategories, getAllPostsAsync, toSlug } from "@/lib/blog";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";


export const dynamicParams = true;

export async function generateStaticParams() {
  if (process.env.NODE_ENV === "development") {
    return [];
  }
  const categories = getCategories();
  return categories.map((category) => ({ category: toSlug(category) }));
}

interface Props {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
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

export default async function BlogCategoryPage({ params, searchParams }: Props) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const currentPage = Number(resolvedSearchParams.page) || 1;

  const allPosts = await getAllPostsAsync();
  const categoryPosts = allPosts.filter(p => toSlug(p.category) === resolvedParams.category);

  const POSTS_PER_PAGE = 9;
  const totalPages = Math.ceil(categoryPosts.length / POSTS_PER_PAGE);
  const page = Math.min(Math.max(1, currentPage), totalPages || 1);
  const startIndex = (page - 1) * POSTS_PER_PAGE;
  const paginatedPosts = categoryPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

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
  const CategoryIcon = config.icon || Icons.tag;

  const categoryName = resolvedParams.category
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${categoryName} Articles & Guides | MoreFusion`,
    "description": `Discover the latest trends, deep dives, and expert perspectives in the world of ${categoryName.toLowerCase()}.`,
    "url": `https://morefusion.in/blog/${resolvedParams.category}`
  };

  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-background-primary relative overflow-hidden font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="mb-20">
          <div className="flex items-center gap-3 mb-10">
            <Link
              href="/blog"
              className="btn-premium glassmorphism px-6 py-2.5 text-sm font-bold text-text-secondary hover:text-primary transition-all border-slate-200/60 bg-white/50 hover:scale-105 shadow-sm"
            >
              <Icons.arrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>

          <div className={`inline-flex items-center gap-3 px-6 py-2.5 rounded-full ${config.color} text-white font-black uppercase tracking-widest text-xs mb-10 shadow-md`}>
            <CategoryIcon className="w-5 h-5" />
            <span>{categoryName}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black mb-8 tracking-tighter leading-tight text-text-primary">
            {categoryName} <span className="text-gradient">Hub</span>
          </h1>
          <p className="text-xl text-text-tertiary max-w-2xl font-medium leading-relaxed">
            Discover the latest trends, deep dives, and expert perspectives in the world of {categoryName.toLowerCase()}.
          </p>
        </header>

        {paginatedPosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
              {paginatedPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
            
            {/* Dynamic Pagination — suppressHydrationWarning prevents browser-extension attribute mismatches */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-12 mb-20" suppressHydrationWarning>
                {/* Previous Page Link */}
                {page > 1 && (
                  <Link
                    href={`/blog/${resolvedParams.category}?page=${page - 1}`}
                    aria-label="Previous page"
                    className="w-14 h-14 glassmorphism flex items-center justify-center text-text-secondary hover:text-primary hover:scale-110 transition-all border-slate-200/60 bg-white/50"
                  >
                    <Icons.arrowRight className="w-6 h-6 rotate-180" />
                  </Link>
                )}
                
                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                  const isCurrent = pageNum === page;
                  return (
                    <Link
                      key={pageNum}
                      href={`/blog/${resolvedParams.category}?page=${pageNum}`}
                      aria-label={`Page ${pageNum}`}
                      aria-current={isCurrent ? "page" : undefined}
                      className={cn(
                        "w-14 h-14 flex items-center justify-center font-black rounded-2xl transition-all border border-slate-200/60 bg-white/50",
                        isCurrent 
                          ? "liquid-morphism text-white shadow-lg shadow-primary/20" 
                          : "glassmorphism text-text-secondary hover:text-primary border-slate-200/60"
                      )}
                    >
                      {pageNum}
                    </Link>
                  );
                })}

                {/* Next Page Link */}
                {page < totalPages && (
                  <Link
                    href={`/blog/${resolvedParams.category}?page=${page + 1}`}
                    aria-label="Next page"
                    className="w-14 h-14 glassmorphism flex items-center justify-center text-text-secondary hover:text-primary hover:scale-110 transition-all border-slate-200/60 bg-white/50"
                  >
                    <Icons.arrowRight className="w-6 h-6" />
                  </Link>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-32 glassmorphism rounded-[4rem] border-slate-200/60 shadow-2xl bg-white/50">
            <div className="w-24 h-24 neumorphism flex items-center justify-center mx-auto mb-10 text-text-tertiary opacity-50 bg-slate-50 border-slate-200/60 shadow-none">
              <Icons.tag className="w-10 h-10" />
            </div>
            <h2 className="text-4xl font-black mb-6 text-text-primary">No posts yet</h2>
            <p className="text-xl text-text-tertiary mb-12 max-w-md mx-auto font-medium">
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
