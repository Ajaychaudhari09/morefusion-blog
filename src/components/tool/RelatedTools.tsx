import React from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { getToolBySlug } from "@/lib/tools";

export default function RelatedTools({ toolSlugs }: { toolSlugs: string[] }) {
  const tools = toolSlugs.map(slug => getToolBySlug(slug)).filter(Boolean);

  if (tools.length === 0) return null;

  return (
    <section className="mt-32 pt-20 border-t border-slate-200">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-3xl font-black text-slate-900">Explore Related Tools</h2>
        <Link href="/tools" className="text-primary font-bold hover:underline flex items-center gap-2">
          View all tools <Icons.arrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tools.map((tool) => {
          if (!tool) return null;
          const Icon = Icons[tool.icon as keyof typeof Icons] || Icons.sparkles;
          
          return (
            <Link 
              key={tool.slug} 
              href={`/tools/${tool.slug}`}
              className="group p-6 bg-white border border-slate-100 rounded-3xl hover:border-primary/20 hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 bg-slate-50 text-slate-400 group-hover:bg-primary/10 group-hover:text-primary flex items-center justify-center rounded-2xl mb-6 transition-colors">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-black text-slate-900 group-hover:text-primary transition-colors mb-2">{tool.title.split('-')[0].trim()}</h3>
              <p className="text-sm text-text-tertiary line-clamp-2">{tool.shortDescription}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
