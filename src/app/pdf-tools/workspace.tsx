import Link from "next/link";
import type { ReactNode } from "react";
import { Icons } from "@/lib/icons";
export const pdfIcons = {"merge-pdf": Icons.files, "jpg-to-pdf": Icons.imagePlus, "pdf-to-jpg": Icons.fileImage, "split-pdf": Icons.scissors};

export const pdfTools = [
  { slug: "merge-pdf", label: "Merge PDF", title: "Merge PDF files", action: "Combine documents", description: "Set the order of your PDFs and download them as one file.", format: "PDF → PDF", limits: "20 files · 25 MB each · 75 MB total · 300 pages total" },
  { slug: "jpg-to-pdf", label: "Images to PDF", title: "Turn images into a PDF", action: "Create a document", description: "Combine JPG, PNG or WebP images into one PDF, one image per page.", format: "JPG / PNG / WEBP → PDF", limits: "30 images · 12 MB each · 60 MB total · 24 megapixels each" },
  { slug: "pdf-to-jpg", label: "PDF to JPG", title: "Turn PDF pages into JPGs", action: "Extract page images", description: "Preview pages at your chosen quality and save them as JPEG images.", format: "PDF → JPG", limits: "30 MB per PDF · 30 pages · 60 MB output" },
  { slug: "split-pdf", label: "Split PDF", title: "Extract selected PDF pages", action: "Extract pages", description: "Choose page ranges and download a new PDF with only the selected pages.", format: "PDF → PDF", limits: "25 MiB per PDF · 300 pages" },
] as const;
type Tool = (typeof pdfTools)[number];

export function PdfStudioNav({ selected }: { selected?: Tool["slug"] }) {
  return (
    <nav className="mf-pdf-nav" aria-label="PDF Studio navigation">
      <Link href="/pdf-tools" aria-current={!selected ? "page" : undefined}><Icons.grid size={16} aria-hidden="true"/> Overview</Link>
      {pdfTools.map((tool) => {const Icon = pdfIcons[tool.slug]; return (
        <Link key={tool.slug} href={"/pdf-tools/" + tool.slug} aria-current={selected === tool.slug ? "page" : undefined}>
          <Icon size={16} aria-hidden="true"/> {tool.label}
        </Link>
      );})}
    </nav>
  );
}

export function PdfWorkspace({ tool, children, steps, note }: {
  tool: Tool; children: ReactNode; steps: readonly string[]; note: string;
}) {
  return (
    <main className="edition mf-pdf mf-pdf-workspace">
      <PdfStudioNav selected={tool.slug} />
      <header className="mf-pdf-heading">
        <div>
          <p className="mf-pdf-kicker">PDF Studio / {tool.action}</p>
          <h1>{tool.title}</h1>
          <p>{tool.description}</p>
        </div>
        <div className="mf-pdf-spec">
          <span className="mf-pdf-private"><Icons.shieldCheck size={16} aria-hidden="true"/> Processed on this device</span>
          <span>{tool.limits}</span>
        </div>
      </header>
      <section className="mf-pdf-panel" aria-label={tool.title}>
        {children}
      </section>
      <section className="mf-pdf-help" aria-labelledby="pdf-guide-title">
        <div>
          <p className="mf-pdf-kicker">Quick guide</p>
          <h2 id="pdf-guide-title">From file to download</h2>
          <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
        </div>
        <div><h3 className="mf-icon-label"><Icons.info size={18} aria-hidden="true"/> Before you start</h3><p>{note}</p></div>
      </section>
    </main>
  );
}
