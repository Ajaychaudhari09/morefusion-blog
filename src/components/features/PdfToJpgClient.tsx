"use client";

import React, { useState, useRef } from "react";
import { Icons } from "@/lib/icons";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import { toast } from "sonner";

interface RenderedPage {
  pageNumber: number;
  dataUrl: string;
}

export default function PdfToJpgClient() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [isRendering, setIsRendering] = useState(false);
  const [progress, setProgress] = useState("");
  const [scale, setScale] = useState<number>(2.0); // Default 2.0x scale (high quality)
  const [dragActive, setDragActive] = useState(false);
  const renderingRef = useRef(false);

  // Dynamically load PDF.js library from CDN
  const loadPdfJs = async (): Promise<any> => {
    if ((window as any).pdfjsLib) {
      return (window as any).pdfjsLib;
    }

    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.min.js";
      script.onload = () => {
        const pdfjsLib = (window as any).pdfjsLib;
        pdfjsLib.GlobalWorkerOptions.workerSrc =
          "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js";
        resolve(pdfjsLib);
      };
      script.onerror = () => {
        reject(new Error("Failed to load PDF.js library from CDN."));
      };
      document.head.appendChild(script);
    });
  };

  const processFile = async (selectedFile: File) => {
    if (selectedFile.type !== "application/pdf" && !selectedFile.name.endsWith(".pdf")) {
      toast.error("Please upload a valid PDF document.");
      return;
    }

    setFile(selectedFile);
    setPages([]);
    renderingRef.current = false;
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const startRendering = async () => {
    if (!file) {
      toast.error("Please upload a PDF file first.");
      return;
    }

    setIsRendering(true);
    renderingRef.current = true;
    setProgress("Initializing conversion engine...");

    try {
      const pdfjsLib = await loadPdfJs();
      const fileReader = new FileReader();

      fileReader.onload = async (e) => {
        try {
          const typedarray = new Uint8Array(e.target?.result as ArrayBuffer);
          const pdfDoc = await pdfjsLib.getDocument({ data: typedarray }).promise;
          const totalPages = pdfDoc.numPages;
          const renderedPagesList: RenderedPage[] = [];

          for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
            if (!renderingRef.current) break; // User cancelled or cleared
            setProgress(`Rendering page ${pageNum} of ${totalPages}...`);

            const page = await pdfDoc.getPage(pageNum);
            const viewport = page.getViewport({ scale });
            const canvas = document.createElement("canvas");
            const context = canvas.getContext("2d");

            if (!context) {
              throw new Error("Failed to create 2D canvas context.");
            }

            canvas.height = viewport.height;
            canvas.width = viewport.width;

            await page.render({
              canvasContext: context,
              viewport: viewport
            }).promise;

            const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
            renderedPagesList.push({
              pageNumber: pageNum,
              dataUrl
            });
          }

          if (renderingRef.current) {
            setPages(renderedPagesList);
            toast.success(`Successfully converted ${renderedPagesList.length} page(s) to JPG.`);
          }
        } catch (error) {
          console.error("PDF parsing/rendering failed:", error);
          toast.error("An error occurred during PDF conversion.");
        } finally {
          setIsRendering(false);
          setProgress("");
        }
      };

      fileReader.readAsArrayBuffer(file);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to load conversion engine.");
      setIsRendering(false);
      setProgress("");
    }
  };

  const downloadPage = (dataUrl: string, pageNum: number) => {
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${file?.name.replace(".pdf", "")}_page_${pageNum}.jpg`;
    link.click();
    toast.success(`Downloading Page ${pageNum}...`);
  };

  const downloadAll = () => {
    pages.forEach((page, idx) => {
      // Small sequential delay to prevent browser blockages on multiple concurrent downloads
      setTimeout(() => {
        downloadPage(page.dataUrl, page.pageNumber);
      }, idx * 300);
    });
  };

  const clearAll = () => {
    renderingRef.current = false;
    setFile(null);
    setPages([]);
    toast.info("Cleared workspace.");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Upload zone and renders */}
      <div className="lg:col-span-8 space-y-8">
        {!file ? (
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed p-12 rounded-[2.5rem] text-center transition-all duration-500 ${
              dragActive
                ? "border-primary bg-primary/5 scale-[0.99] shadow-2xl"
                : "border-slate-800 bg-white/5 hover:border-primary/45"
            }`}
          >
            <input
              type="file"
              id="pdf-upload"
              accept=".pdf,application/pdf"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) processFile(e.target.files[0]);
              }}
              className="hidden"
            />

            <div className="max-w-md mx-auto space-y-6">
              <div className="w-20 h-20 bg-primary/10 text-primary flex items-center justify-center rounded-3xl mx-auto shadow-inner">
                <Icons.download className="w-10 h-10 animate-bounce" />
              </div>
              <div>
                <label
                  htmlFor="pdf-upload"
                  className="text-2xl font-black text-white cursor-pointer hover:text-primary transition-colors tracking-tight block mb-2"
                >
                  Upload a PDF Document
                </label>
                <p className="text-slate-400 font-medium text-lg">
                  or drag and drop your file here
                </p>
              </div>
              <p className="text-slate-500 text-xs uppercase tracking-widest font-black">
                Processed locally in browser memory (No server uploads)
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Loaded file stats */}
            <GlassCard className="p-8 border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-6 min-w-0 pr-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Icons.fileText className="w-8 h-8" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest block mb-0.5">
                    Target Document
                  </span>
                  <h3 className="text-white font-black truncate text-lg tracking-tight mb-0.5">
                    {file.name}
                  </h3>
                  <p className="text-slate-400 font-bold text-xs">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>

              {!isRendering && pages.length === 0 && (
                <button
                  onClick={clearAll}
                  className="btn-premium px-5 py-2.5 rounded-xl border-rose-900/30 text-rose-500 hover:bg-rose-500/10 text-sm font-bold bg-transparent"
                >
                  Clear File
                </button>
              )}
            </GlassCard>

            {/* Rendered pages Grid preview */}
            {pages.length > 0 && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black text-white tracking-tight">
                    Rendered Pages ({pages.length})
                  </h3>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={clearAll}
                      className="btn-premium px-5 py-2.5 rounded-xl border-white/10 text-slate-300 hover:bg-white/5 text-sm font-bold bg-transparent"
                    >
                      Reset Workspace
                    </button>
                    <button
                      onClick={downloadAll}
                      className="btn-primary px-6 py-2.5 rounded-xl text-sm font-black flex items-center gap-2"
                    >
                      <Icons.download className="w-4 h-4" /> Download All JPGs
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {pages.map((p) => (
                    <GlassCard
                      key={p.pageNumber}
                      className="p-6 border-white/10 relative overflow-hidden group flex flex-col justify-between"
                    >
                      <div className="aspect-[3/4] w-full relative rounded-xl overflow-hidden bg-slate-900 border border-white/5 mb-6">
                        <img
                          src={p.dataUrl}
                          alt={`Page ${p.pageNumber}`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black uppercase text-primary tracking-widest">
                          Page {p.pageNumber}
                        </span>
                        <button
                          onClick={() => downloadPage(p.dataUrl, p.pageNumber)}
                          className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:bg-primary hover:text-white hover:border-primary transition-all"
                          aria-label={`Download Page ${p.pageNumber} JPG`}
                        >
                          <Icons.download className="w-5 h-5" />
                        </button>
                      </div>
                    </GlassCard>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Render options */}
      <div className="lg:col-span-4 sticky top-32">
        <GlassCard className="p-8 md:p-10 space-y-10 border-white/10">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white tracking-tight">
              Conversion Config
            </h3>
            <p className="text-sm font-bold text-slate-400">
              Configure page rendering parameters.
            </p>
          </div>

          {/* Quality Scale Options */}
          <div className="space-y-4">
            <label className="text-sm font-black uppercase tracking-wider text-white block">
              Output Quality (DPI)
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "1.0x", value: 1.0, desc: "Fast (96 DPI)" },
                { label: "2.0x", value: 2.0, desc: "High (192 DPI)" },
                { label: "3.0x", value: 3.0, desc: "Ultra HD" }
              ].map((opt) => {
                const isSel = scale === opt.value;
                return (
                  <button
                    key={opt.value}
                    disabled={isRendering || pages.length > 0}
                    onClick={() => setScale(opt.value)}
                    className={`py-3 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      isSel
                        ? "bg-slate-900 text-white border-white/20 shadow-lg shadow-black/30"
                        : "border-white/10 text-slate-400 hover:bg-white/5 hover:border-white/20"
                    }`}
                  >
                    <span className="font-bold text-sm">{opt.label}</span>
                    <span className="text-[9px] opacity-70 mt-0.5">{opt.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compile Button */}
          <div className="pt-4 border-t border-white/10">
            {isRendering ? (
              <div className="space-y-4">
                <div className="h-16 w-full bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center text-slate-300 font-black text-sm uppercase tracking-widest">
                  <Icons.loader className="w-5 h-5 animate-spin mr-2 text-primary" />
                  Processing...
                </div>
                <p className="text-xs text-center text-slate-500 font-bold animate-pulse">
                  {progress}
                </p>
              </div>
            ) : (
              <LiquidButton
                onClick={startRendering}
                disabled={!file || pages.length > 0}
                className="w-full h-16 text-lg rounded-2xl shadow-xl shadow-primary/25 disabled:opacity-40 disabled:pointer-events-none"
              >
                Render PDF Pages
                <Icons.zap className="w-5 h-5 ml-2" />
              </LiquidButton>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
