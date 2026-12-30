"use client";

import React, { useEffect, useRef, useState } from "react";
import { Icons } from "@/lib/icons";
import { GlassCard, LiquidButton } from "@/components/ui/MorphicComponents";
import { toast } from "sonner";

interface ImageFile {
  id: string;
  name: string;
  previewUrl: string;
  file: File;
}

const MiB = 1024 * 1024;
const imageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

export default function JpgToPdfClient() {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [orientation, setOrientation] = useState<"portrait" | "landscape">("portrait");
  const [pageSize, setPageSize] = useState<"a4" | "letter">("a4");
  const [marginSize, setMarginSize] = useState<"none" | "small" | "medium">("none");
  const [isCompiling, setIsCompiling] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const [error, setError] = useState("");
  const previewUrls = useRef(new Set<string>());

  useEffect(() => {
    const urls = previewUrls.current;
    return () => { for (const url of urls) URL.revokeObjectURL(url); };
  }, []);

  const handleFiles = (fileList: FileList) => {
    if (isCompiling || fileList.length === 0) return;
    const batch = Array.from(fileList);
    if (batch.some((file) => (!imageTypes.has(file.type) && (file.type || !/\.(jpe?g|png|webp)$/i.test(file.name))) || file.size === 0)) {
      setError("Choose nonempty JPG, PNG or WebP images only.");
    } else if (batch.some((file) => file.size > 12 * MiB)) {
      setError("Each image must be 12 MB or smaller.");
    } else if (images.length + batch.length > 30 ||
      [...images.map((item) => item.file), ...batch].reduce((total, file) => total + file.size, 0) > 60 * MiB) {
      setError("Choose up to 30 images, with a combined size of at most 60 MB.");
    } else {
      setError("");
      const next = batch.map((file) => {
        const previewUrl = URL.createObjectURL(file);
        previewUrls.current.add(previewUrl);
        return { id: crypto.randomUUID(), name: file.name, previewUrl, file };
      });
      setImages([...images, ...next]);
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
    const image = images.find((item) => item.id === id);
    if (image) {
      URL.revokeObjectURL(image.previewUrl);
      previewUrls.current.delete(image.previewUrl);
    }
    setError("");
    setImages((prev) => prev.filter((img) => img.id !== id));
    toast.info("Image removed.");
  };

  const clearAll = () => {
    for (const url of previewUrls.current) URL.revokeObjectURL(url);
    previewUrls.current.clear();
    setError("");
    setImages([]);
    toast.info("All images cleared.");
  };

  const compilePdf = async () => {
    if (images.length === 0) {
      toast.error("Please upload at least one image to compile.");
      return;
    }

    if (isCompiling) return;
    setError("");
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

        const { file, name } = images[i];
        const canvas = document.createElement("canvas");
        let bitmap: ImageBitmap | undefined;
        try {
          bitmap = await createImageBitmap(file);
          if (bitmap.width * bitmap.height > 24_000_000) {
            setError("“" + name + "” is over 24 megapixels. Resize it before converting.");
            return;
          }
          // Resize to print-friendly dimensions and flatten transparency onto white.
          const resize = Math.min(1, 2400 / Math.max(bitmap.width, bitmap.height));
          canvas.width = Math.max(1, Math.round(bitmap.width * resize));
          canvas.height = Math.max(1, Math.round(bitmap.height * resize));
          const context = canvas.getContext("2d", { alpha: false });
          if (!context) throw new Error("Canvas unavailable");
          context.fillStyle = "#fff";
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
          const fit = Math.min(printableWidth / canvas.width, printableHeight / canvas.height);
          const width = canvas.width * fit;
          const height = canvas.height * fit;
          const jpeg = await new Promise<Blob>((resolve, reject) => canvas.toBlob(
            (blob) => blob ? resolve(blob) : reject(new Error("Image export failed")), "image/jpeg", 0.92
          ));
          doc.addImage(new Uint8Array(await jpeg.arrayBuffer()), "JPEG",
            margin + (printableWidth - width) / 2, margin + (printableHeight - height) / 2, width, height);
        } catch {
          setError("Could not open or convert “" + name + "”. Remove it or choose a valid JPG, PNG or WebP image.");
          return;
        } finally {
          bitmap?.close();
          canvas.width = canvas.height = 0;
        }
      }

      doc.save("morefusion-compiled.pdf");
      toast.success("PDF compiled successfully! Check your downloads folder.");
    } catch (error) {
      console.error("PDF generation failed:", error);
      setError("Could not save the PDF. Try fewer or smaller images.");
    } finally {
      setIsCompiling(false);
    }
  };

  return (
    <div className="mf-pdf-editor">
      {/* Upload & Reorder Column */}
      <div className="mf-pdf-stage">
        {/* Upload Zone */}
        <div
          onDragEnter={handleDrag}
          onDragOver={handleDrag}
          onDragLeave={handleDrag}
          onDrop={handleDrop}
          className={`mf-pdf-drop ${
            dragActive
              ? "border-primary bg-primary/5 scale-[0.99] shadow-2xl"
              : "border-white/10 bg-white/5 hover:border-primary/40"
          }`}
        >
          <input
            type="file"
            id="file-upload"
            multiple
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            onChange={(e) => {
              if (e.target.files) handleFiles(e.target.files);
              e.currentTarget.value = "";
            }}
            className="sr-only"
            aria-describedby="jpg-pdf-limit"
            disabled={isCompiling}
          />

          <div className="mf-pdf-drop-copy">
            <div className="mf-pdf-drop-icon">
              <Icons.download className="w-6 h-6" />
            </div>
            <div>
              <label
                htmlFor="file-upload"
                className="text-2xl font-black text-white cursor-pointer hover:text-primary transition-colors tracking-tight block mb-2"
              >
                Choose local images
              </label>
              <p className="text-slate-400 font-medium text-lg">
                or drag and drop files here
              </p>
            </div>
            <p id="jpg-pdf-limit" className="text-slate-400 text-sm">
              JPG, PNG or WebP. Up to 30 images, 12 MB per file, 60 MB total and 24 megapixels per image.
            </p>
          </div>
        </div>

        {error && <p role="alert" className="break-words rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-rose-200">{error}</p>}

        {/* Sorting Grid */}
        {images.length > 0 && (
          <div className="mf-pdf-stack">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-3xl font-black text-white tracking-tight">
                Selected Images ({images.length})
              </h2>
              <button
                onClick={clearAll}
                disabled={isCompiling}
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
                  <div className="w-20 h-20 relative rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-white/10/50">
                    <img
                      src={img.previewUrl}
                      loading="lazy"
                      alt={img.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info & Sequence */}
                  <div className="grow min-w-0 pr-12">
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest block mb-1">
                      Page {idx + 1}
                    </span>
                    <p className="text-white font-black truncate text-base tracking-tight mb-1">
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
                      disabled={isCompiling || idx === 0}
                      aria-label="Move Page Up"
                      className="w-8 h-8 rounded-lg bg-white/5 text-slate-300 hover:bg-primary hover:text-white flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-colors border border-white/10"
                    >
                      <Icons.chevronUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => moveDown(idx)}
                      disabled={isCompiling || idx === images.length - 1}
                      aria-label="Move Page Down"
                      className="w-8 h-8 rounded-lg bg-white/5 text-slate-300 hover:bg-primary hover:text-white flex items-center justify-center disabled:opacity-30 disabled:pointer-events-none transition-colors border border-white/10"
                    >
                      <Icons.chevronDown className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => removeImage(img.id)}
                      disabled={isCompiling}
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
      <div className="mf-pdf-settings">
        <GlassCard className="p-5 space-y-4 border-primary/10">
          <div className="space-y-2">
            <h3 className="text-2xl font-black text-white tracking-tight">
              Page setup
            </h3>
            <p className="text-sm font-bold text-slate-400">
              Choose layout and paper size.
            </p>
          </div>

          {/* Orientation */}
          <div className="mf-pdf-stack">
            <label className="text-sm font-black uppercase tracking-wider text-white block">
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
                    onClick={() => setOrientation(opt.id as "portrait" | "landscape")}
                    aria-pressed={isSel}
                    className={`py-3 px-4 rounded-xl border font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isSel
                        ? "bg-white/10 text-white border-sky-300/50"
                        : "border-white/10 text-slate-300 hover:bg-white/5 hover:border-slate-300"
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
          <div className="mf-pdf-stack">
            <label className="text-sm font-black uppercase tracking-wider text-white block">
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
                    onClick={() => setPageSize(opt.id as "a4" | "letter")}
                    aria-pressed={isSel}
                    className={`py-3 px-4 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                      isSel
                        ? "bg-white/10 text-white border-sky-300/50"
                        : "border-white/10 text-slate-300 hover:bg-white/5 hover:border-slate-300"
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
          <div className="mf-pdf-stack">
            <label className="text-sm font-black uppercase tracking-wider text-white block">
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
                    onClick={() => setMarginSize(opt.id as "none" | "small" | "medium")}
                    aria-pressed={isSel}
                    className={`py-3 rounded-xl border font-bold text-sm flex items-center justify-center transition-all cursor-pointer ${
                      isSel
                        ? "bg-white/10 text-white border-sky-300/50"
                        : "border-white/10 text-slate-300 hover:bg-white/5 hover:border-slate-300"
                    }`}
                  >
                    {opt.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compile Button */}
          <div className="pt-4 border-t border-white/10">
            <LiquidButton
              onClick={compilePdf}
              disabled={images.length === 0 || isCompiling}
              className="mf-pdf-submit w-full min-h-12 text-base rounded-xl disabled:opacity-40 disabled:pointer-events-none"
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
