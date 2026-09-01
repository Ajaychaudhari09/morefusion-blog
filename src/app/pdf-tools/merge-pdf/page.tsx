import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { GlassCard } from "@/components/ui/MorphicComponents";
import MergePdfClient from "@/components/features/MergePdfClient";

export const metadata: Metadata = {
  title: "Merge PDF Online - Free & Private | MoreFusion PDF Tools",
  description: "Combine multiple PDF files into one consolidated document instantly. 100% browser-native client-side merging. Free, secure, and no file limits.",
  keywords: ["Merge PDF", "Combine PDFs", "Free PDF merger", "Private PDF tool", "Join PDF pages"],
  alternates: {
    canonical: "https://morefusion.in/pdf-tools/merge-pdf",
  },
};

const FAQ_ITEMS = [
  {
    question: "How secure is the MoreFusion PDF merger?",
    answer: "Your files are completely secure. The PDF assembly and merging process occurs entirely client-side using PDF-Lib. No files are uploaded to any external server."
  },
  {
    question: "Can I rearrange the order of the PDFs after uploading?",
    answer: "Yes. Once you upload your files, you can use the Up and Down buttons on each card to sort them into the exact sequence you want before generating the merged file."
  },
  {
    question: "Is there a limit to how many PDFs I can merge?",
    answer: "No. Since it operates in your browser using local CPU and memory, there are no artificial limits. You can merge as many documents as your device can handle."
  }
];

export default function MergePdfPage() {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "MoreFusion PDF Merger",
    "description": "Combine separate PDF documents into a single consolidated PDF file online. Browser-native, 100% private processing.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "browserRequirements": "Requires HTML5. Requires JavaScript.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "features": "Drag-and-drop, local file reordering, fast PDF merging, 100% private client-side compiling."
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-955 text-white relative overflow-hidden font-sans bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] -z-10 animate-morph" style={{ willChange: "transform" }} />
      <div className="absolute top-1/2 -left-20 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[140px] -z-10 animate-morph [animation-delay:3s]" style={{ willChange: "transform" }} />

      <div className="max-w-7xl mx-auto space-y-24 relative z-10">
        {/* Header Section */}
        <header className="text-center max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-5 py-2 glassmorphism border-white/10 bg-white/5 rounded-full text-primary font-black text-xs uppercase tracking-widest animate-float">
            <Icons.fileText className="w-4 h-4" /> Browser-Native PDF Suite
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.9]">
            Merge <span className="text-gradient">PDF Files</span> <br />
            Privately.
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-medium leading-relaxed">
            Combine separate PDF documents into a single consolidated PDF file.
            Runs 100% locally in your browser. Fast. Fee-Free. Secure.
          </p>
        </header>

        {/* The Client Compiler Interface */}
        <ToolContainer>
          <MergePdfClient />
        </ToolContainer>

        {/* GEO/AEO Info & Direct Answer Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start border-t border-white/10">
          <div className="lg:col-span-8 space-y-12">
            <div className="p-8 md:p-12 bg-primary/5 rounded-[2.5rem] border border-primary/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5">
                <Icons.shieldCheck className="w-24 h-24 text-primary" />
              </div>
              <h2 className="text-2xl font-black text-white mb-4 flex items-center gap-2">
                <Icons.shieldCheck className="w-6 h-6 text-primary" />
                Zero-Upload PDF Consolidation
              </h2>
              <p className="text-lg text-slate-300 font-medium leading-relaxed">
                MoreFusion's Merge PDF utility compiles your documents locally in browser sandbox memory using PDF-Lib. Your records, business reports, or tax transcripts remain confidential as they never cross the network boundaries.
              </p>
            </div>

            <div className="space-y-8">
              <h3 className="text-3xl font-black text-white tracking-tight">
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                {FAQ_ITEMS.map((item, idx) => (
                  <GlassCard key={idx} className="p-8 border-white/10 space-y-2">
                    <h4 className="text-lg font-black text-white flex items-center gap-2">
                      <Icons.info className="w-4 h-4 text-primary shrink-0" />
                      {item.question}
                    </h4>
                    <p className="text-slate-400 font-medium text-sm leading-relaxed pl-6">
                      {item.answer}
                    </p>
                  </GlassCard>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-12">
            <GlassCard className="p-8 md:p-10 space-y-8 border-white/10">
              <h4 className="font-black text-xl text-white leading-tight">
                Related Utilities
              </h4>
              <div className="space-y-4">
                {[
                  {
                    title: "Convert JPG to PDF",
                    desc: "Bundle multiple images into a standard PDF file.",
                    slug: "jpg-to-pdf",
                    href: "/pdf-tools/jpg-to-pdf",
                    icon: Icons.fileText
                  },
                  {
                    title: "Convert PDF to JPG",
                    desc: "Extract PDF pages to high-quality images.",
                    slug: "pdf-to-jpg",
                    href: "/pdf-tools/pdf-to-jpg",
                    icon: Icons.layers
                  }
                ].map((t) => {
                  const ToolIcon = t.icon;
                  return (
                    <Link
                      key={t.slug}
                      href={t.href}
                      className="block p-5 rounded-2xl bg-white/5 hover:bg-primary/5 hover:text-primary transition-all border border-white/10 group"
                    >
                      <div className="flex items-center gap-4 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-slate-400 group-hover:text-primary shadow-sm border border-white/10">
                          <ToolIcon className="w-4 h-4" />
                        </div>
                        <h5 className="font-black text-white text-sm group-hover:text-primary transition-colors">
                          {t.title}
                        </h5>
                      </div>
                      <p className="text-slate-400 font-bold text-xs pl-14">
                        {t.desc}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </GlassCard>
          </aside>
        </section>
      </div>
    </main>
  );
}

function ToolContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="glass-dark border border-white/10 p-8 md:p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />
      {children}
    </div>
  );
}
