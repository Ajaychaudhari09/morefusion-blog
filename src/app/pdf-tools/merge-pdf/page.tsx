import type { Metadata } from "next";
import MergePdfClient from "@/components/features/MergePdfClient";
import { PdfWorkspace, pdfTools } from "../workspace";

export const metadata: Metadata = {
  openGraph: {url: 'https://morefusion.in/pdf-tools/merge-pdf', title: 'Merge PDF files', description: 'Combine and reorder PDF documents directly in your browser.', images: ["https://morefusion.in/logo.png"]},
  twitter: {card:"summary_large_image",title: 'Merge PDF files',description: 'Combine and reorder PDF documents directly in your browser.',images:["https://morefusion.in/logo.png"]},

  title: "Merge PDF files online",
  description: "Combine PDFs on your device. Reorder files and download one document.",
  alternates: { canonical: "https://morefusion.in/pdf-tools/merge-pdf" },
};

export default function Page() {
  return (
    <PdfWorkspace tool={pdfTools[0]} steps={["Choose at least two PDFs.", "Move documents up or down to set their order.", "Select Merge Documents to download one PDF."]}
      note="Use unlocked PDFs. Forms and signatures may not carry over when pages are copied. Keep the originals.">
      <MergePdfClient />
    </PdfWorkspace>
  );
}
