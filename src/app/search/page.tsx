import React from "react";
import { Icons } from "@/lib/icons";

export default function Search() {
  return (
    <main className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">
            Find <span className="text-gradient">Insights</span>
          </h1>
          <div className="relative max-w-2xl mx-auto">
            <input 
              type="text" 
              placeholder="Search for articles, design systems, tech..."
              className="w-full px-8 py-6 rounded-4xl neumorphism border-none focus:outline-none focus:ring-2 focus:ring-primary/20 text-xl placeholder:text-text-tertiary transition-all"
            />
            <button className="absolute right-4 top-4 p-4 liquid-morphism text-white rounded-2xl shadow-lg hover:scale-110 transition-transform">
              <Icons.search className="w-6 h-6" />
            </button>
          </div>
        </header>

        <section>
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-black/5">
            <h3 className="font-bold text-text-secondary uppercase tracking-widest text-xs">Recommended Topics</h3>
          </div>
          <div className="flex flex-wrap gap-4">
            {["Next.js 15", "Tailwind CSS v4", "Morphism Design", "3D Web", "Performance", "UX Design"].map((tag) => (
              <button key={tag} className="px-6 py-3 rounded-2xl glassmorphism font-bold text-sm hover:text-primary transition-colors flex items-center gap-2">
                {tag}
                <Icons.arrowRight className="w-4 h-4" />
              </button>
            ))}
          </div>
        </section>

        {/* Empty State / Initial View */}
        <section className="mt-32 text-center py-20 border-2 border-dashed border-black/5 rounded-[3rem]">
          <div className="w-20 h-20 neumorphism mx-auto flex items-center justify-center mb-8">
            <Icons.search className="w-10 h-10 text-text-tertiary" />
          </div>
          <h3 className="text-2xl font-bold mb-4">Start Searching</h3>
          <p className="text-text-secondary max-w-sm mx-auto">
            Enter keywords above to browse our collection of futuristic design and tech articles.
          </p>
        </section>
      </div>
    </main>
  );
}
