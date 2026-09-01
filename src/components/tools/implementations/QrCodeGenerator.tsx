"use client";

import React, { useState, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import { generateQrDataUrl, generateQrSvg } from "@/lib/qr-generator";

export default function QrCodeGenerator() {
  const [text, setText] = useState("https://morefusion.in");
  const [size, setSize] = useState("300");
  const [darkColor, setDarkColor] = useState("#000000");
  const [lightColor, setLightColor] = useState("#FFFFFF");
  const [dataUrl, setDataUrl] = useState<string>("");

  const updateQr = (txt = text, sz = size, dark = darkColor, light = lightColor) => {
    if (!txt.trim()) {
      setDataUrl("");
      return;
    }
    try {
      const url = generateQrDataUrl(txt, {
        size: parseInt(sz, 10),
        darkColor: dark,
        lightColor: light,
      });
      setDataUrl(url);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    updateQr(text, size, darkColor, lightColor);
  }, [text, size, darkColor, lightColor]);

  const downloadPng = () => {
    if (!text.trim()) return;
    const svgStr = generateQrSvg(text, {
      size: parseInt(size, 10),
      darkColor,
      lightColor,
    });
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();
    const sz = parseInt(size, 10);
    canvas.width = sz;
    canvas.height = sz;

    img.onload = () => {
      if (ctx) {
        ctx.drawImage(img, 0, 0);
        const pngUrl = canvas.toDataURL("image/png");
        const link = document.createElement("a");
        link.href = pngUrl;
        link.download = "morefusion-qrcode.png";
        link.click();
        toast.success("Downloaded QR Code as PNG!");
      }
    };
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgStr)}`;
  };

  const downloadSvg = () => {
    if (!text.trim()) return;
    try {
      const svgStr = generateQrSvg(text, {
        size: parseInt(size, 10),
        darkColor,
        lightColor,
      });
      const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "morefusion-qrcode.svg";
      link.click();
      URL.revokeObjectURL(url);
      toast.success("Downloaded QR Code as SVG vector!");
    } catch {
      toast.error("Failed to export SVG QR code.");
    }
  };

  const handleReset = () => {
    setText("");
    setDataUrl("");
    toast.info("Cleared QR content");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Controls */}
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
                Content (URL or Plaintext)
              </label>
              {text && (
                <button
                  onClick={handleReset}
                  className="text-xs font-bold text-slate-400 hover:text-slate-700"
                >
                  Clear
                </button>
              )}
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="https://example.com or any text..."
              className="w-full h-28 p-4 rounded-3xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all resize-none bg-white text-slate-900 font-medium text-sm shadow-sm outline-hidden"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
              Resolution (px)
            </label>
            <select
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full h-12 px-4 rounded-2xl border-2 border-slate-100 focus:border-primary bg-white text-slate-900 font-bold text-xs"
              aria-label="QR Code Size"
            >
              <option value="200">200 × 200 px</option>
              <option value="300">300 × 300 px</option>
              <option value="600">600 × 600 px (HD)</option>
              <option value="1000">1000 × 1000 px (Print)</option>
            </select>
          </div>

          {/* Color Palettes */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
                Pattern Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={darkColor}
                  onChange={(e) => setDarkColor(e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer border border-slate-200"
                  aria-label="Pattern Color"
                />
                <span className="font-mono text-xs font-bold text-slate-600 uppercase">
                  {darkColor}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
                Background Color
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={lightColor}
                  onChange={(e) => setLightColor(e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer border border-slate-200"
                  aria-label="Background Color"
                />
                <span className="font-mono text-xs font-bold text-slate-600 uppercase">
                  {lightColor}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview & Download Card */}
        <div className="flex flex-col items-center justify-center">
          {dataUrl ? (
            <div className="text-center p-8 rounded-[3rem] bg-white border-2 border-slate-100 shadow-xl w-full space-y-6 animate-fade-in">
              <div className="p-4 rounded-3xl inline-block border border-slate-100 shadow-inner bg-slate-50">
                <img
                  src={dataUrl}
                  alt="Generated QR Code"
                  className="w-full max-w-[240px] aspect-square object-contain mx-auto rounded-2xl"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={downloadPng}
                  className="flex-1 h-12 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-primary transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <Icons.download className="w-4 h-4" /> Download PNG
                </button>
                <button
                  onClick={downloadSvg}
                  className="flex-1 h-12 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs hover:bg-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <Icons.download className="w-4 h-4" /> Download SVG
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center p-12 rounded-[3rem] bg-slate-50 border-2 border-dashed border-slate-200 w-full text-slate-400 space-y-2">
              <Icons.qrCode className="w-16 h-16 mx-auto opacity-20" />
              <p className="font-bold text-sm">Enter text to generate instant QR code</p>
            </div>
          )}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.shieldCheck className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 text-emerald-400" />
        <h3 className="text-lg font-bold mb-2">100% Client-Side QR Generation</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          Unlike external QR generator APIs that track scanned URLs, this utility compiles matrix barcodes locally within your browser engine. Zero network requests, 100% privacy guaranteed.
        </p>
      </div>
    </div>
  );
}
