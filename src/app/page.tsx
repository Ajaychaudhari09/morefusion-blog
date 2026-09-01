import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Icons } from "@/lib/icons";
import Hero from "@/components/landing/Hero";
import { getAllPosts } from "@/lib/blog";
import { GlassCard } from "@/components/ui/MorphicComponents";
import BlogCard from "@/components/blog/BlogCard";
import { TOOLS_REGISTRY } from "@/lib/tools";
import NewsletterForm from "@/components/features/NewsletterForm";
import FounderAvatar from "@/components/shared/FounderAvatar";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "MoreFusion | Free Developer Tools & Practical Technical Insights",
  description:
    "Explore 25+ free browser-native developer tools, calculators, formatters, and technical guides. Built for privacy, speed, and efficiency.",
  alternates: {
    canonical: "https://morefusion.in",
  },
  openGraph: {
    title: "MoreFusion | Developer Tools & Technical Insights",
    description:
      "Explore 25+ free browser-native developer tools, calculators, formatters, and technical guides.",
    url: "https://morefusion.in",
  },
};

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  const featuredTools = TOOLS_REGISTRY.slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50/30">
      {/* Hero Section */}
      <Hero />

      {/* Tools Section */}
      <section className="section-padding bg-slate-50/80 relative overflow-hidden border-t border-slate-100">
        <div className="container-max">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-primary-dark font-black uppercase tracking-[0.2em] text-[10px]">
                  Utility Hub
                </span>
              </div>
              <h2 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tighter leading-[0.9]">
                Featured <br />
                <span className="text-vibrant">Browser Tools.</span>
              </h2>
            </div>
            <Link
              href="/tools"
              className="group flex items-center gap-4 px-8 py-4 bg-white border border-slate-200 rounded-2xl hover:border-primary/30 hover:shadow-xl transition-all duration-300"
            >
              <span className="text-lg font-black text-slate-900">
                Explore 25+ Tools
              </span>
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <Icons.arrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredTools.map((tool, i) => {
              const Icon =
                Icons[tool.icon as keyof typeof Icons] || Icons.sparkles;
              const isEven = i % 2 === 0;
              return (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="block h-full"
                >
                  <GlassCard
                    className={cn(
                      "h-full group hover:-translate-y-2 transition-all duration-500 relative overflow-hidden border-slate-200/80 bg-white p-8 space-y-6 flex flex-col justify-between",
                      isEven ? "hover:border-primary/40" : "hover:border-secondary/40"
                    )}
                  >
                    <div>
                      <div className="flex items-start justify-between mb-6">
                        <div
                          className={cn(
                            "w-14 h-14 flex items-center justify-center rounded-2xl transition-all duration-500 shadow-md",
                            isEven
                              ? "bg-primary text-white"
                              : "bg-slate-900 text-white group-hover:bg-secondary"
                          )}
                        >
                          <Icon className="w-7 h-7" />
                        </div>
                        <span
                          className={cn(
                            "text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md",
                            tool.processingLocation === "server"
                              ? "bg-purple-50 text-purple-700 border border-purple-200"
                              : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          )}
                        >
                          {tool.processingLocation === "server"
                            ? "🤖 AI Server"
                            : "⚡ 100% Local"}
                        </span>
                      </div>

                      <h3 className="text-2xl font-black text-slate-950 tracking-tight mb-2 group-hover:text-primary transition-colors">
                        {tool.title}
                      </h3>
                      <p className="text-text-tertiary font-medium text-sm leading-relaxed">
                        {tool.shortDescription}
                      </p>
                    </div>

                    <div
                      className={cn(
                        "flex items-center gap-2 text-xs font-black uppercase tracking-widest pt-4 border-t border-slate-100",
                        isEven ? "text-primary" : "text-slate-700"
                      )}
                    >
                      <span>Launch Tool</span>
                      <Icons.arrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </GlassCard>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Ecosystem Preview Section */}
      <section className="section-padding bg-white border-y border-slate-100 relative overflow-hidden">
        <div className="container-max">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="space-y-4">
              <span className="text-secondary-dark font-black uppercase tracking-[0.3em] text-xs">
                Original Software
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tighter">
                MoreFusion Projects &amp; Ecosystem
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-lg font-black text-slate-900 flex items-center gap-2 hover:gap-4 transition-all group"
            >
              View Ecosystem <Icons.arrowRight className="w-6 h-6 text-primary group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 rounded-[2.5rem] bg-linear-to-br from-slate-900 to-slate-950 text-white space-y-6 shadow-xl relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl bg-blue-600/30 border border-blue-500/30 text-blue-400 flex items-center justify-center">
                <Icons.palette className="w-7 h-7" />
              </div>
              <div className="flex items-center gap-3">
                <h3 className="text-3xl font-black">FusionDraw</h3>
                <span className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-black uppercase tracking-widest rounded-full">
                  Active Dev
                </span>
              </div>
              <p className="text-slate-300 font-medium text-base leading-relaxed">
                A digital painting &amp; illustration suite for comic creators and webtoon artists. Engineered for high performance with custom continuous canvas scrolling.
              </p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-black text-blue-400 hover:text-blue-300 pt-2"
              >
                Learn More <Icons.arrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-linear-to-br from-purple-950 to-slate-950 text-white space-y-6 shadow-xl relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl bg-purple-600/30 border border-purple-500/30 text-purple-400 flex items-center justify-center">
                <Icons.sparkles className="w-7 h-7" />
              </div>
              <div className="flex items-center gap-3">
                <h3 className="text-3xl font-black">FusionToon</h3>
                <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 text-purple-300 text-[10px] font-black uppercase tracking-widest rounded-full">
                  Beta
                </span>
              </div>
              <p className="text-slate-300 font-medium text-base leading-relaxed">
                AI-assisted storyboarding, paneling, and vertical scroll layout engine that converts creator scripts into scrollable webtoon drafts.
              </p>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-black text-purple-400 hover:text-purple-300 pt-2"
              >
                Learn More <Icons.arrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Founder & Mission Section */}
      <section className="section-padding bg-slate-50/50 border-b border-slate-100">
        <div className="container-max">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="p-8 md:p-12 rounded-[2.5rem] bg-white border border-slate-200/80 shadow-lg flex flex-col md:flex-row gap-10 items-center">
              <FounderAvatar
                sizeClassName="w-40 h-40 md:w-48 md:h-48"
              />
              <div className="space-y-4 text-center md:text-left">
                <div className="space-y-1">
                  <span className="text-xs font-black uppercase tracking-widest text-primary-dark">
                    Platform Architect
                  </span>
                  <h3 className="text-2xl md:text-3xl font-black text-slate-950">
                    Ajay Chaudhari
                  </h3>
                  <p className="text-sm font-bold text-text-tertiary">
                    Lead Engineer &amp; Founder
                  </p>
                </div>

                <p className="text-base text-text-secondary leading-relaxed font-medium">
                  Building privacy-first browser utilities and technical insights to help 
                  developers and creators streamline daily digital workflows.
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                  <Link
                    href="https://github.com/Ajaychaudhari09"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-all shadow-xs"
                  >
                    <Icons.github className="w-3.5 h-3.5" />
                    GitHub
                  </Link>
                  <Link
                    href="https://instagram.com/ajaychaudhari09"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-pink-50 border border-pink-200 text-pink-700 font-bold text-xs hover:bg-pink-100 transition-all"
                  >
                    <Icons.instagram className="w-3.5 h-3.5" />
                    Instagram
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Insights Section */}
      <section className="section-padding bg-white border-b border-slate-100">
        <div className="container-max">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="space-y-4">
              <span className="text-primary-dark font-black uppercase tracking-[0.3em] text-xs">
                Technical Articles
              </span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tighter">
                Latest Insights
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-lg font-black text-slate-900 flex items-center gap-2 hover:gap-4 transition-all group"
            >
              Explore All Articles <Icons.arrowRight className="w-6 h-6 text-primary group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <BlogCard key={post.slug} post={post} priority={idx === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding relative overflow-hidden bg-slate-950 text-white md:rounded-[4rem] mx-0 md:mx-6 mb-12 shadow-2xl">
        <div className="container-max relative z-10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white font-black text-xs uppercase tracking-[0.3em]">
                <Icons.mail className="w-4 h-4" /> Weekly Tech Digest
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.88]">
                Stay Ahead in <br />
                <span className="text-vibrant">Modern Tech.</span>
              </h2>
              <p className="text-xl text-white/80 font-medium leading-relaxed">
                Subscribe for practical deep dives into developer tools, web architecture standards, and creator productivity workflows.
              </p>
            </div>

            <div className="glass-dark p-10 md:p-14 rounded-[3rem] border-white/10 shadow-2xl">
              <NewsletterForm className="scale-100" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-slate-50/50 text-center pt-0">
        <div className="container-max">
          <div className="bg-white border border-slate-200/80 p-12 md:p-24 rounded-[3rem] space-y-8 shadow-xl">
            <h2 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tighter">
              Ready to Upgrade Your Workflow?
            </h2>
            <p className="text-xl text-text-secondary font-medium max-w-2xl mx-auto leading-relaxed">
              Access 25+ browser-native utilities instantly. Fast, free, and private by design.
            </p>
            <div className="flex justify-center pt-4">
              <Link
                href="/tools"
                className="px-12 py-5 text-lg rounded-2xl font-black text-white bg-linear-to-r from-primary to-accent hover:opacity-95 transition-all shadow-xl"
              >
                Launch Tools Directory
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
