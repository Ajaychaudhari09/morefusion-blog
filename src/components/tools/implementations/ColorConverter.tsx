"use client";

import React, { useState, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function ColorConverter() {
  const [hex, setHex] = useState("#0066FF");
  const [rgb, setRgb] = useState({ r: 0, g: 102, b: 255 });
  const [hsl, setHsl] = useState({ h: 216, s: 100, l: 50 });

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setHex(value);
    if (/^#?([a-f\d]{3}){1,2}$/i.test(value)) {
      const result = hexToRgb(value);
      if (result) {
        setRgb(result);
        setHsl(rgbToHsl(result.r, result.g, result.b));
      }
    }
  };

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  };

  const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    };
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-black text-slate-700 uppercase tracking-widest mb-3">Pick Color</label>
            <div className="flex gap-4">
              <input 
                type="color" 
                value={hex} 
                onChange={handleHexChange}
                className="w-20 h-20 rounded-2xl cursor-pointer border-4 border-white shadow-xl"
              />
              <input 
                type="text" 
                value={hex} 
                onChange={handleHexChange}
                placeholder="#0066FF"
                className="flex-1 bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 font-mono text-xl focus:border-primary outline-hidden transition-all"
              />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500">RGB</span>
              <button onClick={() => copyToClipboard(`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`)} className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                <Icons.share className="w-4 h-4" />
              </button>
            </div>
            <p className="text-2xl font-black text-slate-900">rgb({rgb.r}, {rgb.g}, {rgb.b})</p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 border-2 border-slate-100 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500">HSL</span>
              <button onClick={() => copyToClipboard(`hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`)} className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                <Icons.share className="w-4 h-4" />
              </button>
            </div>
            <p className="text-2xl font-black text-slate-900">hsl({hsl.h}, {hsl.s}%, {hsl.l}%)</p>
          </div>
        </div>

        <div className="flex items-center justify-center bg-slate-50 rounded-[3rem] border-4 border-white shadow-inner min-h-[300px]" style={{ backgroundColor: hex }}>
          <div className="bg-white/90 backdrop-blur-md px-8 py-4 rounded-full shadow-2xl">
            <span className="text-2xl font-black tracking-tighter" style={{ color: hex }}>Preview</span>
          </div>
        </div>
      </div>

      <div className="p-8 rounded-[2rem] bg-primary/5 border border-primary/10">
        <h4 className="font-black text-lg mb-2 flex items-center gap-2">
          <Icons.sparkles className="w-5 h-5 text-primary" />
          Pro Tip
        </h4>
        <p className="text-slate-600 font-medium">Use HSL for better control over lightness and saturation when designing UI components.</p>
      </div>
    </div>
  );
}
