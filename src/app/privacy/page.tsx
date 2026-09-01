import React from "react";
import { Metadata } from "next";
import { GlassCard } from "@/components/ui/MorphicComponents";
import { Icons } from "@/lib/icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | MoreFusion",
  description: "Learn how MoreFusion protects your privacy with client-side local browser processing and zero database storage.",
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
            <Icons.shieldCheck className="w-4 h-4" /> Client-Side Privacy
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Privacy Policy
          </h1>
          <p className="text-xl text-text-secondary font-medium max-w-2xl mx-auto">
            At MoreFusion, we believe your personal data belongs strictly to you. Our tools are designed to process information locally on your device without a database backend.
          </p>
        </header>

        <GlassCard className="p-12 md:p-20 space-y-12 mb-16">
          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">1. Zero Backend / Client-Side Processing</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Unlike traditional web applications, MoreFusion is a static website. All our online tools, converters, calculators, document builders (such as PDF tools or Resume generators), and code formatters execute **entirely within your local web browser**. We do not run backend database servers or process user inputs on remote servers. When you upload a document or paste text, the computation is executed in your device&apos;s memory and never leaves your browser.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">2. Analytics & Performance Monitoring</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              We use standard analytics tools (such as Google Analytics) to monitor website traffic, count total visitors, and understand page performance. These services use anonymous cookies to aggregate statistics (e.g., browser type, referral site, page view counts). No raw text payloads, calculation values, or converted files are tracked, monitored, or sent to these analytics networks.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">3. Google AdSense & Third-Party Advertising</h2>
            <div className="text-slate-600 leading-relaxed text-lg font-medium space-y-4">
              <p>
                To support the development and hosting of these free tools, we serve advertisements using Google AdSense. 
              </p>
              <p>
                Google, as a third-party vendor, uses cookies and advertising identifiers to display personalized or non-personalized advertisements based on your visits to MoreFusion and other websites. These cookies do not access, store, or monitor any text or documents processed inside our tool widgets.
              </p>
              <p>
                You can manage or opt out of personalized advertising at any time by configuring your preferences through Google&apos;s official controls or the advertising industry portals:
              </p>
              <div className="p-6 bg-slate-100 rounded-2xl border border-slate-200 mt-4">
                <p className="font-bold text-slate-800 mb-2">Secure Ad Management Links:</p>
                <ul className="list-none space-y-2 text-base">
                  <li>
                    🔗 <a href="https://myadcenter.google.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">Google My Ad Center (Personalized Ad Controls)</a>
                  </li>
                  <li>
                    🔗 <a href="https://optout.networkadvertising.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">Network Advertising Initiative (NAI) Consumer Opt-Out Portal</a>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">4. Information Security</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Because we do not collect, transmit, or store personal files or data payloads on remote servers, there is no database repository to leak or hack. Your data is protected by industry-standard HTTPS encryption while serving our code assets to your browser. Your local computations are as secure as your own device; we recommend keeping your operating system and web browser up-to-date to prevent local security leaks.
            </p>
          </section>
        </GlassCard>

        <footer className="text-center text-text-tertiary font-bold text-sm space-y-4">
          <p>Last Updated: June 2026 · MoreFusion Digital Solutions</p>
          <div className="flex flex-wrap justify-center gap-6 pt-2">
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/disclaimer" className="hover:text-primary transition-colors">Disclaimer</Link>
            <Link href="/cookie-policy" className="hover:text-primary transition-colors">Cookie Policy</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
