import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import FounderAvatar from "@/components/shared/FounderAvatar";
import { Icons } from "@/lib/icons";

export const metadata: Metadata = {
  title: "About MoreFusion | Mission & Platform",
  description:
    "Discover MoreFusion — a tools-first digital platform for developers and creators, combining free browser utilities, technical writing, and software projects.",
  alternates: {
    canonical: "https://morefusion.in/about",
  },
  openGraph: {
    title: "About MoreFusion | Tools & Insights Platform",
    description:
      "Discover MoreFusion — a tools-first digital platform for developers and creators.",
    url: "https://morefusion.in/about",
  },
};

const FAQS = [
  {
    question: "Is MoreFusion completely free to use?",
    answer:
      "Yes, 100%. All 25+ browser utilities, calculators, and converters are free with zero paywalls, hidden fees, or subscription gates.",
  },
  {
    question: "Does MoreFusion store my input data or uploaded documents?",
    answer:
      "For standard developer utilities, calculators, formatters, and converters, 100% of the processing happens locally in your browser. Your data is never uploaded to any server. For AI-powered career tools (like AI Resume Analyzer), inputs are sent over secure HTTPS connections to process AI responses and are not retained.",
  },
  {
    question: "What is the difference between client-side local tools and AI server tools?",
    answer:
      "Client-side local tools execute directly using JavaScript inside your web browser without sending any network requests. AI server tools communicate with external AI providers to generate custom content or feedback.",
  },
  {
    question: "Can I request a new tool to be added to MoreFusion?",
    answer:
      "Absolutely! We regularly build new developer utilities and creator tools based on user feedback. Use our Contact page to send tool requests.",
  },
  {
    question: "What projects are part of the MoreFusion Ecosystem?",
    answer:
      "In addition to our web utilities, MoreFusion is building original digital creation tools including FusionDraw (a webtoon & digital illustration studio) and FusionToon (an AI storyboarding engine).",
  },
];

export default function AboutPage() {
  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-50/40 overflow-hidden">
      <div className="max-w-6xl mx-auto relative">
        {/* Background Elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-[100px]" />

        <header className="text-center mb-24 space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-6 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary-dark font-black text-xs uppercase tracking-[0.3em]">
            Our Mission &amp; Identity
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.85]">
            Built for Developers <br /> &amp; <span className="text-vibrant">Digital Creators.</span>
          </h1>
          <p className="text-2xl text-text-secondary font-medium max-w-3xl mx-auto leading-relaxed">
            MoreFusion is a tools-first digital platform combining fast, browser-native 
            utilities, practical technical writing, and original software projects.
          </p>
        </header>

        {/* Vision & Privacy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-24">
          <GlassCard className="p-12 space-y-6 border-primary/20">
            <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary shadow-inner">
              <Icons.zap className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-black text-slate-950 tracking-tight">The Vision</h2>
            <p className="text-slate-600 text-lg font-medium leading-relaxed">
              We believe digital utilities should be clean, ultra-fast, and private. MoreFusion removes ad clutter, compulsory signups, and slow page loads, providing standard developer utilities that work instantly.
            </p>
          </GlassCard>

          <GlassCard className="p-12 space-y-6 border-secondary/20">
            <div className="w-16 h-16 rounded-3xl bg-secondary/10 flex items-center justify-center text-secondary shadow-inner">
              <Icons.shieldCheck className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-black text-slate-950 tracking-tight">Honest Data Privacy</h2>
            <p className="text-slate-600 text-lg font-medium leading-relaxed">
              We clearly disclose data processing locations for every tool. Over 80% of our tools execute 100% locally in your browser sandbox without network requests. AI-assisted tools clearly display an AI Server badge.
            </p>
          </GlassCard>
        </div>

        {/* Founder Bio Section */}
        <section className="bg-white border border-slate-200/80 rounded-[3rem] p-10 md:p-16 mb-24 shadow-xl shadow-slate-200/50">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <FounderAvatar
              sizeClassName="w-44 h-44 md:w-56 md:h-56"
            />
            <div className="space-y-6 text-center md:text-left">
              <div className="space-y-2">
                <span className="text-xs font-black uppercase tracking-widest text-primary-dark">
                  Meet the Founder &amp; Architect
                </span>
                <h2 className="text-3xl md:text-5xl font-black text-slate-950">
                  Ajay Chaudhari
                </h2>
                <p className="text-base font-bold text-text-tertiary">
                  Lead Software Engineer &amp; Creator of MoreFusion
                </p>
              </div>

              <p className="text-lg text-text-secondary leading-relaxed font-medium max-w-2xl">
                Dedicated to building high-performance, privacy-conscious web applications, 
                open utilities, and digital creation platforms. Passionate about modern software architecture, 
                Next.js, C++ graphics, and creator tools.
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2">
                <Link
                  href="https://github.com/Ajaychaudhari09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-all shadow-md"
                >
                  <Icons.github className="w-4 h-4" />
                  GitHub Profile
                </Link>
                <Link
                  href="https://instagram.com/ajaychaudhari09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pink-50 border border-pink-200 text-pink-700 font-bold text-sm hover:bg-pink-100 transition-all"
                >
                  <Icons.instagram className="w-4 h-4" />
                  @ajaychaudhari09
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions (FAQ) Accordion */}
        <section id="faq" className="mb-24 pt-8">
          <div className="text-center mb-16 space-y-4">
            <span className="text-primary-dark font-black uppercase tracking-[0.3em] text-xs">
              Got Questions?
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-slate-950 tracking-tighter">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {FAQS.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-md space-y-3"
              >
                <h3 className="text-xl font-black text-slate-950 flex items-start gap-3">
                  <span className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 text-sm font-black">
                    Q{idx + 1}
                  </span>
                  {faq.question}
                </h3>
                <p className="text-base text-slate-600 font-medium leading-relaxed pl-11">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Call to action */}
        <section className="bg-slate-950 text-white rounded-[4rem] p-12 md:p-24 relative overflow-hidden mb-24 text-center">
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
              Explore 25+ Free Utilities Now.
            </h2>
            <p className="text-xl text-slate-300 font-medium">
              Start using our suite of browser-native calculators, formatters, and dev tools immediately.
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <Link href="/tools">
                <LiquidButton className="h-16 px-10 rounded-2xl text-lg font-black">
                  Launch Tools Directory
                </LiquidButton>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
