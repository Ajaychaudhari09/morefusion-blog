"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import { toast } from "sonner";

interface ImageFile {
  id: string;
  name: string;
  dataUrl: string;
  file: File;
}

export default function JpgToPdfClient() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [pageSize, setPageSize] = useState<"a4" | "letter">("a4");
  const [marginSize, setMarginSize] = useState<"none" | "small" | "medium">("none");
  const [isCompiling, setIsCompiling] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFiles = (fileList: FileList) => {
    const filesArray = Array.from(fileList).filter((file) => file.type.startsWith("image/"));
    if (filesArray.length === 0) {
      toast.error("Please select valid image files (JPG, PNG, WEBP).");
      return;
    }

    let loadedCount = 0;
    const newImages: ImageFile[] = [];

    filesArray.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        newImages.push({
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          dataUrl: e.target?.result as string,
          file
        });

        loadedCount++;
        if (loadedCount === filesArray.length) {
          setImages((prev) => [...prev, ...newImages]);
          toast.success(`Successfully uploaded ${filesArray.length} image(s).`);
        }
      };
      reader.readAsDataURL(file);
    });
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
    setImages((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[index - 1];
      next[index - 1] = temp;
      return next;
    });
  };

  const moveDown = (index: number) => {
    setImages((prev) => {
      if (index === prev.length - 1) return prev;
      const next = [...prev];
      const temp = next[index];
      next[index] = next[index + 1];
      next[index + 1] = temp;
      return next;
    });
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
    toast.info("Image removed.");
  };

  const clearAll = () => {
    setImages([]);
    toast.info("All images cleared.");
  };

  const compilePdf = async () => {
    if (images.length === 0) {
      toast.error("Please upload at least one image to compile.");
      return;
    }

    setIsCompiling(true);
    toast.info("Compiling your PDF locally in browser...");

    try {
      const { jsPDF } = await import("jspdf");

      // Dimensions (mm)
      const isA4 = pageSize === "a4";
      const pageWidth = isA4 ? 210 : 215.9;
      const pageHeight = isA4 ? 297 : 279.4;

      // Margins (mm)
      let margin = 0;
      if (marginSize === "small") margin = 10;
      if (marginSize === "medium") margin = 20;

      const orient = orientation === "portrait" ? "p" : "l";
      const doc = new jsPDF({
        orientation: orient,
        unit: "mm",
        format: pageSize
      });

      const actualPageWidth = orient === "p" ? pageWidth : pageHeight;
      const actualPageHeight = orient === "p" ? pageHeight : pageWidth;

      const printableWidth = actualPageWidth - margin * 2;
      const printableHeight = actualPageHeight - margin * 2;

      for (let i = 0; i < images.length; i++) {
        if (i > 0) {
          doc.addPage();
        }

        const img = images[i];

        await new Promise<void>((resolve) => {
          const imageElement = new Image();
          imageElement.src = img.dataUrl;
          imageElement.onload = () => {
            const imgWidth = imageElement.naturalWidth;
            const imgHeight = imageElement.naturalHeight;

            let drawWidth = printableWidth;
            let drawHeight = (imgHeight * printableWidth) / imgWidth;

            if (drawHeight > printableHeight) {
              drawHeight = printableHeight;
              drawWidth = (imgWidth * printableHeight) / imgHeight;
            }

            const xOffset = margin + (printableWidth - drawWidth) / 2;
            const yOffset = margin + (printableHeight - drawHeight) / 2;

            doc.addImage(img.dataUrl, "JPEG", xOffset, yOffset, drawWidth, drawHeight);
            resolve();
          };
        });
      }

      doc.save("morefusion-compiled.pdf");
      toast.success("PDF compiled successfully! Check your downloads folder.");
    } catch (error) {
      console.error("PDF generation failed:", error);
      toast.error("Failed to generate PDF. Make sure your images are not corrupted.");
    } finally {
      setIsCompiling(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Upload & Reorder Column */}
      <div className="lg:col-span-8 space-y-8">
        {/* Upload Zone */}
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed p-12 rounded-[2.5rem] text-center transition-all duration-500 ${
            dragActive
              ? "border-primary bg-primary/5 scale-[0.99] shadow-2xl"
              : "border-slate-200 bg-slate-50/50 hover:border-primary/40 hover:bg-slate-50"
          }`}
        >
          <input
            type="file"
            id="file-upload"
            multiple
            accept="image/*"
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
                htmlFor="file-upload"
                className="text-2xl font-black text-slate-900 cursor-pointer hover:text-primary transition-colors tracking-tight block mb-2"
              >
                Click to upload images
              </label>
              <p className="text-slate-500 font-medium text-lg">
                or drag and drop files here
              </p>
            </div>
            <p className="text-text-tertiary text-xs uppercase tracking-widest font-black">
              Supports JPG, JPEG, PNG, WEBP (Local Processing Only)
            </p>
          </div>
        </div>

        {/* Sorting Grid */}
        {images.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                Uploaded Images ({images.length})
              </h2>
              <button
                onClick={clearAll}
                className="btn-premium px-6 py-2.5 rounded-xl border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 text-sm font-bold flex items-center gap-2"
              >
                <Icons.trash className="w-4 h-4" /> Clear All
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {images.map((img, idx) => (
                <GlassCard
                  key={img.id}
                  className="flex items-center gap-6 p-6 border-white/50 relative overflow-hidden group hover:border-primary/20 hover:shadow-lg transition-all duration-300"
                >
                  {/* Preview Image */}
                  <div className="w-20 h-20 relative rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/50">
                    <img
                      src={img.dataUrl}
                      alt={img.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info & Sequence */}
                  <div className="grow min-w-0 pr-12">
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest block mb-1">
                      Page {idx + 1}
                    </span>
                    <p className="text-slate-900 font-black truncate text-base tracking-tight mb-1">
                      {img.name}
                    </p>
                    <p className="text-slate-400 font-bold text-xs">
                      {(img.file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>

                  {/* Actions (Floating right) */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => moveUp(idx)}
                      disabled={idx === 0}
                      aria-label="Move Page Up"
                      className="w-8 h-8 rounded-lg bg-slate-50 text-slate-600 hover:bg-primary hover:text-white flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-colors border border-slate-100"
                    >
                      <Icons.chevronUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveDown(idx)}
                      disabled={idx === images.length - 1}
                      aria-label="Move Page Down"
                      className="w-8 h-8 rounded-lg bg-slate-50 text-slate-600 hover:bg-primary hover:text-white flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-colors border border-slate-100"
                    >
                      <Icons.chevronDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeImage(img.id)}
                      aria-label="Delete Page"
                      className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white flex items-center justify-center transition-colors border border-rose-100"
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

      {/* Configuration Column */}
      <div className="lg:col-span-4 sticky top-32">
        <GlassCard className="p-8 md:p-10 space-y-10 border-primary/10">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
              Compiler Config
            </h3>
            <p className="text-sm font-bold text-text-tertiary">
              Configure PDF assembly metrics.
            </p>
          </div>

          {/* Orientation */}
          <div className="space-y-4">
            <label className="text-sm font-black uppercase tracking-wider text-slate-900 block">
              Orientation
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: "portrait", name: "Portrait", icon: Icons.fileText },
                { id: "landscape", name: "Landscape", icon: Icons.layers }
              ].map((opt) => {
                const OptIcon = opt.icon;
                const isSel = orientation === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setOrientation(opt.id as any)}
                    className={`py-3 px-4 rounded-xl border font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isSel
                        ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-black/10"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                    }`}
                  >
                    <OptIcon className="w-4 h-4" />
                    {opt.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Page Size */}
          <div className="space-y-4">
            <label className="text-sm font-black uppercase tracking-wider text-slate-900 block">
              Page Size
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: "a4", name: "A4 Size", desc: "210 × 297 mm" },
                { id: "letter", name: "Letter", desc: "8.5 × 11 in" }
              ].map((opt) => {
                const isSel = pageSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setPageSize(opt.id as any)}
                    className={`py-3 px-4 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                      isSel
                        ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-black/10"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                    }`}
                  >
                    <span className="font-bold text-sm">{opt.name}</span>
                    <span className="text-[10px] opacity-70 mt-0.5">{opt.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Margins */}
          <div className="space-y-4">
            <label className="text-sm font-black uppercase tracking-wider text-slate-900 block">
              Page Margins
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "none", name: "None" },
                { id: "small", name: "Small" },
                { id: "medium", name: "Medium" }
              ].map((opt) => {
                const isSel = marginSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => setMarginSize(opt.id as any)}
                    className={`py-3 rounded-xl border font-bold text-sm flex items-center justify-center transition-all cursor-pointer ${
                      isSel
                        ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-black/10"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                    }`}
                  >
                    {opt.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compile Button */}
          <div className="pt-4 border-t border-slate-100">
            <LiquidButton
              onClick={compilePdf}
              disabled={images.length === 0 || isCompiling}
              className="w-full h-16 text-lg rounded-2xl shadow-xl shadow-primary/25 disabled:opacity-40 disabled:pointer-events-none"
            >
              {isCompiling ? (
                <>
                  <Icons.loader className="w-5 h-5 animate-spin mr-2" />
                  Generating...
                </>
              ) : (
                <>
                  Compile PDF
                  <Icons.zap className="w-5 h-5 ml-2" />
                </>
              )}
            </LiquidButton>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
