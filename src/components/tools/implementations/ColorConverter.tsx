"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function ColorConverter() {
  const [hex, setHex] = useState("#0066FF");
  const [valid, setValid] = useState(true);
  const [rgb, setRgb] = useState({ r: 0, g: 102, b: 255 });
  const [hsl, setHsl] = useState({ h: 216, s: 100, l: 50 });
  const [cmyk, setCmyk] = useState({ c: 100, m: 60, y: 0, k: 0 });

  const normalizeHex = (input: string): string => {
    let clean = input.trim();
    if (!clean.startsWith("#")) clean = "#" + clean;
    if (clean.length === 4) {
      // Shorthand #RGB -> #RRGGBB
      clean = "#" + clean[1] + clean[1] + clean[2] + clean[2] + clean[3] + clean[3];
    }
    return clean;
  };

  const updateFromRgb = (r: number, g: number, b: number) => {
    const clampedR = Math.max(0, Math.min(255, r));
    const clampedG = Math.max(0, Math.min(255, g));
    const clampedB = Math.max(0, Math.min(255, b));

    setRgb({ r: clampedR, g: clampedG, b: clampedB });

    // HEX
    const hexVal =
      "#" +
      [clampedR, clampedG, clampedB]
        .map((x) => x.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase();
    setHex(hexVal);

    // HSL
    const rNorm = clampedR / 255;
    const gNorm = clampedG / 255;
    const bNorm = clampedB / 255;
    const max = Math.max(rNorm, gNorm, bNorm);
    const min = Math.min(rNorm, gNorm, bNorm);
    let h = 0,
      s = 0,
      l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rNorm:
          h = (gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0);
          break;
        case gNorm:
          h = (bNorm - rNorm) / d + 2;
          break;
        case bNorm:
          h = (rNorm - gNorm) / d + 4;
          break;
      }
      h /= 6;
    }
    setHsl({
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    });

    // CMYK
    if (clampedR === 0 && clampedG === 0 && clampedB === 0) {
      setCmyk({ c: 0, m: 0, y: 0, k: 100 });
    } else {
      const k = 1 - Math.max(rNorm, gNorm, bNorm);
      const c = (1 - rNorm - k) / (1 - k);
      const m = (1 - gNorm - k) / (1 - k);
      const y = (1 - bNorm - k) / (1 - k);
      setCmyk({
        c: Math.round(c * 100),
        m: Math.round(m * 100),
        y: Math.round(y * 100),
        k: Math.round(k * 100),
      });
    }
  };

  const handleHexInput = (val: string) => {
    setHex(val);
    const normalized = normalizeHex(val);
    const hexPattern = /^#([a-f\d]{6})$/i;
    setValid(hexPattern.test(normalized));
    if (hexPattern.test(normalized)) {
      const r = parseInt(normalized.slice(1, 3), 16);
      const g = parseInt(normalized.slice(3, 5), 16);
      const b = parseInt(normalized.slice(5, 7), 16);
      updateFromRgb(r, g, b);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`Copied ${label}!`);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          {/* Color Picker & HEX Input */}
          <div className="space-y-3">
            <label className="block text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
              Select or Type Color (HEX / Shorthand)
            </label>
            <div className="flex gap-4">
              <input
                type="color"
                value={valid && hex.startsWith("#") && hex.length === 7 ? hex : "#0066FF"}
                onChange={(e) => handleHexInput(e.target.value)}
                className="w-16 h-14 rounded-2xl cursor-pointer border-2 border-slate-200 shadow-sm shrink-0"
                aria-label="Color palette selector"
              />
              <input
                type="text"
                value={hex}
                aria-label="HEX color"
                aria-invalid={!valid}
                onChange={(e) => handleHexInput(e.target.value)}
                placeholder="#0066FF or #06F"
                className="flex-1 bg-white border-2 border-slate-100 rounded-2xl px-6 font-mono text-lg font-bold focus:border-primary outline-hidden transition-all shadow-sm text-slate-900"
              />
            </div>
          </div>

          {!valid && <p role="alert" className="tool-error p-3">Invalid HEX color. Enter three or six hexadecimal digits.</p>}
          {/* Formats Grid */}
          <div className="space-y-3">
            {valid && [
              { label: "HEX", val: hex, code: hex },
              {
                label: "RGB",
                val: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
                code: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
              },
              {
                label: "HSL",
                val: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
                code: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
              },
              {
                label: "CMYK (Print)",
                val: `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`,
                code: `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="p-5 rounded-2xl bg-white border-2 border-slate-100 shadow-xs flex items-center justify-between group hover:border-primary/20 transition-all"
              >
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-0.5">
                    {item.label}
                  </span>
                  <span className="text-base font-black text-slate-900 font-mono">
                    {item.val}
                  </span>
                </div>
                <button
                  onClick={() => copyToClipboard(item.code, item.label)}
                  className="p-2.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-primary transition-colors"
                  aria-label={`Copy ${item.label}`}
                >
                  <Icons.copy className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Live Color Preview Canvas */}
        <div className="space-y-6">
          <div
            className="flex flex-col items-center justify-center rounded-[3rem] border-4 border-white shadow-xl min-h-[300px] p-8 transition-colors"
            style={{ backgroundColor: valid ? hex : "#e2e8f0" }}
          >
            <div className="bg-white/95 backdrop-blur-md px-8 py-5 rounded-3xl shadow-2xl text-center space-y-1">
              <span
                className="text-2xl font-black tracking-tight block"
                style={{ color: hex }}
              >
                {valid ? hex : "Invalid color"}
              </span>
              <span className="text-xs font-bold text-slate-500">
                {valid ? `RGB(${rgb.r}, ${rgb.g}, ${rgb.b})` : "No conversion available"}
              </span>
            </div>
          </div>

          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 space-y-2">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">
              Color Space Information
            </h4>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              RGB &amp; HEX are designed for digital displays. HSL offers intuitive UI adjustments for hue, saturation, and lightness. CMYK provides subtractive printing color matching.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
