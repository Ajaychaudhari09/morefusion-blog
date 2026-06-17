import React from "react";
import { Metadata } from "next";
import { GlassCard } from "@/components/ui/MorphicComponents";
import { Icons } from "@/lib/icons";
import Link from "next/link";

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
            <h2 className="text-3xl font-black text-slate-900">2. Cookies & Analytics</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              We use standard cookies and performance monitoring tools (such as Google Analytics) to understand how visitors interact with our website. This data helps us improve site performance and user experience. All analytics data is aggregated and processed anonymously.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">3. Data Security</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Because we don't store your data, there is no risk of your information being leaked from our servers. We use industry-standard HTTPS encryption to serve our website securely.
            </p>
          </section>

          <section className="space-y-6 border-t border-slate-100 pt-12">
            <h2 className="text-3xl font-black text-slate-900">4. Google AdSense & Advertising Policy</h2>
            <div className="text-slate-600 leading-relaxed text-lg font-medium space-y-4">
              <p>
                To keep our tools free, we use Google AdSense to serve advertisements on our platform. Google, as a third-party vendor, uses cookies to serve ads on our site.
              </p>
              <p>
                Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visits to our site and/or other sites on the Internet.
              </p>
              <p>
                Users may opt out of personalized advertising by visiting <a href="https://settings.google.com/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">Google Ads Settings</a>. Alternatively, users can opt out of a third-party vendor's use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">www.aboutads.info</a>.
              </p>
            </div>
          </section>
        </GlassCard>

        <footer className="text-center text-text-tertiary font-bold text-sm space-y-4">
          <p>Last Updated: June 2026 · MoreFusion Digital Solutions</p>
          <div className="flex flex-wrap justify-center gap-6 pt-2">
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/disclaimer" className="hover:text-primary transition-colors">Disclaimer</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
