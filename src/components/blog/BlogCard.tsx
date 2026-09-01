"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Icons } from "@/lib/icons";
import { toSlug } from "@/lib/utils";
import type { Post } from "@/lib/blog";

type BlogCardPost = Pick<
  Post,
  "slug" | "title" | "excerpt" | "date" | "category" | "readingTime" | "image"
>;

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

export default function BlogCard({
  post,
  priority,
}: {
  post: BlogCardPost;
  priority?: boolean;
}) {
  const [imgError, setImgError] = useState(false);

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

  const categoryColors: Record<string, string> = {
    ai: "text-primary",
    coding: "text-secondary",
    news: "text-orange-600",
    shopping: "text-pink-600",
    health: "text-emerald-600",
    drama: "text-violet-600",
    film: "text-cyan-600",
  };

  const slug = toSlug(post.category || "");
  const categoryDisplay = categoryMapping[slug] || post.category;
  const categoryColor = categoryColors[slug] || "text-primary";

  return (
    <article className="group relative flex flex-col blog-card-hover p-4 bg-white rounded-[2rem] border border-slate-100 cursor-pointer">
      {/* Absolute clickable overlay covering the entire card */}
      <Link
        href={`/blog/${post.slug}`}
        className="absolute inset-0 z-10 rounded-[2rem]"
        aria-label={`Read article: ${post.title}`}
      />

      <div className="relative z-20 flex flex-col h-full grow pointer-events-none">
        {/* Image / Visual Container */}
        <div className="relative aspect-video w-full mb-6 overflow-hidden rounded-[1.5rem] bg-slate-100">
          {post.image && !imgError ? (
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              quality={75}
              priority={priority}
              loading={priority ? "eager" : "lazy"}
              onError={() => setImgError(true)}
              unoptimized
            />
          ) : (
            <div className="absolute inset-0 bg-linear-to-br from-slate-900 via-slate-800 to-slate-950 flex flex-col items-center justify-center p-6 text-center text-white">
              <Icons.sparkles className="w-8 h-8 text-primary mb-2 opacity-80" />
              <span className="text-xs font-black uppercase tracking-widest text-slate-300">
                {categoryDisplay}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-linear-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Category tag */}
          <div className="absolute top-4 left-4 z-30 pointer-events-auto">
            <Link
              href={post.category ? `/blog/${slug}` : "/blog"}
              className={`glassmorphism px-4 py-1.5 rounded-full text-xs font-bold ${categoryColor} flex items-center gap-1.5 hover:bg-white transition-all`}
            >
              <Icons.tag className="w-3 h-3" />
              {categoryDisplay}
            </Link>
          </div>
        </div>

        {/* Content */}
        <div className="grow px-2 pb-2 flex flex-col pointer-events-none">
          <div className="flex items-center gap-4 text-[10px] font-bold text-text-tertiary uppercase tracking-widest mb-4">
            <div className="flex items-center gap-1">
              <Icons.clock className="w-3 h-3 text-secondary" />
              {post.readingTime || 5} MIN READ
            </div>
            <div className="w-1.5 h-1.5 bg-slate-200 rounded-full" />
            <div>{formatDate(post.date).toUpperCase()}</div>
          </div>

          <h3 className="text-xl md:text-2xl font-black text-text-primary mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </h3>

          <p className="text-sm text-text-secondary leading-relaxed mb-8 line-clamp-2">
            {post.excerpt}
          </p>

          <div className="mt-auto">
            <div className="inline-flex items-center justify-between w-full p-4 glassmorphism rounded-2xl group/btn hover:bg-primary/5 transition-all duration-300">
              <span className="font-bold text-sm text-text-primary group-hover/btn:text-primary transition-colors">
                Read Full Story
              </span>
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white group-hover/btn:scale-110 group-hover/btn:rotate-45 transition-all shadow-lg shadow-primary/30">
                <Icons.arrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
