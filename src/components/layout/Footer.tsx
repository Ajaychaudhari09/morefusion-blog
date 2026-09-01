import React from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import NewsletterForm from "../features/NewsletterForm";

export default function Footer() {
  return (
    <footer className="bg-slate-950 pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none select-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] translate-y-1/2 pointer-events-none select-none" aria-hidden="true" />

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 liquid-morphism flex items-center justify-center text-white font-black rounded-xl shadow-lg shadow-primary/20">
                M
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">
                MoreFusion
              </span>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed max-w-sm">
              High-performance, privacy-first browser tools and AI insights for
              developers, creators, and productivity enthusiasts worldwide.
            </p>
            <div className="flex gap-4">
              <Link
                href="mailto:newsletter@morefusion.in"
                aria-label="Email MoreFusion"
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary hover:-translate-y-1 transition-all duration-300 text-white group"
              >
                <Icons.mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">
              Navigation
            </h3>
            <ul className="space-y-4">
              {[
                { label: "Home", href: "/" },
                { label: "Tools", href: "/tools" },
                { label: "Blog", href: "/blog" },
                { label: "Projects", href: "/projects" },
                { label: "About", href: "/about" },
                { label: "Contact", href: "/contact" },
                { label: "FAQ", href: "/faq" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/80 hover:text-primary transition-colors text-sm font-medium flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-primary group-hover:w-3 transition-all" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tools Column */}
          <div className="md:col-span-2">
            <h3 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">
              Popular Tools
            </h3>
            <ul className="space-y-4">
              {[
                { name: "AI Resume Builder", slug: "resume-builder" },
                { name: "Password Generator", slug: "password-generator" },
                { name: "JSON Formatter", slug: "json-formatter" },
                { name: "BMI Calculator", slug: "bmi-calculator" },
                { name: "QR Code Generator", slug: "qr-code-generator" },
              ].map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/tools/${item.slug}`}
                    className="text-white/80 hover:text-secondary transition-colors text-sm font-medium flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-secondary group-hover:w-3 transition-all" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4 space-y-8">
            <div>
              <h3 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-4">
                Newsletter
              </h3>
              <p className="text-slate-300 text-sm mb-6">
                Get the latest AI tools, tutorials, and tech insights delivered
                weekly — free.
              </p>
              <NewsletterForm variant="compact" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">
            © {new Date().getFullYear()} MoreFusion. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Disclaimer", href: "/disclaimer" },
              { label: "Cookie Policy", href: "/cookie-policy" },
            ].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-slate-300 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
