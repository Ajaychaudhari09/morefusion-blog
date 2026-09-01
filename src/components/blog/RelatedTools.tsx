import React from 'react';
import Link from 'next/link';
import { TOOLS_REGISTRY, Tool } from '@/lib/tools';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icons } from '@/lib/icons';
import { ArrowRight } from 'lucide-react';

interface RelatedToolsProps {
  category: string;
  tags?: string[];
  maxTools?: number;
}

export function RelatedTools({ category, tags = [], maxTools = 3 }: RelatedToolsProps) {
  // Find related tools based on category match or shared tags
  const relatedTools = TOOLS_REGISTRY.filter(tool => {
    const categoryMatch = tool.category.toLowerCase() === category.toLowerCase();
    const tagMatch = tags.some(tag => tool.tags.includes(tag.toLowerCase()));
    return categoryMatch || tagMatch;
  })
    .slice(0, maxTools);

  if (relatedTools.length === 0) return null;

  return (
    <section className="my-12 p-8 bg-linear-to-br from-slate-50 to-blue-50/30 rounded-3xl border border-blue-100/50 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-slate-900">Try Our Related Tools</h3>
        <Link 
          href="/tools" 
          className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 transition-all hover:gap-2"
        >
          View all tools <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedTools.map((tool) => {
          // Dynamic icon resolution from registry
          const IconComponent = (Icons as any)[tool.icon] || Icons.tool;
          
          return (
            <Link key={tool.slug} href={`/tools/${tool.slug}`} className="group">
              <Card className="h-full border-slate-200/60 hover:border-blue-400/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white">
                <CardHeader className="pb-3">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">{tool.title}</CardTitle>
                  <CardDescription className="line-clamp-2 text-slate-500 text-sm mt-1">
                    {tool.shortDescription}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-none font-normal">
                    {tool.category}
                  </Badge>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
