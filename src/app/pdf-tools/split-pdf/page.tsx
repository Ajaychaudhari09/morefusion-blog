import type {Metadata} from "next";
import SplitPdfClient from "@/components/features/SplitPdfClient";
import {PdfWorkspace,pdfTools} from "../workspace";
export const metadata: Metadata = {
  openGraph: {url: 'https://morefusion.in/pdf-tools/split-pdf', title: 'Split PDF and extract selected pages', description: 'Choose page ranges and download a new PDF locally.', images: ["https://morefusion.in/logo.png"]},
  twitter: {card:"summary_large_image",title: 'Split PDF and extract selected pages',description: 'Choose page ranges and download a new PDF locally.',images:["https://morefusion.in/logo.png"]},
  title:"Split PDF and extract selected pages",description:"Choose PDF page numbers or ranges and download a new PDF locally.",alternates:{canonical:"https://morefusion.in/pdf-tools/split-pdf"},};
export default function Page(){return <PdfWorkspace tool={pdfTools[3]} steps={["Choose a valid PDF.","Enter page numbers or ranges, e.g. 1, 3-5.","Extract pages to download a new PDF."]} note="Use unlocked PDFs. Signatures, forms and document-level metadata may not be preserved. Keep the original."><SplitPdfClient/></PdfWorkspace>;}
