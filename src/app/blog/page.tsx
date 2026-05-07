import Link from "next/link";
import { Icons } from "@/lib/icons";
import BlogCard from "@/components/blog/BlogCard";
import { getAllPostsAsync, getCategories, toSlug } from "@/lib/blog";

export default async function BlogArchive() {
  const posts = await getAllPostsAsync();
  const categories = getCategories(); // Categories can remain sync from local for now, or we can make it async too

  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-background-primary relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 animate-morph" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] -z-10 animate-morph [animation-delay:2s]" />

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
                  general: "General"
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
            
            <div className="flex items-center gap-3">
              <div className="flex glassmorphism p-1.5 rounded-2xl">
                <button className="w-10 h-10 flex items-center justify-center text-primary bg-white/50 rounded-xl shadow-sm">
                  <Icons.grid className="w-5 h-5" />
                </button>
                <button className="w-10 h-10 flex items-center justify-center text-text-tertiary hover:text-primary transition-colors">
                  <Icons.list className="w-5 h-5" />
                </button>
              </div>
              <div className="w-px h-8 bg-slate-200/50 mx-2" />
              <button className="w-12 h-12 glassmorphism flex items-center justify-center text-text-secondary hover:text-primary hover:scale-110 transition-all">
                <Icons.filter className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-20">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4">
          <button className="w-14 h-14 liquid-morphism flex items-center justify-center font-black text-white shadow-lg shadow-primary/20">1</button>
          <button className="w-14 h-14 glassmorphism flex items-center justify-center font-black text-text-secondary hover:text-primary transition-all">2</button>
          <button className="w-14 h-14 glassmorphism flex items-center justify-center font-black text-text-secondary hover:text-primary transition-all">3</button>
          <div className="w-8 h-px bg-slate-200/50 mx-2" />
          <button className="w-14 h-14 glassmorphism flex items-center justify-center text-text-secondary hover:text-primary hover:scale-110 transition-all">
            <Icons.arrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </main>
  );
}
