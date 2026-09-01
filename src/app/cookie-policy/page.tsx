import React from "react";
import { Metadata } from "next";
import { GlassCard } from "@/components/ui/MorphicComponents";
import { Icons } from "@/lib/icons";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy | MoreFusion",
  description: "Learn how MoreFusion uses cookies and analytics to support performance and free tools without storing user data.",
  alternates: {
    canonical: "https://morefusion.in/cookie-policy",
  },
};

export default function CookiePolicyPage() {
  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-50/30">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-20 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-primary font-black text-xs uppercase tracking-widest">
            <Icons.info className="w-4 h-4" /> Cookies & Analytics
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            Cookie Policy
          </h1>
          <p className="text-xl text-text-secondary font-medium max-w-2xl mx-auto">
            Transparency is key to trust. Learn how we utilize cookies, tracking pixels, and advertising identifiers on MoreFusion.
          </p>
        </header>

        <GlassCard className="p-12 md:p-20 space-y-12 mb-16">
          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">1. What Are Cookies?</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Cookies are small text files stored on your computer or mobile device when you visit a website. They are widely used to make websites work, improve loading speeds, deliver targeted advertisements, and provide aggregated analytics to site administrators.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">2. Cookies and MoreFusion Tools</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              Because MoreFusion operates as a **backend-less platform**, we do not use cookies to track, inspect, or process your inputs. Your files (such as images, PDFs, text, or values input into calculators) are processed entirely client-side using JavaScript in your browser. Cookies are strictly used for the following site support operations:
            </p>
            <ul className="list-disc list-inside space-y-3 text-slate-500 pl-4 font-medium text-lg">
              <li><strong>Site Performance Analytics:</strong> We use analytical cookies (such as Google Analytics) to monitor aggregate traffic patterns, visitor counts, and page load times. This data is fully anonymized.</li>
              <li><strong>Programmatic Advertising:</strong> We use Google AdSense to serve advertisements, which supports the hosting and continuous development of these free tools. Google uses cookies to display ads based on your visit history.</li>
              <li><strong>Functional Settings:</strong> Certain tools may use local storage or browser cookies to save preference variables (like dark mode or measurement systems) for convenience on subsequent visits.</li>
            </ul>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">3. Google AdSense Cookie Preferences</h2>
            <div className="text-slate-600 leading-relaxed text-lg font-medium space-y-4">
              <p>
                Google AdSense serves personalized or non-personalized advertisements on MoreFusion. Google uses cookies to determine which ads to show based on your previous activity on our site and other internet platforms.
              </p>
              <p>
                To control your advertising preferences or opt out of personalized tracking cookies entirely, you can access the following official ad configuration tools:
              </p>
              <div className="p-6 bg-slate-100 rounded-2xl border border-slate-200 mt-4">
                <p className="font-bold text-slate-800 mb-2">Secure Ad Management Portals:</p>
                <ul className="list-none space-y-2 text-base">
                  <li>
                    🔗 <a href="https://myadcenter.google.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">Google My Ad Center (Personalized Ad Configurations)</a>
                  </li>
                  <li>
                    🔗 <a href="https://optout.networkadvertising.org" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-bold">Network Advertising Initiative (NAI) Opt-Out Portal</a>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-black text-slate-900">4. Browser Cookie Controls</h2>
            <p className="text-slate-600 leading-relaxed text-lg font-medium">
              You can configure your browser to reject all cookies or notify you when a cookie is set. Managing cookies varies by browser; check your browser&apos;s Help menu or settings panel to manage cookies and clear local data. Please note that disabling essential cookies may impact functional preferences on our site.
            </p>
          </section>
        </GlassCard>

        <footer className="text-center text-text-tertiary font-bold text-sm space-y-4">
          <p>Last Updated: June 2026 · MoreFusion Digital Solutions</p>
          <div className="flex flex-wrap justify-center gap-6 pt-2">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/disclaimer" className="hover:text-primary transition-colors">Disclaimer</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
