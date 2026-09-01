"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

interface ShadowPreset {
  name: string;
  h: number;
  v: number;
  b: number;
  s: number;
  op: number;
  color: string;
  inset: boolean;
}

const PRESETS: ShadowPreset[] = [
  { name: "Subtle Soft", h: 0, v: 4, b: 20, s: 0, op: 0.08, color: "#000000", inset: false },
  { name: "Material Card", h: 0, v: 10, b: 25, s: -3, op: 0.12, color: "#000000", inset: false },
  { name: "Floating Dialog", h: 0, v: 20, b: 40, s: -5, op: 0.2, color: "#000000", inset: false },
  { name: "Neon Glow", h: 0, v: 0, b: 30, s: 5, op: 0.45, color: "#0066FF", inset: false },
  { name: "Inner Inset", h: 0, v: 4, b: 12, s: 0, op: 0.15, color: "#000000", inset: true },
];

export default function ShadowGenerator() {
  const [hOffset, setHOffset] = useState(0);
  const [vOffset, setVOffset] = useState(12);
  const [blur, setBlur] = useState(28);
  const [spread, setSpread] = useState(-4);
  const [opacity, setOpacity] = useState(0.15);
  const [color, setColor] = useState("#000000");
  const [inset, setInset] = useState(false);

  const rgba = () => {
    const clean = color.replace("#", "");
    const r = parseInt(clean.slice(0, 2) || "00", 16);
    const g = parseInt(clean.slice(2, 4) || "00", 16);
    const b = parseInt(clean.slice(4, 6) || "00", 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  const shadowString = `${inset ? "inset " : ""}${hOffset}px ${vOffset}px ${blur}px ${spread}px ${rgba()}`;

  const applyPreset = (p: ShadowPreset) => {
    setHOffset(p.h);
    setVOffset(p.v);
    setBlur(p.b);
    setSpread(p.s);
    setOpacity(p.op);
    setColor(p.color);
    setInset(p.inset);
    toast.success(`Applied ${p.name} preset`);
  };

  const copyCss = () => {
    navigator.clipboard.writeText(`box-shadow: ${shadowString};`);
    toast.success("Copied CSS box-shadow!");
  };

  const copyTailwind = () => {
    const tw = `shadow-[${shadowString.replace(/\s+/g, "_")}]`;
    navigator.clipboard.writeText(tw);
    toast.success("Copied Tailwind CSS shadow class!");
  };

  return (
    <div className="space-y-8">
      {/* Presets */}
      <div className="space-y-2">
        <label className="text-xs font-black uppercase tracking-widest text-slate-700 ml-1">
          Curated Shadow Presets
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              onClick={() => applyPreset(p)}
              className="px-4 py-2 bg-slate-100 hover:bg-primary/10 hover:text-primary rounded-xl text-xs font-bold text-slate-700 transition-colors"
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Controls */}
        <div className="space-y-6 bg-white p-8 rounded-4xl border-2 border-slate-100 shadow-xs">
          <Control label="Horizontal Offset (X)" value={hOffset} min={-50} max={50} onChange={setHOffset} />
          <Control label="Vertical Offset (Y)" value={vOffset} min={-50} max={50} onChange={setVOffset} />
          <Control label="Blur Radius" value={blur} min={0} max={100} onChange={setBlur} />
          <Control label="Spread Radius" value={spread} min={-50} max={50} onChange={setSpread} />
          <Control label="Opacity" value={opacity} min={0} max={1} step={0.01} onChange={setOpacity} />

          <div className="flex items-center justify-between pt-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-700">
              Shadow Color
            </label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-10 h-10 rounded-xl cursor-pointer bg-transparent border-none"
                aria-label="Shadow Color"
              />
              <span className="font-mono text-xs font-bold text-slate-600 uppercase">{color}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-700">
              Inset Shadow (Inner)
            </label>
            <button
              type="button"
              onClick={() => setInset(!inset)}
              className={`w-14 h-8 rounded-full transition-all relative cursor-pointer ${
                inset ? "bg-primary" : "bg-slate-200"
              }`}
              aria-label="Toggle Inset Shadow"
            >
              <div
                className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${
                  inset ? "left-7" : "left-1 shadow-sm"
                }`}
              />
            </button>
          </div>

          <div className="flex gap-3 pt-4 border-t border-slate-100">
            <button onClick={copyCss} className="btn-primary flex-1 h-12 rounded-xl text-xs flex items-center justify-center gap-2">
              <Icons.copy className="w-3.5 h-3.5" /> Copy CSS
            </button>
            <button onClick={copyTailwind} className="px-5 h-12 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors">
              Tailwind
            </button>
          </div>
        </div>

        {/* Live Preview Box */}
        <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 min-h-[420px]">
          <div
            className="w-56 h-56 bg-white rounded-3xl transition-all duration-300 flex flex-col items-center justify-center text-slate-400 font-black text-sm p-6 text-center"
            style={{ boxShadow: shadowString }}
          >
            <span className="text-slate-800 font-bold mb-1">Interactive UI Box</span>
            <span className="text-[10px] font-mono text-slate-400">{shadowString.slice(0, 32)}...</span>
          </div>
        </div>
      </div>

      {/* Code Snippet Box */}
      <div className="p-6 bg-slate-950 rounded-3xl text-xs font-mono text-emerald-400 overflow-x-auto border-2 border-slate-900 shadow-inner flex items-center justify-between">
        <code>box-shadow: {shadowString};</code>
        <button onClick={copyCss} className="text-xs text-slate-400 hover:text-white font-bold ml-4">
          Copy
        </button>
      </div>
    </div>
  );
}

function Control({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-xs font-black uppercase tracking-widest text-slate-500">{label}</label>
        <span className="text-xs font-black text-slate-900 bg-slate-100 px-3 py-0.5 rounded-lg font-mono">
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
      />
    </div>
  );
}
