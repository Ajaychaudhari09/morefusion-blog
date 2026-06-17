import React from "react";
import { Metadata } from "next";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import Link from "next/link";
import { FileText, Shield, Scale, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | MoreFusion",
  description: "Read our terms of service and usage guidelines for the MoreFusion platform.",
  alternates: {
    canonical: "https://morefusion.in/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-50/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-primary font-black text-xs uppercase tracking-widest">
            <Scale className="w-4 h-4" /> Legal Framework
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Terms of Service
          </h1>
          <p className="text-xl text-text-secondary font-medium max-w-2xl mx-auto">
            Everything you need to know about using the MoreFusion platform, tools, and content.
          </p>
        </div>

        <div className="space-y-8">
          <GlassCard className="p-12 md:p-16 mb-8 border-white/40">
            <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <FileText className="w-6 h-6 text-primary" /> 1. Acceptance of Terms
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg font-medium">
              <p>
                By accessing or using MoreFusion (the "Site"), you agree to be bound by these Terms of Service. If you do not agree to all of these terms, do not use the Site.
              </p>
              <p>
                We reserve the right to modify these terms at any time. Your continued use of the Site following the posting of changes constitutes your acceptance of such changes.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-12 md:p-16 mb-8 border-white/40">
            <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Shield className="w-6 h-6 text-secondary" /> 2. Use of Tools & Content
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg font-medium">
              <p>
                All tools provided on MoreFusion are for informational and educational purposes only. While we strive for 100% accuracy, we cannot guarantee the results of any calculator or generator.
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-500 pl-4">
                <li>Tools should not be used as the sole basis for financial or professional decisions.</li>
                <li>Content on the blog is the intellectual property of MoreFusion.</li>
                <li>You may not use our tools for any illegal or unauthorized purpose.</li>
              </ul>
            </div>
          </GlassCard>

          <GlassCard className="p-12 md:p-16 mb-8 border-white/40">
            <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Scale className="w-6 h-6 text-primary" /> 3. Limitation of Liability
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg font-medium">
              <p>
                MoreFusion is provided "as is" without any warranties. We shall not be liable for any damages arising out of your use of the Site or the information provided herein.
              </p>
              <p>
                This includes, but is not limited to, loss of data, loss of profit, or any direct, indirect, or consequential damages.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-12 md:p-16 mb-8 border-red-500/20">
            <h2 className="text-3xl font-black text-red-600 mb-6 flex items-center gap-3">
              <AlertCircle className="w-6 h-6" /> 4. Prohibited Actions
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg font-medium">
              <p>Users are strictly prohibited from:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-500 pl-4">
                <li>Attempting to scrape the site using automated tools without permission.</li>
                <li>Redistributing our tools as part of a commercial product.</li>
                <li>Injecting malicious code or attempting to bypass our security measures.</li>
              </ul>
            </div>
          </GlassCard>
        </div>

        <div className="mt-16 text-center">
          <p className="text-text-tertiary mb-8 italic">
            Last Updated: May 2026
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <LiquidButton>Have Questions?</LiquidButton>
            </Link>
            <Link href="/">
              <button className="px-8 py-4 rounded-xl border border-slate-200 text-text-primary hover:bg-slate-100 transition-colors cursor-pointer">
                Back to Home
              </button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
