import React from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { GlassCard } from "@/components/ui/MorphicComponents";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-32 px-6 overflow-hidden">
      {/* Background Glows - opacity only, no filter animation to prevent CLS */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/4 -z-10 animate-glow pointer-events-none select-none" aria-hidden="true" style={{willChange: 'opacity'}} />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/4 -z-10 pointer-events-none select-none" aria-hidden="true" />

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div className="space-y-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-slate-900 text-white font-black text-xs tracking-widest uppercase animate-fade-in">
              <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
              Empowering 100k+ Digital Creators
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-slate-950 animate-fade-in">
              MoreFusion <br />
              <span className="text-vibrant">Advanced AI</span> <br />
              & Tech Blog.
            </h1>

            <p className="text-xl md:text-2xl text-text-secondary font-bold leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Explore the latest in advanced AI tools, automated workflows, productivity hacks, and modern coding practices. A high-performance, blog-first experience for creators.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6">
              <Link
                href="/tools"
                className="relative group min-w-[240px] h-16 text-lg rounded-2xl flex items-center justify-center font-black text-white overflow-hidden transition-all duration-300 active:scale-95 shadow-md"
              >
                <div className="absolute inset-0 bg-linear-to-br from-primary via-primary/80 to-accent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-20 transition-opacity" />
                <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-md">
                  Launch Platform <Icons.zap className="w-5 h-5" />
                </span>
              </Link>
              <Link href="/blog" className="px-8 py-4 font-black text-slate-900 border-2 border-slate-900 rounded-2xl hover:bg-slate-900 hover:text-white transition-all active:scale-95">
                Read Insights
              </Link>
            </div>
          </div>

          {/* Visual Side (Interactive Floating UI) */}
          <div className="relative hidden lg:block">
            <div className="relative z-10 animate-float" style={{willChange: 'transform'}}>
              <GlassCard className="w-[400px] p-10 vibrant">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Icons.sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="h-2 w-24 bg-slate-200 rounded-full mb-2" />
                      <div className="h-2 w-16 bg-slate-100 rounded-full" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 w-full bg-slate-100 rounded-full" />
                    <div className="h-2 w-[80%] bg-slate-100 rounded-full" />
                    <div className="h-2 w-[90%] bg-slate-100 rounded-full" />
                  </div>
                  <div className="h-10 w-full bg-primary/5 rounded-xl border border-primary/10 flex items-center justify-center text-primary font-black text-xs uppercase tracking-widest">
                    Generating Magic...
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-12 -right-12 animate-float [animation-delay:1s]" style={{willChange: 'transform'}}>
              <GlassCard className="p-6 rounded-3xl">
                <Icons.trendingUp className="w-8 h-8 text-secondary" />
              </GlassCard>
            </div>
            
            <div className="absolute -bottom-12 -left-12 animate-float [animation-delay:2s]" style={{willChange: 'transform'}}>
              <GlassCard className="p-6 rounded-3xl">
                <Icons.shieldCheck className="w-8 h-8 text-success" />
              </GlassCard>
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full liquid-morphism opacity-5 -z-10 blur-3xl pointer-events-none select-none" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
