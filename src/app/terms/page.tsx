import React from "react";
import { Metadata } from "next";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import Link from "next/link";
import { FileText, Shield, Scale, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service | MoreFusion",
  description: "Read our terms of service and usage guidelines for the MoreFusion client-side utilities and blog platform.",
  alternates: {
    canonical: "https://morefusion.in/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="information-surface pt-40 pb-24 px-6 min-h-screen bg-slate-50/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-primary font-black text-xs uppercase tracking-widest">
            <Scale className="w-4 h-4" /> Usage Guidelines
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Terms of Service
          </h1>
          <p className="text-xl text-text-secondary font-medium max-w-2xl mx-auto">
            Everything you need to know about utilizing the MoreFusion platform, client-side tools, and blog content.
          </p>
        </div>

        <div className="space-y-8">
          <GlassCard className="p-12 md:p-16 mb-8 border-white/40">
            <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <FileText className="w-6 h-6 text-primary" /> 1. Agreement of Terms
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg font-medium">
              <p>
                By accessing or using MoreFusion (the &quot;Site&quot;), you agree to comply with and be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our services or tools.
              </p>
              <p>
                We reserve the right to edit or modify these terms at any time. Your continued use of the Site following updates constitutes your acceptance of the revised Terms of Service.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-12 md:p-16 mb-8 border-white/40">
            <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Shield className="w-6 h-6 text-secondary" /> 2. Client-Side Tool Usage
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg font-medium">
              <p>
                All calculators, builders, converters, and utilities served on MoreFusion are processed entirely within your local browser. They are provided as free, client-side resources for educational, administrative, and general productivity purposes.
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-500 pl-4">
                <li>We do not offer server-side validation or backup repositories for calculations.</li>
                <li>You are solely responsible for ensuring the accuracy and security of any inputs or output files.</li>
                <li>Content published on our blog is the intellectual property of MoreFusion.</li>
              </ul>
            </div>
          </GlassCard>

          <GlassCard className="p-12 md:p-16 mb-8 border-white/40">
            <h2 className="text-3xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Scale className="w-6 h-6 text-primary" /> 3. Limitation of Liability
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg font-medium">
              <p>
                MoreFusion is served on an &quot;as is&quot; and &quot;as available&quot; basis without warranties of any kind. Because we do not run backend databases or store user sessions, we are not liable for any data loss, calculation errors, or interruptions in browser-side script execution.
              </p>
              <p>
                We shall not be liable for any direct, indirect, incidental, or consequential damages resulting from your use or inability to use the tools or website resources.
              </p>
            </div>
          </GlassCard>

          <GlassCard className="p-12 md:p-16 mb-8 border-red-500/20">
            <h2 className="text-3xl font-black text-red-600 mb-6 flex items-center gap-3">
              <AlertCircle className="w-6 h-6" /> 4. Prohibited Activities
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-lg font-medium">
              <p>While using MoreFusion, you agree not to:</p>
              <ul className="list-disc list-inside space-y-2 text-slate-500 pl-4">
                <li>Deploy scraping scripts or automated scrapers to extract blog assets or tool libraries without written permission.</li>
                <li>Hot-link, wrap, or frame our client-side JavaScript calculations to distribute them as part of a separate commercial application.</li>
                <li>Attempt to inject malicious scripts, manipulate local script execution variables, or overload the server delivery pipelines.</li>
              </ul>
            </div>
          </GlassCard>
        </div>

        <div className="mt-16 text-center">
          <p className="text-text-tertiary mb-8 italic">
            Last Updated: June 2026
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <LiquidButton>Contact Support</LiquidButton>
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
