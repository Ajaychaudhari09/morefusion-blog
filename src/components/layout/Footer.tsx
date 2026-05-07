import React from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import NewsletterForm from "../features/NewsletterForm";


export default function Footer() {
  const socialIcons = [
    { icon: Icons.github, label: "GitHub" },
    { icon: Icons.twitter, label: "Twitter" },
    { icon: Icons.linkedin, label: "LinkedIn" },
    { icon: Icons.mail, label: "Email" },
  ];

  return (
    <footer className="bg-slate-950 pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] translate-y-1/2" />

      <div className="container-max relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          <div className="md:col-span-4 space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 liquid-morphism flex items-center justify-center text-white font-black rounded-xl shadow-lg shadow-primary/20">
                M
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">
                MoreFusion
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm">
              Reimagining traditional blogging with futuristic design and 
              interaction-driven experiences. High-performance, blog-first platform for the next generation of creators.
            </p>
            <div className="flex gap-4">
              {socialIcons.map((item, i) => (
                <button
                  key={i}
                  aria-label={item.label}
                  className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary hover:-translate-y-1 transition-all duration-300 text-white group"
                >
                  <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Home", "Blog", "About"].map((item) => (
                <li key={item}>
                  <Link 
                    href={`/${item === "Home" ? "" : item.toLowerCase()}`} 
                    prefetch={false}
                    className="text-white/60 hover:text-primary transition-colors text-sm font-medium flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-primary group-hover:w-3 transition-all" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-8">Tools</h4>
            <ul className="space-y-4">
              {[
                { name: "AI Resume Builder", slug: "resume-builder" },
                { name: "Password Generator", slug: "password-generator" },
                { name: "JSON Formatter", slug: "json-formatter" },
                { name: "Percentage Calculator", slug: "percentage-calculator" },
              ].map((item) => (
                <li key={item.slug}>
                  <Link 
                    href={`/tools/${item.slug}`} 
                    prefetch={false}
                    className="text-white/60 hover:text-secondary transition-colors text-sm font-medium flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-secondary group-hover:w-3 transition-all" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-8">
            <div>
              <h4 className="text-white font-black uppercase tracking-[0.2em] text-[10px] mb-4">Newsletter</h4>
              <p className="text-white/50 text-sm mb-6">
                Get the latest insights on design and tech. Delivered weekly.
              </p>
              <NewsletterForm variant="compact" />
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/30 text-[10px] font-black uppercase tracking-widest">
            © {new Date().getFullYear()} MoreFusion. All rights reserved.
          </p>
          <div className="flex gap-10">
            {[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
            ].map((link) => (
              <Link 
                key={link.label} 
                href={link.href} 
                prefetch={false}
                className="text-white/30 hover:text-white transition-colors text-[10px] font-black uppercase tracking-widest"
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

