"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function ShadowGenerator() {
  const [hOffset, setHOffset] = useState(0);
  const [vOffset, setVOffset] = useState(10);
  const [blur, setBlur] = useState(20);
  const [spread, setSpread] = useState(0);
  const [opacity, setOpacity] = useState(0.1);
  const [color, setColor] = useState("#000000");
  const [inset, setInset] = useState(false);

  const rgba = () => {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
  };

  const shadowString = `${inset ? "inset " : ""}${hOffset}px ${vOffset}px ${blur}px ${spread}px ${rgba()}`;

  const copyCode = () => {
    navigator.clipboard.writeText(`box-shadow: ${shadowString};`);
    toast.success("CSS Copied!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="space-y-6">
            <Control label="Horizontal Offset" value={hOffset} min={-50} max={50} onChange={setHOffset} />
            <Control label="Vertical Offset" value={vOffset} min={-50} max={50} onChange={setVOffset} />
            <Control label="Blur Radius" value={blur} min={0} max={100} onChange={setBlur} />
            <Control label="Spread Radius" value={spread} min={-50} max={50} onChange={setSpread} />
            <Control label="Opacity" value={opacity} min={0} max={1} step={0.01} onChange={setOpacity} />
            
            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Color</label>
              <input 
                type="color" 
                value={color} 
                onChange={(e) => setColor(e.target.value)}
                className="w-12 h-12 rounded-xl cursor-pointer bg-transparent border-none"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Inset Shadow</label>
              <button 
                onClick={() => setInset(!inset)}
                className={`w-14 h-8 rounded-full transition-all relative ${inset ? "bg-primary" : "bg-slate-200"}`}
              >
                <div className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-all ${inset ? "left-7" : "left-1 shadow-sm"}`} />
              </button>
            </div>
          </div>

          <button
            onClick={copyCode}
            className="btn-primary w-full h-14 rounded-2xl flex items-center justify-center gap-2"
          >
            <Icons.share className="w-5 h-5" />
            Copy CSS Code
          </button>
        </div>

        <div className="flex items-center justify-center p-12 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 min-h-[400px]">
          <div 
            className="w-48 h-48 bg-white rounded-3xl transition-all duration-300 flex items-center justify-center text-slate-300 font-bold"
            style={{ boxShadow: shadowString }}
          >
            Preview Box
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-900 rounded-3xl text-xs font-mono text-primary-light overflow-x-auto border-2 border-slate-800 shadow-inner">
        box-shadow: {shadowString};
      </div>
    </div>
  );
}

function Control({ label, value, min, max, step = 1, onChange }: any) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <label className="text-xs font-black uppercase tracking-widest text-slate-500">{label}</label>
        <span className="text-xs font-black text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">{value}</span>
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
