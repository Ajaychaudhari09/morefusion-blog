import type { Metadata } from "next";
import Link from "next/link";
import { PdfStudioNav, pdfTools } from "./workspace";

export const metadata: Metadata = {
  openGraph: {url: 'https://morefusion.in/pdf-tools', title: 'PDF Studio — Merge, split and convert files', description: 'Merge PDF files, extract selected pages, turn images into PDF or export PDF pages to JPG locally.', images: ["https://morefusion.in/logo.png"]},
  twitter: {card:"summary_large_image",title: 'PDF Studio — Merge, split and convert files',description: 'Merge PDF files, extract selected pages, turn images into PDF or export PDF pages to JPG locally.',images:["https://morefusion.in/logo.png"]},


  title: "PDF Studio | Merge, split and convert PDF files",
  description: "Merge PDF files, extract selected pages, turn JPG, PNG or WebP into PDF, or save PDF pages as JPG. The tools process your files on your device.",
  alternates: { canonical: "https://morefusion.in/pdf-tools" },
};

function PdfCardArt({ operation }: { operation: (typeof pdfTools)[number]["slug"] }) {
  return (
    <span className="mf-pdf-card-art" aria-hidden="true">
      <svg viewBox="0 0 60 60" width="46" height="46" fill="none" focusable="false">
        {operation === "merge-pdf" ? <>
          <rect x="11" y="15" width="29" height="33" rx="4" fill="#9dc9ff" stroke="#2156c7" strokeWidth="2" transform="rotate(-13 11 15)" />
          <rect x="20" y="9" width="28" height="37" rx="4" fill="#f7fbff" stroke="#2156c7" strokeWidth="2" />
          <path d="M27 21h14m-14 6h14" stroke="#508bee" strokeWidth="2" strokeLinecap="round" />
          <circle cx="43" cy="43" r="10" fill="#1254dc" /><path d="M39 43h8m-4-4v8" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </> : operation === "jpg-to-pdf" ? <>
          <rect x="8" y="11" width="32" height="32" rx="5" fill="#a9d0ff" stroke="#2156c7" strokeWidth="2" />
          <path d="M10 35l9-10 8 8 4-4 7 7" stroke="#184cbe" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="29" cy="21" r="4" fill="white" />
          <rect x="27" y="27" width="25" height="24" rx="4" fill="#1452cd" />
          <text x="39.5" y="42" fill="white" textAnchor="middle" fontWeight="700" fontSize="9" fontFamily="system-ui">PDF</text>
        </> : operation === "split-pdf" ? <>
          <rect x="9" y="9" width="26" height="35" rx="4" fill="#f7fbff" stroke="#2156c7" strokeWidth="2" />
          <path d="M15 20h14m-14 6h14" stroke="#508bee" strokeWidth="2" strokeLinecap="round" />
          <path d="M22 45l16-15" stroke="#2156c7" strokeWidth="2" strokeDasharray="3 3" />
          <rect x="36" y="26" width="17" height="25" rx="3" fill="#1452cd" />
          <path d="M40 34h9m-9 5h9" stroke="white" strokeWidth="2" />
        </> : <>
          <rect x="10" y="8" width="31" height="39" rx="4" fill="#f7fbff" stroke="#2156c7" strokeWidth="2" />
          <path d="M17 19h17m-17 6h14" stroke="#508bee" strokeWidth="2" strokeLinecap="round" />
          <rect x="25" y="28" width="28" height="25" rx="5" fill="#1452cd" />
          <path d="M28 46l7-8 5 6 4-4 5 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy="35" r="2.2" fill="#c6e2ff" />
        </>}
      </svg>
    </span>
  );
}

export default function PdfToolsHub() {
  return (
    <main className="edition mf-pdf">
      <PdfStudioNav />
      <header className="mf-pdf-heading mf-pdf-hero">
        <div>
          <p className="mf-pdf-kicker">MoreFusion / PDF Studio</p>
          <h1>Make your PDFs<br className="mf-pdf-break" /> work for you.</h1>
          <p>Merge documents, extract individual pages, build a PDF from images, or save pages as JPGs. Your selected files stay on your device.</p>
        </div>
        <div className="mf-pdf-paper-art" aria-hidden="true"><i /><i /><i /></div>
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
            <span className="mf-pdf-cta" aria-hidden="true">→</span>
          </Link>
        ))}
      </section>
      <p className="mf-pdf-after"><span>Choose a PDF tool to begin.</span><Link href="/tools">Browse all browser tools <span aria-hidden="true">→</span></Link></p>
    </main>
  );
}
