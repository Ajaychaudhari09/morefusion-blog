import React from "react";
import { Metadata } from "next";
import { GlassCard } from "@/components/ui/MorphicComponents";
import { Icons } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Privacy Policy | MoreFusion",
  description: "Learn how MoreFusion protects your data with client-side processing and zero-tracking policy.",
  alternates: {
    canonical: "https://morefusion.in/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-50/30">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-primary font-black text-xs uppercase tracking-widest">
            <Icons.shieldCheck className="w-4 h-4" /> Secure & Private
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Privacy Policy
          </h1>
          <p className="text-xl text-text-secondary font-medium max-w-2xl mx-auto">
            At MoreFusion, we believe your data belongs to you. Our tools are built with a "Privacy-First" architecture.
          </p>
        </header>

        <GlassCard className="p-12 md:p-20 space-y-12 mb-16">
          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">1. Client-Side Processing</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Unlike traditional web tools, MoreFusion executes almost all logic directly in your browser. When you use our calculators, formatters, or generators, your input data never leaves your device. We do not transmit, store, or see the data you process.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">2. No Tracking & No Cookies</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              We do not use intrusive tracking cookies, third-party analytics (like Google Analytics), or any tools that identify you personally. Your visit to MoreFusion is anonymous by default.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">3. Data Security</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Because we don't store your data, there is no risk of your information being leaked from our servers. We use industry-standard HTTPS encryption to serve our website securely.
            </p>
          </section>

          <section className="space-y-6 border-t border-slate-100 pt-12">
            <h2 className="text-3xl font-black text-slate-900">4. AdSense & Third Parties</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              To keep our tools free, we may display Google AdSense advertisements. Google may use cookies to serve ads based on your prior visits to this or other websites. You can opt-out of personalized advertising by visiting Google Ad Settings.
            </p>
          </section>
        </GlassCard>

        <footer className="text-center text-text-tertiary font-bold text-sm">
          Last Updated: May 2026 • MoreFusion Digital Solutions
        </footer>
      </div>
    </main>
  );
}
