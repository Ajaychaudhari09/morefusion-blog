import React from "react";
import { Metadata } from "next";
import { GlassCard } from "@/components/ui/MorphicComponents";
import { Icons } from "@/lib/icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer | MoreFusion Tools",
  description: "Read the MoreFusion disclaimer regarding local browser calculation accuracy and privacy policies.",
  alternates: {
    canonical: "https://morefusion.in/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-50/30">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-primary font-black text-xs uppercase tracking-widest">
            <Icons.info className="w-4 h-4" /> Legal & Disclosures
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Disclaimer
          </h1>
          <p className="text-xl text-text-secondary font-medium max-w-2xl mx-auto">
            Please read this disclaimer carefully before using the tools and content provided on MoreFusion.
          </p>
        </header>

        <GlassCard className="p-12 md:p-20 space-y-12 mb-16">
          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">1. Accuracy of Calculations</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              All tools, converters, calculators, and builders provided on MoreFusion run entirely client-side on your local web browser. While we make every effort to verify calculation logic and script security, all tools are provided for informational and educational purposes only. Results should not be relied upon for critical financial, career, legal, or health decisions. Users must verify all calculations independently.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">2. No Warranty / "As Is" Basis</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              MoreFusion provides all utilities, blogs, and resources on an "as is" and "as available" basis without warranties or representations of any kind, whether express or implied. We do not warrant that the website or its local browser execution will be uninterrupted, error-free, or fully compatible with all legacy browsers.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">3. Local Data Privacy</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              We respect your privacy. MoreFusion is designed to run computations entirely inside your local browser memory. No text payloads, resume drafts, database credentials, or passwords enter our remote servers. However, you are solely responsible for securing your own device, system cache, and clipboard data from local security leaks or unauthorized access.
            </p>
          </section>

          <section className="space-y-6 border-t border-slate-100 pt-12">
            <h2 className="text-3xl font-black text-slate-900">4. Advertising & Sponsorship Disclosure</h2>
            <div className="text-slate-600 leading-relaxed text-lg font-medium space-y-4">
              <p>
                To support the development and hosting of these free tools, MoreFusion participates in third-party advertising programs, including Google AdSense. 
              </p>
              <p>
                As a third-party vendor, Google uses cookies to serve targeted advertisements on our platform. Users can opt out of personalized ads at any time by configuring their browser security options or by visiting the <a href="https://settings.google.com/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">Google Ads Settings</a> page.
              </p>
            </div>
          </section>
        </GlassCard>

        <footer className="text-center text-text-tertiary font-bold text-sm space-y-4">
          <p>Last Updated: June 2026 · MoreFusion Digital Solutions</p>
          <div className="flex flex-wrap justify-center gap-6 pt-2">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
