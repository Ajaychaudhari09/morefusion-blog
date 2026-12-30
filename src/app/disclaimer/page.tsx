import React from "react";
import { Metadata } from "next";
import { GlassCard } from "@/components/ui/MorphicComponents";
import { Icons } from "@/lib/icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer | MoreFusion Tools",
  description: "Read the MoreFusion disclaimer regarding local browser computations, client-side execution, and advertising parameters.",
  alternates: {
    canonical: "https://morefusion.in/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <main className="information-surface pt-40 pb-24 px-6 min-h-screen bg-slate-50/30">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-primary font-black text-xs uppercase tracking-widest">
            <Icons.info className="w-4 h-4" /> Legal Disclosures
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Disclaimer
          </h1>
          <p className="text-xl text-text-secondary font-medium max-w-2xl mx-auto">
            Please read this disclaimer carefully before using the client-side tools and blog content provided on MoreFusion.
          </p>
        </header>

        <GlassCard className="p-12 md:p-20 space-y-12 mb-16">
          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">1. Client-Side Browser Calculation Accuracy</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              All converters, calculators, utilities, and builders on MoreFusion run entirely within your local browser memory using client-side JavaScript. While we make every effort to verify calculation logic and script functions, all tools are provided on an &quot;as is&quot; basis for informational and educational purposes. We do not provide server-side validation or professional audits of calculations. Results should not be used as the sole basis for critical financial, career, tax, legal, or medical decisions; please verify all outputs independently.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">2. No Database Backup / Data Recovery</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Because MoreFusion is a static, backend-less website, we do not store, backup, or catalog your calculation histories, notes, or uploaded files in any database. If you close your browser tab or clear your local storage/cache, any active data or drafts (such as notes or resume details) will be permanently cleared. We cannot recover, retrieve, or restore any lost calculations or document data under any circumstances.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">3. Advertising & Sponsorship Disclosure</h2>
            <div className="text-slate-600 leading-relaxed text-lg font-medium space-y-4">
              <p>
                MoreFusion displays third-party advertisements using Google AdSense to offset hosting fees and keep our tools free.
              </p>
              <p>
                Google uses cookies and anonymous advertising identifiers to show targeted ads based on your general browsing patterns. These cookies do not access, view, or parse the inputs or documents processed inside our client-side utility widgets.
              </p>
              <p>
                You can manage your ad cookie settings or opt out of personalized tracking at any time by visiting the official Google My Ad Center:
              </p>
              <div className="p-6 bg-slate-100 rounded-2xl border border-slate-200 mt-4">
                <p className="font-bold text-slate-800 mb-2">Google Privacy & Ad Controls:</p>
                <ul className="list-none space-y-2 text-base">
                  <li>
                    🔗 <a href="https://myadcenter.google.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">Google My Ad Center (Ad Personalization Settings)</a>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">4. User Device Security Responsibility</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Because all calculations and conversions occur within your local browser, the security and privacy of your inputs depend entirely on your own device. MoreFusion cannot protect your data from local threats, including browser extensions, device malware, clipboard hijacking, or unauthorized access to physical terminals. We recommend utilizing secure, up-to-date web browsers and running security checks to safeguard your local memory workspace.
            </p>
          </section>
        </GlassCard>

        <footer className="text-center text-text-tertiary font-bold text-sm space-y-4">
          <p>Last Updated: June 2026 · MoreFusion Digital Solutions</p>
          <div className="flex flex-wrap justify-center gap-6 pt-2">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/cookie-policy" className="hover:text-primary transition-colors">Cookie Policy</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
