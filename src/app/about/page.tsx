import React from "react";
import { Metadata } from "next";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import { Icons } from "@/lib/icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About MoreFusion | Reimagining Digital Utilities",
  description: "MoreFusion is a collection of high-fidelity, privacy-focused web tools designed for the modern creator.",
  alternates: {
    canonical: "https://morefusion.in/about",
  },
};

export default function AboutPage() {
  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-50/30 overflow-hidden">
      <div className="max-w-6xl mx-auto relative">
        {/* Animated Background Elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute top-1/2 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] animate-pulse delay-700" />

        <header className="text-center mb-32 space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-6 py-2 liquid-morphism rounded-full text-white font-black text-xs uppercase tracking-[0.3em] shadow-xl shadow-primary/20">
            Our Mission
          </div>
          <h1 className="text-6xl md:text-9xl font-black text-slate-900 tracking-tighter leading-[0.85]">
            Utilities <br /> <span className="text-vibrant">Redefined.</span>
          </h1>
          <p className="text-2xl text-text-secondary font-medium max-w-3xl mx-auto leading-relaxed">
            MoreFusion was born out of a simple frustration: web tools are often cluttered, slow, and invasive. We're building a faster, more beautiful, and private alternative.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10 mb-32">
          <GlassCard className="p-16 space-y-8 border-primary/20">
            <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
              <Icons.zap className="w-8 h-8" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">The Vision</h2>
            <p className="text-slate-600 text-lg font-medium leading-relaxed">
              We believe that digital utilities should be as premium as the apps they support. MoreFusion combines high-fidelity design with functional excellence, providing tools that are a joy to use.
            </p>
          </GlassCard>

          <GlassCard className="p-16 space-y-8 border-secondary/20">
            <div className="w-16 h-16 rounded-3xl bg-secondary/10 flex items-center justify-center text-secondary shadow-inner">
              <Icons.shieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Privacy First</h2>
            <p className="text-slate-600 text-lg font-medium leading-relaxed">
              Your data is yours alone. By leveraging modern browser capabilities, we process your information locally. No accounts, no databases, no leaks.
            </p>
          </GlassCard>
        </div>

        <section className="bg-slate-950 text-white rounded-[4rem] p-16 md:p-24 relative overflow-hidden mb-32">
          <div className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-accent/20 opacity-50" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-16">
            <div className="space-y-6 max-w-xl">
              <h2 className="text-5xl font-black tracking-tighter">Join the Fusion.</h2>
              <p className="text-xl text-slate-400 font-medium">
                MoreFusion is an evolving ecosystem. We're constantly adding new tools, deep-dive articles, and performance optimizations.
              </p>
              <div className="flex flex-wrap gap-4 pt-6">
                <Link href="/tools">
                  <LiquidButton className="h-16 px-10 rounded-2xl text-lg">
                    Explore Tools
                  </LiquidButton>
                </Link>
                <Link href="/contact">
                  <span className="inline-flex h-16 px-10 rounded-2xl text-lg font-black bg-white/10 hover:bg-white/20 transition-all border border-white/10 items-center">
                    Get in Touch
                  </span>
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Active Tools", val: "25+" },
                { label: "Daily Users", val: "5k+" },
                { label: "Load Time", val: "0.2s" },
                { label: "Privacy Score", val: "100%" },
              ].map((stat, i) => (
                <div key={i} className="p-8 glass rounded-3xl text-center">
                  <p className="text-4xl font-black text-primary mb-1">{stat.val}</p>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
