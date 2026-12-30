import type { Metadata } from "next";
import JpgToPdfClient from "@/components/features/JpgToPdfClient";
import { PdfWorkspace, pdfTools } from "../workspace";

export const metadata: Metadata = {
  openGraph: {url: 'https://morefusion.in/pdf-tools/jpg-to-pdf', title: 'Images to PDF', description: 'Turn JPG, PNG or WebP files into a multi-page PDF.', images: ["https://morefusion.in/logo.png"]},
  twitter: {card:"summary_large_image",title: 'Images to PDF',description: 'Turn JPG, PNG or WebP files into a multi-page PDF.',images:["https://morefusion.in/logo.png"]},

  title: "Convert JPG, PNG or WebP to PDF",
  description: "Turn images into a multi-page PDF locally, with control over size, margins and orientation.",
  alternates: { canonical: "https://morefusion.in/pdf-tools/jpg-to-pdf" },
};

export default function Page() {
  return (
    <PdfWorkspace tool={pdfTools[1]} steps={["Choose your JPG, PNG or WebP images.", "Set the page order, paper size and margins.", "Select Compile PDF to download your document."]}
      note="Images are fitted to the page without cropping. Long sides over 2,400 pixels are reduced; transparent areas are filled white.">
      <JpgToPdfClient />
    </PdfWorkspace>
  );
}
