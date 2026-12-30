import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { PdfStudioNav, pdfTools, pdfIcons } from "./workspace";

export const metadata: Metadata = {
  openGraph: {url: 'https://morefusion.in/pdf-tools', title: 'PDF Studio — Merge, split and convert files', description: 'Merge PDF files, extract selected pages, turn images into PDF or export PDF pages to JPG locally.', images: ["https://morefusion.in/logo.png"]},
  twitter: {card:"summary_large_image",title: 'PDF Studio — Merge, split and convert files',description: 'Merge PDF files, extract selected pages, turn images into PDF or export PDF pages to JPG locally.',images:["https://morefusion.in/logo.png"]},


  title: "PDF Studio | Merge, split and convert PDF files",
  description: "Merge PDF files, extract selected pages, turn JPG, PNG or WebP into PDF, or save PDF pages as JPG. The tools process your files on your device.",
  alternates: { canonical: "https://morefusion.in/pdf-tools" },
};

function PdfCardArt({ operation }: { operation: (typeof pdfTools)[number]["slug"] }) {
  const Icon = pdfIcons[operation];
  return <span className="mf-pdf-card-art" aria-hidden="true"><Icon size={27} strokeWidth={1.8}/></span>;
}

export default function PdfToolsHub() {
  return (
    <main className="edition mf-pdf">
      <PdfStudioNav />
      <header className="mf-pdf-heading mf-pdf-hero">
        <div>
          <p className="mf-pdf-kicker">MoreFusion / PDF Studio</p>
          <h1>Free PDF tools</h1>
          <p>Merge documents, extract individual pages, build a PDF from images, or save pages as JPGs. Your selected files stay on your device.</p>
        </div>
        <div className="mf-pdf-hero-icon" aria-hidden="true"><Icons.files size={58} strokeWidth={1.25}/></div>
      </header>
      <section className="mf-pdf-cards" aria-label="Available PDF tools">
        {pdfTools.map((tool) => (
          <Link key={tool.slug} href={"/pdf-tools/" + tool.slug} className="mf-pdf-tool" data-pdf-card={tool.slug}>
            <PdfCardArt operation={tool.slug} />
            <div className="mf-pdf-tool-copy">
              <p className="mf-pdf-format">{tool.format}</p>
              <h2>{tool.label}</h2>
              <p>{tool.description}</p>
            </div>
            <span className="mf-pdf-cta" aria-hidden="true"><Icons.arrowRight size={20}/></span>
          </Link>
        ))}
      </section>
      <p className="mf-pdf-after"><span>Choose a PDF tool to begin.</span><Link href="/tools">Browse all browser tools <span aria-hidden="true"><Icons.arrowRight size={20}/></span></Link></p>
    </main>
  );
}
