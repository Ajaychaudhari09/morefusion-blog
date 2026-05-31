import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import FAQClient from "@/components/features/FAQClient";
import { Icons } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | MoreFusion Help Center",
  description: "Get instant, clear answers to your questions about MoreFusion's client-side utilities, privacy framework, AI tools, and PDF converters.",
  alternates: {
    canonical: "https://morefusion.in/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions | MoreFusion Help Center",
    description: "Get instant, clear answers to your questions about MoreFusion's client-side utilities, privacy framework, AI tools, and PDF converters.",
    url: "https://morefusion.in/faq",
    type: "website",
  },
};

const FAQ_ITEMS_SCHEMA = [
  {
    question: "What is MoreFusion.in?",
    acceptedAnswer: "MoreFusion.in is a state-of-the-art digital utilities and content platform. We offer a collection of browser-native, privacy-focused, and ultra-high-performance tools for creators, developers, and writers. Alongside these utilities, we provide deep-dive educational chronicles covering AI workflows, coding, Blender, Unreal Engine, and storytelling."
  },
  {
    question: "Why are all the tools on MoreFusion free?",
    acceptedAnswer: "We believe essential tools should be accessible to everyone without restrictive subscriptions, paywalls, or accounts. By leveraging modern client-side browser processing, our infrastructure costs are kept to a minimum. This enables us to provide our complete catalog of 25+ tools 100% free of charge, supported solely by subtle, non-intrusive sponsorships and ads."
  },
  {
    question: "Where is my data processed when I use the tools?",
    acceptedAnswer: "Your data is processed entirely in your web browser. Unlike standard online tools that upload your sensitive documents, keys, text, or images to remote servers, MoreFusion executes all calculations, formatting, and file generation locally on your own machine. Your private information never leaves your device."
  },
  {
    question: "Does MoreFusion store any of my compiled files or uploaded images?",
    acceptedAnswer: "Absolutely not. Since all tools run locally in your browser, we do not have a backend database or file storage system for user data. The moment you close the tab, all uploaded files (like images, JSON code, or resume inputs) are completely cleared from your system's memory."
  },
  {
    question: "How does the JPG to PDF tool work?",
    acceptedAnswer: "The JPG to PDF tool is a browser-native compiler. You drag and drop or upload your images, configure your desired page orientation (portrait/landscape), page size (A4/Letter), and margins, and compile. The application uses your local CPU to bundle and compress the images into a premium, optimized PDF. It works 100% locally with zero server upload."
  }
];

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_ITEMS_SCHEMA.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.acceptedAnswer
      }
    }))
  };

  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-50/30 relative overflow-hidden">
      {/* Dynamic FAQPage JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Decorative morphism ambient shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] -z-10 animate-morph" />
      <div className="absolute top-1/2 -left-20 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[140px] -z-10 animate-morph [animation-delay:4s]" />

      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-5 py-2 glassmorphism rounded-full text-primary font-black text-xs uppercase tracking-widest animate-float">
            <Icons.info className="w-4 h-4" /> Help Center
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9]">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h1>
          <p className="text-xl md:text-2xl text-text-secondary font-medium max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about our browser-native productivity tools, 
            zero-tracking privacy standards, and AI workflows.
          </p>
        </header>

        {/* Dynamic Interactive FAQ Client Container */}
        <FAQClient />

        {/* Quick Contact Link */}
        <section className="mt-32 p-12 md:p-20 glassmorphism rounded-[3.5rem] text-center bg-white border-primary/5 relative overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-secondary/5 opacity-40 -z-10" />
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 mb-6">
            Still Have Questions?
          </h2>
          <p className="text-lg text-text-secondary font-medium leading-relaxed max-w-xl mx-auto mb-10">
            Can't find the answer you are looking for? Our support team is here to help with 
            custom inquiries or special feature requests.
          </p>
          <Link href="/contact" className="btn-primary inline-flex h-16 px-10 rounded-2xl font-bold">
            Contact Support
            <Icons.arrowRight className="w-5 h-5" />
          </Link>
        </section>
      </div>
    </main>
  );
}
