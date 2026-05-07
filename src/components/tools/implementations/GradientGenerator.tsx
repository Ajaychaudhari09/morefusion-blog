"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function GradientGenerator() {
  const [color1, setColor1] = useState("#3b82f6");
  const [color2, setColor2] = useState("#ef4444");
  const [angle, setAngle] = useState(135);
  const [type, setType] = useState<"linear" | "radial">("linear");

  const gradientString = type === "linear" 
    ? `linear-gradient(${angle}deg, ${color1}, ${color2})`
    : `radial-gradient(circle, ${color1}, ${color2})`;

  const copyCode = () => {
    navigator.clipboard.writeText(`background: ${gradientString};`);
    toast.success("Gradient Copied!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Color 1</label>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border-2 border-slate-100">
                <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer border-none bg-transparent" />
                <span className="text-sm font-mono font-bold text-slate-900 uppercase">{color1}</span>
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Color 2</label>
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border-2 border-slate-100">
                <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="w-10 h-10 rounded-lg cursor-pointer border-none bg-transparent" />
                <span className="text-sm font-mono font-bold text-slate-900 uppercase">{color2}</span>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex gap-3">
              <button 
                onClick={() => setType("linear")}
                className={`flex-1 h-12 rounded-xl font-black transition-all border-2 ${type === "linear" ? "bg-primary border-primary text-white" : "bg-white border-slate-100 text-slate-400"}`}
              >
                Linear
              </button>
              <button 
                onClick={() => setType("radial")}
                className={`flex-1 h-12 rounded-xl font-black transition-all border-2 ${type === "radial" ? "bg-primary border-primary text-white" : "bg-white border-slate-100 text-slate-400"}`}
              >
                Radial
              </button>
            </div>

            {type === "linear" && (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">Angle</label>
                  <span className="text-xs font-black text-slate-900 bg-slate-100 px-3 py-1 rounded-lg">{angle}°</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={angle}
                  onChange={(e) => setAngle(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
            )}
          </div>

          <button
            onClick={copyCode}
            className="btn-primary w-full h-14 rounded-2xl flex items-center justify-center gap-2"
          >
            <Icons.share className="w-5 h-5" />
            Copy CSS Code
          </button>
        </div>

        <div className="flex items-center justify-center p-4 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 min-h-[400px]">
          <div 
            className="w-full h-full min-h-[300px] rounded-[2rem] transition-all duration-300 shadow-2xl flex items-center justify-center"
            style={{ background: gradientString }}
          >
            <span className="text-white font-black text-2xl drop-shadow-lg mix-blend-overlay">PREVIEW</span>
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-900 rounded-3xl text-xs font-mono text-primary-light overflow-x-auto border-2 border-slate-800">
        background: {gradientString};
      </div>
    </div>
  );
}
