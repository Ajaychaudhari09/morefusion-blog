"use client";
import { useState, useRef } from "react";
import { parsePdfPageSelection } from "@/lib/tool-calculations";
export default function SplitPdfClient() {
  const [doc,setDoc]=useState<File|null>(null),[count,setCount]=useState(0),[selection,setSelection]=useState("");
  const [busy,setBusy]=useState(false),[error,setError]=useState(""),[status,setStatus]=useState("");
  const generation=useRef(0);
  async function load(file?: File) {
    const gen=++generation.current;
    setDoc(null);setCount(0);setSelection("");setError("");setStatus("");
    if (!file) return;
    if ((!file.name.toLowerCase().endsWith(".pdf") && file.type!=="application/pdf") || file.size===0 || file.size>25*1024*1024) {setError("Choose a nonempty PDF of 25 MiB or less.");return;}
    setBusy(true);
    try {
      const {PDFDocument}=await import("pdf-lib"); const pdf=await PDFDocument.load(await file.arrayBuffer()); const n=pdf.getPageCount();
      if(gen!==generation.current)return;
      if(n<1||n>300) throw new Error("Use a PDF with 1–300 pages.");
      setDoc(file);setCount(n);setSelection("1");setStatus("Loaded "+n+" pages.");
    }catch(e){if(gen===generation.current)setError(e instanceof Error && e.message==="Use a PDF with 1–300 pages."?e.message:"Could not open this PDF. Use a valid, unlocked file.");}
    finally {if(gen===generation.current)setBusy(false);}
  }
  async function split(){
    if(!doc||busy)return;
    const pages=parsePdfPageSelection(selection,count);if(!pages){setError("Enter valid page numbers or ranges, e.g. 1, 3-5.");return;}
    setError("");setBusy(true);setStatus("Extracting pages…");
    try{
      const {PDFDocument}=await import("pdf-lib"); const original=await PDFDocument.load(await doc.arrayBuffer());const output=await PDFDocument.create();
      const copies=await output.copyPages(original,pages);copies.forEach(page=>output.addPage(page));
      const bytes=await output.save();const url=URL.createObjectURL(new Blob([new Uint8Array(bytes)],{type:"application/pdf"}));
      const a=document.createElement("a");a.href=url;a.download=doc.name.replace(/\.pdf$/i,"")+"-pages.pdf";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
      setStatus("Downloaded "+copies.length+" selected pages.");
    }catch{setError("Could not save the selected pages. Keep the original file.");setStatus("");}
    finally{setBusy(false);}
  }
  return <div className="space-y-5">
    <label className="block font-bold">Choose a PDF<input type="file" accept="application/pdf,.pdf" disabled={busy} className="block mt-2 w-full border rounded-xl p-4" onChange={e=>void load(e.target.files?.[0])}/></label>
    {doc&&<div className="space-y-3"><p>{doc.name} · {count} pages</p><label className="block font-bold">Pages to keep<input className="block mt-2 border rounded-xl p-3 w-full" aria-label="Pages to keep" value={selection} maxLength={1500} onChange={e=>{setSelection(e.target.value);setError("");}} placeholder="1, 3-5" disabled={busy}/></label><p>Use comma-separated page numbers and inclusive ranges. Pages are kept in the order entered; duplicates are removed.</p><button className="edition-button" onClick={()=>setSelection("1-"+count)} disabled={busy}>Select all</button><button className="btn-primary ml-3" disabled={busy||!selection.trim()} onClick={()=>void split()}>Extract pages</button></div>}
    <p role="status" aria-live="polite">{status||(busy?"Reading PDF…":"")}</p>{error&&<p role="alert" className="tool-error p-3">{error}</p>}
  </div>;
}
