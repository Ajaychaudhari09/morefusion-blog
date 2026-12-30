import type { Metadata } from "next";
import PdfToJpgClient from "@/components/features/PdfToJpgClient";
import { PdfWorkspace, pdfTools } from "../workspace";

export const metadata: Metadata = {
  openGraph: {url: 'https://morefusion.in/pdf-tools/pdf-to-jpg', title: 'PDF to JPG', description: 'Convert PDF pages to JPEG images in your browser.', images: ["https://morefusion.in/logo.png"]},
  twitter: {card:"summary_large_image",title: 'PDF to JPG',description: 'Convert PDF pages to JPEG images in your browser.',images:["https://morefusion.in/logo.png"]},

  title: "Convert PDF pages to JPG",
  description: "Save PDF pages as JPG images in your browser. Supports unlocked PDFs up to 30 MB and 30 pages.",
  alternates: { canonical: "https://morefusion.in/pdf-tools/pdf-to-jpg" },
};

export default function Page() {
  return (
    <PdfWorkspace tool={pdfTools[2]} steps={["Choose an unlocked PDF.", "Select an image quality and render the pages.", "Download any page or use Download All JPGs."]}
      note="If a page is too large at the selected quality, try a lower setting. Your browser may ask for permission to download multiple files.">
      <PdfToJpgClient />
    </PdfWorkspace>
  );
}
