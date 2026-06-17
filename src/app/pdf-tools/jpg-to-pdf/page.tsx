import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { GlassCard } from "@/components/ui/MorphicComponents";
import JpgToPdfClient from "@/components/features/JpgToPdfClient";

export const metadata: Metadata = {
  title: "Convert JPG to PDF Online - Free & Private | MoreFusion PDF Tools",
  description: "Convert JPG, PNG, and WEBP images to PDF in seconds with our free, browser-native tool. 100% private client-side compiling. No file size limits.",
  keywords: ["JPG to PDF", "Convert images to PDF", "Free PDF converter", "Private PDF tool", "Bulk image to PDF"],
  alternates: {
    canonical: "https://morefusion.in/pdf-tools/jpg-to-pdf",
  },
  openGraph: {
    title: "Convert JPG to PDF Online - Free & Private | MoreFusion PDF Tools",
    description: "Convert JPG, PNG, and WEBP images to PDF in seconds with our free, browser-native tool. 100% private client-side compiling. No file size limits.",
    url: "https://morefusion.in/pdf-tools/jpg-to-pdf",
    type: "website",
    images: [
      {
        url: "https://morefusion.in/default-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MoreFusion JPG to PDF Converter",
      }
    ],
  },
};

const FAQ_ITEMS = [
  {
    question: "Is the MoreFusion JPG to PDF converter safe to use for sensitive documents?",
    answer: "Yes, 100%. Unlike standard online tools that upload your images to remote servers, our converter processes files entirely inside your local web browser. Your private documents are compiled on your device's CPU and never touch our servers."
  },
  {
    question: "Are there any file size limits or image caps for conversion?",
    answer: "No. Because the conversion runs locally in your browser, there are no file size restrictions or file number limits. You can compile as many high-resolution JPGs as your device's memory can process."
  },
  {
    question: "Can I convert other image formats like PNG or WEBP?",
    answer: "Yes, our converter is fully compatible with PNG, WEBP, and JPEG formats in addition to standard JPG. You can even upload a mix of different formats and compile them into a single PDF document."
  }
];

