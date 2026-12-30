import type { Metadata } from "next";
import Link from "next/link";
import DimensionalIcon from "@/components/ui/DimensionalIcon";
import { Icons } from "@/lib/icons";
import { PdfStudioNav, pdfTools } from "./workspace";

export const metadata: Metadata = {
  openGraph: {url: 'https://morefusion.in/pdf-tools', title: 'PDF Studio — Merge, split and convert files', description: 'Merge PDF files, extract selected pages, turn images into PDF or export PDF pages to JPG locally.', images: ["https://morefusion.in/logo.png"]},
  twitter: {card:"summary_large_image",title: 'PDF Studio — Merge, split and convert files',description: 'Merge PDF files, extract selected pages, turn images into PDF or export PDF pages to JPG locally.',images:["https://morefusion.in/logo.png"]},


  title: "PDF Studio | Merge, split and convert PDF files",
  description: "Merge PDF files, extract selected pages, turn JPG, PNG or WebP into PDF, or save PDF pages as JPG. The tools process your files on your device.",
  alternates: { canonical: "https://morefusion.in/pdf-tools" },
};

function PdfCardArt({ operation }: { operation: (typeof pdfTools)[number]["slug"] }) {
  const name = {"merge-pdf":"files","jpg-to-pdf":"imagePlus","pdf-to-jpg":"fileImage","split-pdf":"scissors"}[operation];
  return <span className="mf-pdf-card-art" aria-hidden="true"><DimensionalIcon name={name}/></span>;
}

export default function PdfToolsHub() {
  return (
    <main className="edition mf-pdf mf-pdf-hub">
      <PdfStudioNav />
      <header className="mf-pdf-heading mf-pdf-hero">
        <div>
          <p className="mf-pdf-kicker">MOREFUSION / PDF WORKSPACE</p>
          <h1>PDF tools without uploads.</h1>
          <p>Combine documents, extract pages or convert files directly on your device.</p>
        </div>
        <div className="mf-pdf-trust"><DimensionalIcon name="files"/><span><Icons.shieldCheck size={18} aria-hidden="true"/> Files stay in your browser</span></div>
      </header>
      <div className="mf-pdf-workflow">
        <div className="mf-pdf-action-groups">
          {[
            {title:"Combine or create",description:"Build one PDF from multiple files.",slugs:["merge-pdf","jpg-to-pdf"]},
            {title:"Extract or convert",description:"Take out the pages or images you need.",slugs:["split-pdf","pdf-to-jpg"]},
          ].map(group=><section key={group.title} className="mf-pdf-action-group">
            <header><h2>{group.title}</h2><p>{group.description}</p></header>
            <div className="mf-pdf-cards">
              {group.slugs.map(slug=>pdfTools.find(tool=>tool.slug===slug)!).map(tool=>(
                <Link key={tool.slug} href={"/pdf-tools/"+tool.slug} className="mf-pdf-tool" data-pdf-card={tool.slug}>
                  <PdfCardArt operation={tool.slug}/>
                  <div className="mf-pdf-tool-copy"><p className="mf-pdf-format">{tool.format}</p><h3>{tool.label}</h3><p>{tool.description}</p></div>
                  <span className="mf-pdf-cta" aria-hidden="true"><Icons.arrowRight size={20}/></span>
                </Link>
              ))}
            </div>
          </section>)}
        </div>
        <aside className="mf-pdf-process">
          <h2>How it works</h2>
          <ol>
            <li><span><Icons.files size={19} aria-hidden="true"/></span><div><strong>Choose a tool and file</strong><p>Pick a PDF operation and select the files from your device.</p></div></li>
            <li><span><Icons.settings size={19} aria-hidden="true"/></span><div><strong>Set your preferences</strong><p>Arrange the documents, choose pages or select output quality as needed.</p></div></li>
            <li><span><Icons.download size={19} aria-hidden="true"/></span><div><strong>Download the result</strong><p>Get the processed PDF or images directly from your browser.</p></div></li>
          </ol>
          <div className="mf-pdf-privacy"><Icons.shieldCheck size={23} aria-hidden="true"/><div><strong>Local processing</strong><p>We do not send selected PDF files to our servers. File limits are shown in each tool.</p></div></div>
        </aside>
      </div>
      <p className="mf-pdf-after"><span>Choose a PDF tool to begin.</span><Link href="/tools">Browse all browser tools <span aria-hidden="true"><Icons.arrowRight size={20}/></span></Link></p>
    </main>
  );
}
