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
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://morefusion.in",
  },
};

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  const featuredTools = TOOLS_REGISTRY.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* State-of-the-art Hero */}
      <Hero />

      {/* Tools Preview Section - Reimagined */}
      <section className="section-padding bg-background-secondary relative overflow-hidden">
        <div className="container-max">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-primary-dark font-black uppercase tracking-[0.2em] text-[10px]">Essential Collection</span>
              </div>
              <h2 className="text-5xl md:text-8xl font-black text-slate-950 tracking-tighter leading-[0.9]">
                Powerful <br />
                <span className="text-vibrant">Utilities.</span>
              </h2>
            </div>
            <Link href="/tools" className="group flex items-center gap-4 px-8 py-4 bg-white border border-slate-200 rounded-2xl hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
              <span className="text-lg font-black text-slate-900">See All 25+ Tools</span>
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <Icons.arrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredTools.map((tool, i) => {
              const Icon = Icons[tool.icon as keyof typeof Icons] || Icons.sparkles;
              const isEven = i % 2 === 0;
              return (
                <Link key={i} href={`/tools/${tool.slug}`} className="block h-full">
                  <GlassCard className={cn(
                    "h-full group hover:-translate-y-4 transition-all duration-700 relative overflow-hidden border-white/40",
                    isEven ? "hover:border-primary/30" : "hover:border-secondary/30"
                  )}>
                    {/* Hover Glow */}
                    <div className={cn(
                      "absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700",
                      isEven ? "bg-primary" : "bg-secondary"
                    )} />
                    
                    <div className={cn(
                      "w-16 h-16 flex items-center justify-center rounded-2xl mb-10 transition-all duration-500 shadow-xl shadow-black/5",
                      isEven ? "bg-primary text-white group-hover:scale-110 group-hover:rotate-3" : "bg-slate-900 text-white group-hover:bg-secondary group-hover:scale-110 group-hover:-rotate-3"
                    )}>
                      <Icon className="w-8 h-8" />
                    </div>
                    
                    <h3 className="text-2xl font-black mb-4 text-slate-950 tracking-tight group-hover:translate-x-1 transition-transform">
                      {tool.title}
                    </h3>
                    <p className="text-text-tertiary font-medium text-sm mb-10 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                      {tool.shortDescription}
                    </p>
                    
                    <div className={cn(
                      "flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500",
                      isEven ? "text-primary-dark" : "text-slate-600 group-hover:text-secondary-dark"
                    )}>
                      <span className="w-8 h-[1px] bg-current opacity-30" />
                      Launch Tool
                      <Icons.zap className="w-3.5 h-3.5 animate-pulse" />
                    </div>
                  </GlassCard>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Strategic Info Section */}
      <section className="section-padding border-y border-slate-100 bg-white relative overflow-hidden">
        <div className="container-max">
          <div className="text-center mb-20 space-y-4">
            <span className="text-primary-dark font-black uppercase tracking-[0.3em] text-xs">Core Pillars</span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tighter">Engineered for Your Digital Leverage</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: "Privacy First", 
                desc: "All tools process data locally in your browser. Your sensitive information never touches our servers.",
                icon: <Icons.shieldCheck className="w-10 h-10" />,
                color: "text-primary"
              },
              { 
                title: "AI Workflows", 
                desc: "Integrated with the latest AI standards to help you automate complex digital tasks in seconds.",
                icon: <Icons.cpu className="w-10 h-10" />,
                color: "text-secondary"
              },
              { 
                title: "Zero Cost", 
                desc: "No subscriptions, no hidden fees, and no intrusive ads. Just pure productivity for creators.",
                icon: <Icons.sparkles className="w-10 h-10" />,
                color: "text-accent"
              }
            ].map((feature, i) => (
              <div key={i} className="space-y-6 group">
                <div className={cn(feature.color, "group-hover:scale-110 transition-transform duration-500")}>{feature.icon}</div>
                <h3 className="text-2xl font-black text-slate-950">{feature.title}</h3>
                <p className="text-text-secondary font-medium leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Technical Content for SEO & User Value */}
      <section className="section-padding bg-white relative overflow-hidden border-b border-slate-100">
        <div className="container-max">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-6">
              <span className="text-secondary-dark font-black uppercase tracking-[0.3em] text-xs">Core Mission</span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tighter leading-[1.0]">
                Merging Advanced Artificial Intelligence with Modern Engineering.
              </h2>
            </div>
            
            <div className="prose prose-xl prose-slate max-w-none text-text-secondary space-y-8 font-medium leading-relaxed">
              <p>
                Welcome to <strong>MoreFusion</strong>, the premier hub for developers, creators, and productivity enthusiasts seeking to master the frontier of artificial intelligence. In an era dominated by rapid digital transformation, we bridge the gap between complex engineering concepts and practical daily applications. Whether you are looking to streamline your coding process, deploy highly optimized web architectures, or build autonomous agents, our deep technical insights are written to provide unparalleled clarity.
              </p>
              
              <p>
                Our platform hosts a suite of state-of-the-art browser-based developer utilities and converters. Because we prioritize performance and user privacy above all else, all tools run entirely client-side. This means your data never leaves your machine, ensuring a secure environment to process logs, build professional resumes, format complex JSON payloads, or generate cryptographically secure passwords.
              </p>

              <h3 className="text-2xl font-black text-slate-950 pt-4">Why Follow the MoreFusion Tech Blog?</h3>
              
              <p>
                Staying competitive in modern software development requires continuous learning. The MoreFusion blog is carefully curated by expert engineers to cover critical domains:
              </p>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 list-none pl-0">
                <li className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h3 className="font-black text-slate-950 flex items-center gap-2">
                    <Icons.zap className="w-5 h-5 text-primary" />
                    AI Tooling & Automation
                  </h3>
                  <p className="text-sm">Master automated workflows, custom prompt engineering, and the integration of open-source LLMs into your personal and professional stack.</p>
                </li>
                <li className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h3 className="font-black text-slate-950 flex items-center gap-2">
                    <Icons.cpu className="w-5 h-5 text-secondary" />
                    High-Performance Coding
                  </h3>
                  <p className="text-sm">Dive deep into Next.js, modern React practices, clean Tailwind configurations, and performance optimization techniques for production-ready apps.</p>
                </li>
                <li className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h3 className="font-black text-slate-950 flex items-center gap-2">
                    <Icons.shieldCheck className="w-5 h-5 text-success" />
                    Privacy & Secure Standards
                  </h3>
                  <p className="text-sm">Learn best practices in cybersecurity, safe local data handling, client-side encryption, and clean database interactions.</p>
                </li>
                <li className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <h3 className="font-black text-slate-950 flex items-center gap-2">
                    <Icons.sparkles className="w-5 h-5 text-accent" />
                    Productivity Hacks
                  </h3>
                  <p className="text-sm">Unlock maximum leverage with customized keyboard layouts, terminal workflows, and automated script setups to bypass repetitive tasks.</p>
                </li>
              </ul>

              <div className="not-prose mt-16 p-8 md:p-12 rounded-[2.5rem] bg-slate-50/80 border border-slate-100 shadow-xs flex flex-col md:flex-row gap-10 items-center">
                <div className="relative w-40 h-40 md:w-48 md:h-48 shrink-0 rounded-[2rem] overflow-hidden border-4 border-white shadow-lg">
                  <Image
                    src="/assets/founder.jpg"
                    alt="Ajay Chaudhari - Founder of MoreFusion"
                    fill
                    sizes="(max-width: 768px) 160px, 192px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-black uppercase tracking-widest text-primary-dark">Meet the Founder</span>
                    <h3 className="text-2xl md:text-3xl font-black text-slate-950">Ajay Chaudhari</h3>
                    <p className="text-sm font-bold text-text-tertiary">Lead Engineer & Creator of MoreFusion</p>
                  </div>
                  
                  <p className="text-base text-text-secondary leading-relaxed font-medium">
                    Dedicated to building modern, privacy-first web utilities and sharing expert technical insights to help developers and creators scale their digital workflows.
                  </p>

                  <div className="pt-2">
                    <Link
                      href="https://instagram.com/ajaychaudhari09"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-sm hover:text-primary hover:border-primary hover:scale-105 transition-all shadow-xs"
                    >
                      <Icons.instagram className="w-4 h-4 text-pink-600 animate-pulse" />
                      @ajaychaudhari09
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Insights Section - Fixed Visibility */}
      <section className="section-padding bg-slate-50 border-t border-slate-100">
        <div className="container-max">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="space-y-4">
              <span className="text-primary-dark font-black uppercase tracking-[0.3em] text-xs">Deep Dives</span>
              <h2 className="text-4xl md:text-7xl font-black text-slate-950 tracking-tighter">Tech Insights</h2>
              <p className="text-lg md:text-xl text-text-tertiary font-bold">Latest Articles & Reviews</p>
            </div>
            <Link href="/blog" className="text-lg font-black text-slate-900 flex items-center gap-2 hover:gap-4 transition-all group">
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

      {/* Professional Newsletter Section - Maximum Impact */}
      <section className="section-padding relative overflow-hidden bg-slate-950 text-white md:rounded-[4rem] mx-0 md:mx-6 mb-12 shadow-2xl shadow-primary/20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/30 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4 animate-glow pointer-events-none select-none" aria-hidden="true" style={{willChange: 'opacity'}} />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4 pointer-events-none select-none" aria-hidden="true" />
        
        <div className="container-max relative z-10">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10 text-center lg:text-left">
              <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white font-black text-xs uppercase tracking-[0.3em]">
                <Icons.mail className="w-4 h-4" /> Weekly Deep Dives
              </div>
              <h2 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.85]">
                Stay ahead of <br />
                <span className="text-vibrant">The Curve.</span>
              </h2>
              <p className="text-xl md:text-2xl text-white/80 font-medium leading-relaxed">
                Join 100k+ creators receiving weekly deep dives into <span className="text-white font-bold">AI tools</span>, 
                <span className="text-white font-bold">automated workflows</span>, and <span className="text-white font-bold">professional growth strategies</span>.
              </p>
            </div>
            
            <div className="glass-dark p-10 md:p-16 rounded-[3rem] border-white/10 shadow-2xl relative">
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-secondary rounded-3xl flex items-center justify-center rotate-12 shadow-2xl shadow-secondary/40 hidden md:flex">
                <Icons.zap className="w-10 h-10 text-white" />
              </div>
              <NewsletterForm className="scale-100" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - Minimalist & Bold */}
      <section className="section-padding bg-white text-center pt-0">
        <div className="container-max">
          <div className="bg-slate-50 border border-slate-100 p-12 md:p-32 rounded-[3rem] md:rounded-[5rem] space-y-12 relative overflow-hidden group">
            <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <h2 className="text-5xl md:text-8xl font-black text-slate-950 tracking-tighter">Ready to Scale?</h2>
            <p className="text-xl md:text-2xl text-text-secondary font-medium max-w-2xl mx-auto leading-relaxed">
              Access the entire suite of 25+ professional tools instantly. 
              Always free. Always private. Always yours.
            </p>
            <div className="flex justify-center pt-6">
              <Link
                href="/tools"
                className="relative group h-20 px-16 text-xl rounded-3xl flex items-center justify-center font-black text-white overflow-hidden transition-all duration-300 active:scale-95 shadow-2xl shadow-primary/30"
              >
                <div className="absolute inset-0 bg-linear-to-br from-primary via-primary/80 to-accent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity" />
                <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-md">
                  Launch All Tools <Icons.zap className="w-6 h-6 ml-2 group-hover:scale-125 transition-transform" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}
