"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import { toast } from "sonner";

interface PdfFile {
  id: string;
  name: string;
  size: number;
  file: File;
}

const MiB = 1024 * 1024;

export default function MergePdfClient() {
  const [files, setFiles] = useState<PdfFile[]>([]);
  const [isMerging, setIsMerging] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const [error, setError] = useState("");

  const handleFiles = (fileList: FileList) => {
    if (isMerging || fileList.length === 0) return;
    const pending = Array.from(fileList);
    if (pending.some((file) => (!file.name.toLowerCase().endsWith(".pdf") && file.type !== "application/pdf") || file.size === 0)) {
      setError("Choose nonempty PDF files only.");
    } else if (pending.some((file) => file.size > 25 * MiB)) {
      setError("Each PDF must be 25 MB or smaller.");
    } else if (files.length + pending.length > 20 ||
      [...files.map((item) => item.file), ...pending].reduce((sum, file) => sum + file.size, 0) > 75 * MiB) {
      setError("Choose up to 20 PDFs, with a combined size of at most 75 MB.");
    } else {
      setError("");
      setFiles([...files, ...pending.map((file) => ({ id: crypto.randomUUID(), name: file.name, size: file.size, file }))]);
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
    setError("");
    toast.info("Cleared workspace.");
  };

  const executeMerge = async () => {
    if (files.length < 2) {
      toast.error("Please upload at least 2 PDF files to merge.");
      return;
    }

    if (isMerging) return;
    setError("");
    setIsMerging(true);
    toast.info("Merging PDF files locally in browser...");

    try {
      const { PDFDocument } = await import("pdf-lib");
      const mergedPdf = await PDFDocument.create();

      let totalPages = 0;
      for (let i = 0; i < files.length; i++) {
        const fileObj = files[i];
        let srcPdf: Awaited<ReturnType<typeof PDFDocument.load>>;
        try {
          srcPdf = await PDFDocument.load(await fileObj.file.arrayBuffer());
        } catch {
          setError("Could not open “" + fileObj.name + "”. Remove it or use a valid, unlocked PDF.");
          return;
        }
        totalPages += srcPdf.getPageCount();
        if (!srcPdf.getPageCount() || totalPages > 300) {
          setError("Choose nonempty PDFs with no more than 300 pages combined.");
          return;
        }
        const pageIndices = srcPdf.getPageIndices();
        const copiedPages = await mergedPdf.copyPages(srcPdf, pageIndices);
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfBytes = await mergedPdf.save();
      const blob = new Blob([Uint8Array.from(mergedPdfBytes)], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "morefusion-merged.pdf";
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);

      toast.success("PDFs merged successfully! Check your downloads.");
    } catch (error) {
      console.error("PDF merge failed:", error);
      setError("Could not merge these PDFs. Try fewer or smaller files.");
    } finally {
      setIsMerging(false);
    }
  };

  return (
    <div className="mf-pdf-editor">
      {/* Upload and list column */}
      <div className="mf-pdf-stage">
        {/* Drag and Drop Zone */}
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
            id="pdf-upload-files"
            multiple
            accept=".pdf,application/pdf"
            onChange={(e) => {
              if (e.target.files) handleFiles(e.target.files);
              e.currentTarget.value = "";
            }}
            className="sr-only"
            aria-describedby="merge-pdf-limit"
            disabled={isMerging}
          />

          <div className="mf-pdf-drop-copy">
            <div className="mf-pdf-drop-icon">
              <Icons.download className="w-6 h-6" />
            </div>
            <div>
              <label
                htmlFor="pdf-upload-files"
                className="text-2xl font-black text-white cursor-pointer hover:text-primary transition-colors tracking-tight block mb-2"
              >
                Choose PDF files
              </label>
              <p className="text-slate-400 font-medium text-lg">
                or drag and drop multiple files here
              </p>
            </div>
            <p id="merge-pdf-limit" className="text-slate-400 text-sm">
              Up to 20 PDFs, 25 MB per file, 75 MB total and 300 pages. Files stay in this browser.
            </p>
          </div>
        </div>

        {error && <p role="alert" className="break-words rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-200">{error}</p>}

        {/* Listing uploaded PDFs */}
        {files.length > 0 && (
          <div className="mf-pdf-stack">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-2xl font-black text-white tracking-tight">
                Documents to Merge ({files.length})
              </h3>
              <button
                onClick={clearAll}
                disabled={isMerging}
                className="btn-premium px-5 py-2.5 rounded-xl border-rose-900/30 text-rose-500 hover:bg-rose-500/10 text-sm font-bold bg-transparent cursor-pointer"
              >
                <Icons.trash className="w-4 h-4 mr-2" /> Clear All
              </button>
            </div>

            <div className="mf-pdf-stack">
              {files.map((fileObj, idx) => (
                <GlassCard
                  key={fileObj.id}
                  className="flex flex-wrap items-center justify-between gap-2 p-6 border-white/10 relative overflow-hidden group hover:border-primary/20 hover:shadow-lg transition-all duration-300"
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
                      disabled={isMerging || idx === 0}
                      aria-label="Move Up"
                      className="w-8 h-8 rounded-lg bg-white/5 text-slate-400 hover:bg-primary hover:text-white disabled:opacity-20 disabled:pointer-events-none transition-all flex items-center justify-center border border-white/5 cursor-pointer"
                    >
                      <Icons.chevronUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveDown(idx)}
                      disabled={isMerging || idx === files.length - 1}
                      aria-label="Move Down"
                      className="w-8 h-8 rounded-lg bg-white/5 text-slate-400 hover:bg-primary hover:text-white disabled:opacity-20 disabled:pointer-events-none transition-all flex items-center justify-center border border-white/5 cursor-pointer"
                    >
                      <Icons.chevronDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeFile(fileObj.id)}
                      disabled={isMerging}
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
      <div className="mf-pdf-settings">
        <GlassCard className="p-5 space-y-4 border-white/10">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white tracking-tight">
              Download
            </h3>
            <p className="text-sm font-bold text-slate-400">
              Join your PDFs in the order shown.
            </p>
          </div>

          <div className="mf-pdf-stack text-xs font-semibold text-slate-400 leading-relaxed">
            <p className="flex gap-2">
              <Icons.check className="w-4 h-4 text-primary shrink-0" />
              <span>Use the arrows to change the file order</span>
            </p>
            <p className="flex gap-2">
              <Icons.check className="w-4 h-4 text-primary shrink-0" />
              <span>Combines multi-page files in order</span>
            </p>
            <p className="flex gap-2">
              <Icons.check className="w-4 h-4 text-primary shrink-0" />
              <span>No files are sent to a server</span>
            </p>
          </div>

          <div className="pt-4 border-t border-white/10">
            {isMerging ? (
              <button
                disabled
                className="w-full min-h-12 bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 font-black text-sm uppercase tracking-widest rounded-2xl"
              >
                <Icons.loader className="w-5 h-5 animate-spin mr-2 text-primary" />
                Merging PDFs...
              </button>
            ) : (
              <LiquidButton
                onClick={executeMerge}
                disabled={files.length < 2}
                className="mf-pdf-submit w-full min-h-12 text-base rounded-xl disabled:opacity-40 disabled:pointer-events-none"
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
