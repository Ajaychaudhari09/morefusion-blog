import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { GlassCard } from "@/components/ui/MorphicComponents";

export const metadata: Metadata = {
  title: "Browser-Native PDF Tools - Free & Private | MoreFusion",
  description: "Free, local browser-native PDF utilities. Convert JPG to PDF, PDF to JPG, and Merge PDFs securely. Zero uploads. Complete privacy.",
  alternates: {
    canonical: "https://morefusion.in/pdf-tools",
  },
};

const pdfTools = [
  {
    title: "JPG to PDF Converter",
    desc: "Merge, bundle, and compile JPG, PNG, and WEBP images into high-quality PDF files. Fully client-side processing.",
    href: "/pdf-tools/jpg-to-pdf",
    icon: Icons.fileText,
    badge: "Free & Private"
  },
  {
    title: "PDF to JPG Converter",
    desc: "Extract pages from your PDF documents and render them into separate high-resolution JPEG images locally.",
    href: "/pdf-tools/pdf-to-jpg",
    icon: Icons.layers,
    badge: "Free & Private"
  },
  {
    title: "Merge PDF Documents",
    desc: "Combine multiple PDF files into a single consolidated PDF document. Drag and drop to sort pages locally.",
    href: "/pdf-tools/merge-pdf",
    icon: Icons.plus,
    badge: "Free & Private"
  },
  {
    title: "Split PDF Pages",
    desc: "Extract specific page ranges or split a PDF file into separate single-page documents locally.",
    href: "#",
    icon: Icons.trash,
    badge: "Coming Soon",
    disabled: true
  }
];

export default function PdfToolsHub() {
  return (
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-950 text-white relative overflow-hidden font-sans">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] -z-10 animate-morph" style={{ willChange: "transform" }} />
      <div className="absolute top-1/2 -left-20 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[140px] -z-10 animate-morph [animation-delay:3s]" style={{ willChange: "transform" }} />

      <div className="max-w-6xl mx-auto space-y-20 relative z-10">
        <header className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-5 py-2 glassmorphism border-white/10 bg-white/5 rounded-full text-primary font-black text-xs uppercase tracking-widest animate-float">
            <Icons.tool className="w-4 h-4" /> Utilities Catalog
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.9]">
            Client-Side <br />
            <span className="text-vibrant">PDF Tools.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-medium leading-relaxed">
            Fast, secure, and zero-upload PDF utilities processing all calculations 
            and compiles directly in your local browser sandbox.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          {pdfTools.map((tool, idx) => {
            const ToolIcon = tool.icon;
            const isDisabled = tool.disabled;
            const isEven = idx % 2 === 0;
            return (
              <div key={tool.title} className={isDisabled ? "opacity-60" : ""}>
                <GlassCard className={`h-full p-10 flex flex-col justify-between border-white/10 relative overflow-hidden group hover:-translate-y-2 transition-all duration-350 ${
                  isDisabled ? "" : isEven ? "hover:border-primary/30" : "hover:border-secondary/30"
                }`}>
                  <div className="space-y-8">
                    <div className="flex items-center justify-between">
                      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-xl ${
                        isDisabled ? "bg-slate-800" : isEven ? "bg-primary shadow-primary/20" : "bg-slate-900 border border-white/10"
                      }`}>
                        <ToolIcon className="w-8 h-8" />
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md border ${
                        isDisabled 
                          ? "text-slate-500 border-slate-800 bg-slate-900/50" 
                          : "text-primary border-primary/20 bg-primary/10"
                      }`}>
                        {tool.badge}
                      </span>
                    </div>

                    <div className="space-y-4">
                      <h2 className="text-2xl font-black text-white tracking-tight">{tool.title}</h2>
                      <p className="text-slate-400 font-medium text-sm leading-relaxed">{tool.desc}</p>
                    </div>
                  </div>

                  <div className="pt-8">
                    {isDisabled ? (
                      <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                        <Icons.clock className="w-4 h-4" /> Locked
                      </span>
                    ) : (
                      <Link
                        href={tool.href}
                        className={`inline-flex items-center justify-between w-full p-4 glassmorphism rounded-2xl border-white/10 hover:bg-white/5 transition-all duration-300 group/btn`}
                      >
                        <span className="font-bold text-sm text-white group-hover/btn:text-primary transition-colors">
                          Open Tool Page
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white group-hover/btn:scale-110 group-hover/btn:rotate-45 transition-all shadow-lg shadow-primary/30">
                          <Icons.arrowRight className="w-5 h-5" />
                        </div>
                      </Link>
                    )}
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}
