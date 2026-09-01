"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import { toast } from "sonner";

interface PdfFile {
  id: string;
  name: string;
  size: number;
  arrayBuffer: ArrayBuffer;
}

// Dynamically load pdf-lib from CDN or window
async function loadPdfLib(): Promise<any> {
  if (typeof window !== "undefined" && (window as any).PDFLib) {
    return (window as any).PDFLib;
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
    script.onload = () => {
      if ((window as any).PDFLib) {
        resolve((window as any).PDFLib);
      } else {
        reject(new Error("pdf-lib failed to initialize."));
      }
    };
    script.onerror = () => reject(new Error("Failed to load PDF processing engine."));
    document.head.appendChild(script);
  });
}

export default function MergePdfClient() {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [isMerging, setIsMerging] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFiles = async (fileList: FileList) => {
    const pdfsArray = Array.from(fileList).filter(
      (file) => file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")
    );
    if (pdfsArray.length === 0) {
      toast.error("Please select valid PDF documents.");
      return;
    }

    try {
      const newFiles: PdfFile[] = [];

      for (let i = 0; i < pdfsArray.length; i++) {
        const file = pdfsArray[i];
        await new Promise<void>((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            try {
              const arrayBuffer = e.target?.result as ArrayBuffer;
              newFiles.push({
                id: Math.random().toString(36).substring(2, 9),
                name: file.name,
                size: file.size,
                arrayBuffer,
              });
            } catch (err) {
              console.error(err);
            } finally {
              resolve();
            }
          };
          reader.readAsArrayBuffer(file);
        });
      }

      if (newFiles.length > 0) {
        setFiles((prev) => [...prev, ...newFiles]);
        toast.success(`Loaded ${newFiles.length} PDF(s) successfully.`);
      }
    } catch (err: any) {
      toast.error(err.message || "Failed to load PDF document.");
    }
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
      handleFiles(e.dataTransfer.files);
    }
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    setFiles((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[index - 1];
      next[index - 1] = temp;
      return next;
    });
  };

  const moveDown = (index: number) => {
    setFiles((prev) => {
      if (index === prev.length - 1) return prev;
      const next = [...prev];
      const temp = next[index];
      next[index] = next[index + 1];
      next[index + 1] = temp;
      return next;
    });
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
    toast.info("Document removed.");
  };

  const clearAll = () => {
    setFiles([]);
    toast.info("Cleared workspace.");
  };

  const executeMerge = async () => {
    if (files.length < 2) {
      toast.error("Please upload at least 2 PDF files to merge.");
      return;
    }

    setIsMerging(true);
    toast.info("Merging PDF files locally in browser...");

    try {
      const PDFLib = await loadPdfLib();
      const mergedPdf = await PDFLib.PDFDocument.create();

      for (let i = 0; i < files.length; i++) {
        const fileObj = files[i];
        const srcPdf = await PDFLib.PDFDocument.load(fileObj.arrayBuffer, {
          ignoreEncryption: true,
        });
        const pageIndices = srcPdf.getPageIndices();
        const copiedPages = await mergedPdf.copyPages(srcPdf, pageIndices);
        copiedPages.forEach((page: any) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([mergedPdfBytes], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "morefusion-merged.pdf";
      link.click();
      URL.revokeObjectURL(link.href);

      toast.success("PDFs merged successfully! Check your downloads.");
    } catch (error) {
      console.error("PDF merge failed:", error);
      toast.error("Failed to merge PDF files. Ensure files are not password-encrypted.");
    } finally {
      setIsMerging(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Upload and list column */}
      <div className="lg:col-span-8 space-y-8">
        {/* Drag and Drop Zone */}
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
            id="pdf-upload-files"
            multiple
            accept=".pdf,application/pdf"
            onChange={(e) => {
              if (e.target.files) handleFiles(e.target.files);
            }}
            className="hidden"
          />

          <div className="max-w-md mx-auto space-y-6">
            <div className="w-20 h-20 bg-primary/10 text-primary flex items-center justify-center rounded-3xl mx-auto shadow-inner">
              <Icons.download className="w-10 h-10 animate-bounce" />
            </div>
            <div>
              <label
                htmlFor="pdf-upload-files"
                className="text-2xl font-black text-white cursor-pointer hover:text-primary transition-colors tracking-tight block mb-2"
              >
                Upload PDF Documents
              </label>
              <p className="text-slate-400 font-medium text-lg">
                or drag and drop multiple files here
              </p>
            </div>
            <p className="text-slate-500 text-xs uppercase tracking-widest font-black">
              Supports standard PDFs (Local Assembly Only)
            </p>
          </div>
        </div>

        {/* Listing uploaded PDFs */}
        {files.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-white tracking-tight">
                Documents to Merge ({files.length})
              </h3>
              <button
                onClick={clearAll}
                className="btn-premium px-5 py-2.5 rounded-xl border-rose-900/30 text-rose-500 hover:bg-rose-500/10 text-sm font-bold bg-transparent cursor-pointer"
              >
                <Icons.trash className="w-4 h-4 mr-2" /> Clear All
              </button>
            </div>

            <div className="space-y-4">
              {files.map((fileObj, idx) => (
                <GlassCard
                  key={fileObj.id}
                  className="flex items-center justify-between p-6 border-white/10 relative overflow-hidden group hover:border-primary/20 hover:shadow-lg transition-all duration-300"
                >
                  <div className="flex items-center gap-6 min-w-0 pr-12">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 shrink-0">
                      <Icons.fileText className="w-6 h-6" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[9px] font-black text-primary uppercase tracking-widest block mb-0.5">
                        Document {idx + 1}
                      </span>
                      <h4 className="text-white font-black truncate text-base tracking-tight mb-0.5">
                        {fileObj.name}
                      </h4>
                      <p className="text-slate-400 font-bold text-xs">
                        {(fileObj.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>

                  {/* Move & Delete controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => moveUp(idx)}
                      disabled={idx === 0}
                      aria-label="Move Up"
                      className="w-8 h-8 rounded-lg bg-white/5 text-slate-400 hover:bg-primary hover:text-white disabled:opacity-20 disabled:pointer-events-none transition-all flex items-center justify-center border border-white/5 cursor-pointer"
                    >
                      <Icons.chevronUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveDown(idx)}
                      disabled={idx === files.length - 1}
                      aria-label="Move Down"
                      className="w-8 h-8 rounded-lg bg-white/5 text-slate-400 hover:bg-primary hover:text-white disabled:opacity-20 disabled:pointer-events-none transition-all flex items-center justify-center border border-white/5 cursor-pointer"
                    >
                      <Icons.chevronDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeFile(fileObj.id)}
                      aria-label="Delete File"
                      className="w-8 h-8 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-600 hover:text-white transition-all flex items-center justify-center border border-rose-500/20 cursor-pointer"
                    >
                      <Icons.trash className="w-4 h-4" />
                    </button>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Merging console */}
      <div className="lg:col-span-4 sticky top-32">
        <GlassCard className="p-8 md:p-10 space-y-10 border-white/10">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white tracking-tight">
              Action Panel
            </h3>
            <p className="text-sm font-bold text-slate-400">
              Process document assembly.
            </p>
          </div>

          <div className="space-y-4 text-xs font-semibold text-slate-400 leading-relaxed">
            <p className="flex gap-2">
              <Icons.check className="w-4 h-4 text-primary shrink-0" />
              <span>Drag files to order pages correctly</span>
            </p>
            <p className="flex gap-2">
              <Icons.check className="w-4 h-4 text-primary shrink-0" />
              <span>Combines multi-page files in order</span>
            </p>
            <p className="flex gap-2">
              <Icons.check className="w-4 h-4 text-primary shrink-0" />
              <span>Runs 100% locally on your machine</span>
            </p>
          </div>

          <div className="pt-4 border-t border-white/10">
            {isMerging ? (
              <button
                disabled
                className="w-full h-16 bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 font-black text-sm uppercase tracking-widest rounded-2xl"
              >
                <Icons.loader className="w-5 h-5 animate-spin mr-2 text-primary" />
                Merging PDFs...
              </button>
            ) : (
              <LiquidButton
                onClick={executeMerge}
                disabled={files.length < 2}
                className="w-full h-16 text-lg rounded-2xl shadow-xl shadow-primary/25 disabled:opacity-40 disabled:pointer-events-none"
              >
                Merge Documents
                <Icons.zap className="w-5 h-5 ml-2" />
              </LiquidButton>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