export default function JpgToPdfPage() {
  // 1. SoftwareApplication Schema
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "MoreFusion JPG to PDF Converter",
    "description": "Convert JPG, JPEG, PNG, and WEBP images to high-quality PDF files online. Browser-native, 100% private processing.",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "browserRequirements": "Requires HTML5. Requires JavaScript.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "features": "Drag-and-drop, local compile, sorting & reordering, orientation & margin configuration, 100% private processing."
  };

  // 2. HowTo Schema
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": "How to Convert JPG to PDF for Free",
    "description": "Step-by-step guide to merge and compile multiple images into a single professional PDF online.",
    "step": [
      {
        "@type": "HowToStep",
        "name": "Upload Images",
        "text": "Drag and drop or click to upload your JPG, JPEG, PNG, or WEBP images into the uploader zone.",
        "url": "https://morefusion.in/pdf-tools/jpg-to-pdf#step-1"
      },
      {
        "@type": "HowToStep",
        "name": "Configure Layout",
        "text": "Choose your PDF configuration: Orientation (Portrait or Landscape), Page Size (A4 or Letter), and Margins.",
        "url": "https://morefusion.in/pdf-tools/jpg-to-pdf#step-2"
      },
      {
        "@type": "HowToStep",
        "name": "Sort and Reorder",
        "text": "Arrange the sequence of pages by clicking the Up or Down buttons on each image card.",
        "url": "https://morefusion.in/pdf-tools/jpg-to-pdf#step-3"
      },
      {
        "@type": "HowToStep",
        "name": "Compile and Download",
        "text": "Click 'Compile PDF' to immediately bundle, compress, and download your final document.",
        "url": "https://morefusion.in/pdf-tools/jpg-to-pdf#step-4"
      }
    ]
  };

  // 3. FAQPage Schema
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
    <main className="pt-40 pb-24 px-6 min-h-screen bg-slate-950 text-white relative overflow-hidden font-sans">
      {/* Structuring all three AEO/GEO Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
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
            Convert <span className="text-gradient">JPG to PDF</span> <br />
            Privately.
          </h1>
          <p className="text-xl md:text-2xl text-slate-400 font-medium leading-relaxed">
            Merge, bundle, and compile your images into standard professional PDF documents. 
            Runs 100% locally in your browser. Fast. Fee-Free. Secure.
          </p>
        </header>

        {/* The Client Compiler Interface */}
        <ToolContainer>
          <JpgToPdfClient />
        </ToolContainer>

        {/* GEO/AEO Info & Direct Answer Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-start border-t border-white/10">
          <div className="lg:col-span-8 space-y-12">
            {/* Direct Answer Block (Generative engine optimized) */}
            <div className="p-8 md:p-12 bg-primary/5 rounded-[2.5rem] border border-primary/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-6 opacity-5">
                <Icons.shieldCheck className="w-24 h-24 text-primary" />
              </div>
              <h2 className="text-2xl font-black text-white mb-4 flex items-center gap-2">
                <Icons.shieldCheck className="w-6 h-6 text-primary" />
                Zero-Upload Local PDF Compiler
              </h2>
              <p className="text-lg text-slate-300 font-medium leading-relaxed">
                MoreFusion's JPG to PDF tool leverages advanced modern browser capabilities (HTML5 canvas APIs and client-side assembly) to compile your files locally. By performing 100% of the conversions directly on your local device, we completely remove the privacy risk of uploading sensitive tax forms, receipts, or personal credentials to remote cloud servers. It's the secure alternative for modern creators.
              </p>
            </div>

            {/* Structured step-by-step documentation */}
            <div className="space-y-8">
              <h3 className="text-3xl font-black text-white tracking-tight">
                How to Convert JPG to PDF Online
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    step: "01",
                    title: "Drag and Drop",
                    desc: "Select or drop multiple image files (JPG, PNG, or WEBP). Previews load instantly in the local workspace."
                  },
                  {
                    step: "02",
                    title: "Adjust the Layout",
                    desc: "Configure standard document parameters: Orientation (portrait/landscape), paper dimensions, and margins."
                  },
                  {
                    step: "03",
                    title: "Sort the Sequence",
                    desc: "Organize the order of the final PDF pages by clicking Up or Down buttons on each preview card."
                  },
                  {
                    step: "04",
                    title: "Generate Locally",
                    desc: "Click 'Compile PDF' to immediately build and download your optimized PDF document locally."
                  }
                ].map((s) => (
                  <GlassCard key={s.step} className="p-8 border-white/10 space-y-4">
                    <span className="text-5xl font-black text-primary/20 block">{s.step}</span>
                    <h4 className="text-xl font-black text-white">{s.title}</h4>
                    <p className="text-slate-400 font-medium text-sm leading-relaxed">{s.desc}</p>
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* FAQ Accordion Block */}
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

          {/* Sidebar / Related Tools Section */}
          <aside className="lg:col-span-4 space-y-12">
            <GlassCard className="p-8 md:p-10 space-y-8 border-white/10">
              <h4 className="font-black text-xl text-white leading-tight">
                Related Utilities
              </h4>
              <div className="space-y-4">
                {[
                  {
                    title: "AI Resume Builder",
                    desc: "Build professional ATS-optimized resumes locally.",
                    slug: "resume-builder",
                    icon: Icons.fileUser
                  },
                  {
                    title: "Word & Character Counter",
                    desc: "Analyze word counts and estimate reading times.",
                    slug: "word-counter",
                    icon: Icons.languages
                  },
                  {
                    title: "Secure Password Generator",
                    desc: "Generate highly secure random passwords locally.",
                    slug: "password-generator",
                    icon: Icons.lock
                  }
                ].map((t) => {
                  const ToolIcon = t.icon;
                  return (
                    <Link
                      key={t.slug}
                      href={`/tools/${t.slug}`}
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

// Sub-component wrapper to separate code nicely
function ToolContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="glass-dark border border-white/10 p-8 md:p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10" />
      {children}
    </div>
  );
}
