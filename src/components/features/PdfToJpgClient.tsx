"use client";

import React, { useState, useRef, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import { toast } from "sonner";

interface RenderedPage {
  pageNumber: number;
  url: string;
}

export default function PdfToJpgClient() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const [isRendering, setIsRendering] = useState(false);
  const [progress, setProgress] = useState("");
  const [scale, setScale] = useState<number>(2.0); // Default 2.0x scale (high quality)
  const [dragActive, setDragActive] = useState(false);
  const renderingRef = useRef(false);

  const [error, setError] = useState("");
  const outputUrls = useRef(new Set<string>());

  useEffect(() => {
    const urls = outputUrls.current;
    return () => {
      for (const url of urls) URL.revokeObjectURL(url);
      urls.clear();
    };
  }, []);

  const processFile = (selectedFile: File) => {
    if (renderingRef.current) return;
    if ((selectedFile.type !== "application/pdf" && !selectedFile.name.toLowerCase().endsWith(".pdf")) || selectedFile.size === 0) {
      setError("Choose a nonempty PDF file.");
      return;
    }
    if (selectedFile.size > 30 * 1024 * 1024) {
      setError("Choose a PDF that is 30 MB or smaller.");
      return;
    }
    setError("");
    setFile(selectedFile);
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
    if (!file || renderingRef.current) return;
    renderingRef.current = true;
    setError("");
    setIsRendering(true);
    setProgress("Loading PDF renderer…");
    const rendered: RenderedPage[] = [];
    let task: import("pdfjs-dist").PDFDocumentLoadingTask | undefined;
    try {
      const base = "/vendor/pdfjs/";
      const modulePath = base + "pdf.min.mjs";
      const pdfjs: typeof import("pdfjs-dist") = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ modulePath);
      pdfjs.GlobalWorkerOptions.workerSrc = base + "pdf.worker.min.mjs";
      task = pdfjs.getDocument({
        data: new Uint8Array(await file.arrayBuffer()),
        cMapUrl: base + "cmaps/",
        cMapPacked: true,
        standardFontDataUrl: base + "standard_fonts/",
        iccUrl: base + "iccs/",
        wasmUrl: base + "wasm/",
        stopAtErrors: true,
        canvasMaxAreaInBytes: 48_000_000,
      });
      const documentProxy = await task.promise;
      if (documentProxy.numPages > 30) {
        setError("Convert up to 30 pages at a time. Split this PDF into smaller files first.");
        return;
      }
      let outputSize = 0;
      for (let pageNumber = 1; pageNumber <= documentProxy.numPages; pageNumber++) {
        setProgress("Rendering page " + pageNumber + " of " + documentProxy.numPages + "…");
        const page = await documentProxy.getPage(pageNumber);
        const canvas = document.createElement("canvas");
        try {
          const viewport = page.getViewport({ scale });
          const width = Math.ceil(viewport.width);
          const height = Math.ceil(viewport.height);
          if (!Number.isFinite(width * height) || width < 1 || height < 1 ||
            width * height > 12_000_000 || Math.max(width, height) > 8192) {
            throw new RangeError("PDF page is too large at this resolution. Choose a lower quality.");
          }
          canvas.width = width;
          canvas.height = height;
          await page.render({ canvas, viewport, background: "#fff" }).promise;
          const jpeg = await new Promise<Blob>((resolve, reject) => canvas.toBlob(
            (blob) => blob ? resolve(blob) : reject(new Error("Image export failed")), "image/jpeg", 0.92
          ));
          outputSize += jpeg.size;
          if (outputSize > 60 * 1024 * 1024) {
            throw new RangeError("The JPG output exceeds 60 MB. Choose a lower quality or a shorter document.");
          }
          const url = URL.createObjectURL(jpeg);
          outputUrls.current.add(url);
          rendered.push({ pageNumber, url });
        } finally {
          page.cleanup();
          canvas.width = canvas.height = 0;
        }
      }
      setPages(rendered);
      toast.success("Converted " + rendered.length + " pages to JPG.");
    } catch (error) {
      const passwordProtected = error instanceof Error && error.name === "PasswordException";
      for (const page of rendered) {
        URL.revokeObjectURL(page.url);
        outputUrls.current.delete(page.url);
      }
      setError(passwordProtected ? "Remove the PDF password before converting." :
        error instanceof RangeError ? error.message : "Could not render this PDF. Try an unlocked, valid PDF or a lower quality.");
    } finally {
      try { await task?.destroy(); } catch { /* Ignore cleanup errors. */ } finally {
        renderingRef.current = false;
        setIsRendering(false);
        setProgress("");
      }
    }
  };

  const downloadPage = (url: string, pageNum: number) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = `${file?.name.replace(/\.pdf$/i, "")}_page_${pageNum}.jpg`;
    link.click();
    toast.success(`Downloading Page ${pageNum}...`);
  };

  const downloadAll = () => {
    pages.forEach((page, idx) => {
      // Small sequential delay to prevent browser blockages on multiple concurrent downloads
      setTimeout(() => {
        downloadPage(page.url, page.pageNumber);
      }, idx * 300);
    });
  };

  const clearAll = () => {
    renderingRef.current = false;
    for (const url of outputUrls.current) URL.revokeObjectURL(url);
    outputUrls.current.clear();
    setError("");
    setFile(null);
    setPages([]);
    toast.info("Cleared workspace.");
  };

  return (
    <div className="mf-pdf-editor">
      {/* Upload zone and renders */}
      <div className="mf-pdf-stage">
        {error && <p role="alert" className="break-words rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-200">{error}</p>}
        {!file ? (
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`mf-pdf-drop ${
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
                e.currentTarget.value = "";
              }}
              className="block max-w-full mx-auto mb-4"
              aria-describedby="pdf-jpg-limit"
            />

            <div className="mf-pdf-drop-copy">
              <div className="mf-pdf-drop-icon">
                <Icons.download className="w-6 h-6" />
              </div>
              <div>
                <label
                  htmlFor="pdf-upload"
                  className="text-2xl font-black text-white cursor-pointer hover:text-primary transition-colors tracking-tight block mb-2"
                >
                  Choose a PDF file
                </label>
                <p className="text-slate-400 font-medium text-lg">
                  or drag and drop your file here
                </p>
              </div>
              <p id="pdf-jpg-limit" className="text-slate-400 text-sm">
                Up to 30 pages and 30 MB per PDF. Files stay in this browser.
              </p>
            </div>
          </div>
        ) : (
          <div className="mf-pdf-stack">
            {/* Loaded file stats */}
            <GlassCard className="p-8 border-white/10 flex flex-wrap items-center justify-between gap-2">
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
              <div className="mf-pdf-stack">
                <div className="flex flex-wrap items-center justify-between gap-2">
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
                          src={p.url}
                          loading="lazy"
                          alt={`Page ${p.pageNumber}`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-black uppercase text-primary tracking-widest">
                          Page {p.pageNumber}
                        </span>
                        <button
                          onClick={() => downloadPage(p.url, p.pageNumber)}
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
      <div className="mf-pdf-settings">
        <GlassCard className="p-5 space-y-4 border-white/10">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white tracking-tight">
              Conversion Config
            </h3>
            <p className="text-sm font-bold text-slate-400">
              Choose how large the JPGs should be.
            </p>
          </div>

          {/* Quality Scale Options */}
          <div className="mf-pdf-stack">
            <label className="text-sm font-black uppercase tracking-wider text-white block">
              Render scale
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "1.0x", value: 1.0, desc: "Smaller" },
                { label: "2.0x", value: 2.0, desc: "Balanced" },
                { label: "3.0x", value: 3.0, desc: "Sharper" }
              ].map((opt) => {
                const isSel = scale === opt.value;
                return (
                  <button
                    key={opt.value}
                    disabled={isRendering || pages.length > 0}
                    onClick={() => setScale(opt.value)}
                    aria-pressed={scale === opt.value}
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
              <div className="mf-pdf-stack">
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
                className="mf-pdf-submit w-full min-h-12 text-base rounded-xl disabled:opacity-40 disabled:pointer-events-none"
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
