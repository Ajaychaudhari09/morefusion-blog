import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import BlogCard from "@/components/blog/BlogCard";
import { getAllPostsAsync, getCategories, toSlug } from "@/lib/blog";
import { cn } from "@/lib/utils";


export const metadata: Metadata = {
  title: "Blog & Insights | MoreFusion",
  description: "Stay updated with the latest in AI, automated workflows, development, and productivity. Read our high-performance blog posts.",
  alternates: {
    canonical: "https://morefusion.in/blog",
  },
};

interface Props {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogArchive({ searchParams }: Props) {
  const resolvedSearchParams = await searchParams;
  const currentPage = Number(resolvedSearchParams.page) || 1;
  const posts = await getAllPostsAsync();
  const categories = getCategories();

  const POSTS_PER_PAGE = 9;
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const page = Math.min(Math.max(1, currentPage), totalPages || 1);
  const startIndex = (page - 1) * POSTS_PER_PAGE;
  const paginatedPosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);


  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-background-primary relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <div className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs mb-6 px-4 py-2 glassmorphism w-fit rounded-full animate-float">
            <Icons.sparkles className="w-4 h-4" />
            <span>The Fusion Collection</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter leading-none">
            Digital <span className="text-gradient">Chronicles</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-slate-200">
            <div className="flex flex-wrap gap-4">
              <Link
                href="/blog"
                className="btn-premium bg-primary text-white px-8 py-3 rounded-full shadow-lg shadow-primary/20 hover:scale-105 transition-all"
              >
                All Stories
              </Link>
              {categories.map((category) => {
                const categoryMapping: Record<string, string> = {
                  ai: "AI Tools",
                  coding: "Web Dev",
                  film: "Pop Culture",
                  drama: "Pop Culture",
                  health: "Fitness Tech",
                  news: "Tech News",
                  shopping: "Gadgets",
                  general: "General",
                };
                const slug = toSlug(category);
                const display = categoryMapping[slug] || category;

                return (
                  <Link
                    key={category}
                    href={`/blog/${slug}`}
                    className="btn-premium glassmorphism text-text-secondary px-8 py-3 rounded-full hover:text-primary hover:bg-white hover:scale-105 transition-all shadow-sm"
                  >
                    {display}
                  </Link>
                );
              })}
            </div>

            {/* View toggle buttons — suppressHydrationWarning prevents browser-extension fdprocessedid mismatch */}
            <div className="flex items-center gap-3" suppressHydrationWarning>
              <div className="flex glassmorphism p-1.5 rounded-2xl">
                <button
                  suppressHydrationWarning
                  aria-label="Grid view"
                  className="w-10 h-10 flex items-center justify-center text-primary bg-white/50 rounded-xl shadow-sm"
                >
                  <Icons.grid className="w-5 h-5" />
                </button>
                <button
                  suppressHydrationWarning
                  aria-label="List view"
                  className="w-10 h-10 flex items-center justify-center text-text-tertiary hover:text-primary transition-colors"
                >
                  <Icons.list className="w-5 h-5" />
                </button>
              </div>
              <div className="w-px h-8 bg-slate-200/50 mx-2" />
              <button
                suppressHydrationWarning
                aria-label="Filter"
                className="w-12 h-12 glassmorphism flex items-center justify-center text-text-secondary hover:text-primary hover:scale-110 transition-all"
              >
                <Icons.filter className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {paginatedPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        {/* Dynamic Pagination — suppressHydrationWarning prevents browser-extension attribute mismatches */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-12" suppressHydrationWarning>
            {/* Previous Page Link */}
            {page > 1 && (
              <Link
                href={`/blog?page=${page - 1}`}
                aria-label="Previous page"
                className="w-14 h-14 glassmorphism flex items-center justify-center text-text-secondary hover:text-primary hover:scale-110 transition-all"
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
                  href={`/blog?page=${pageNum}`}
                  aria-label={`Page ${pageNum}`}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "w-14 h-14 flex items-center justify-center font-black rounded-2xl transition-all",
                    isCurrent 
                      ? "liquid-morphism text-white shadow-lg shadow-primary/20" 
                      : "glassmorphism text-text-secondary hover:text-primary"
                  )}
                >
                  {pageNum}
                </Link>
              );
            })}

            {/* Next Page Link */}
            {page < totalPages && (
              <Link
                href={`/blog?page=${page + 1}`}
                aria-label="Next page"
                className="w-14 h-14 glassmorphism flex items-center justify-center text-text-secondary hover:text-primary hover:scale-110 transition-all"
              >
                <Icons.arrowRight className="w-6 h-6" />
              </Link>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
