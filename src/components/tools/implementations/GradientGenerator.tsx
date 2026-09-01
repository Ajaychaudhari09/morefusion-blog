"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

interface Preset {
  name: string;
  c1: string;
  c2: string;
  angle: number;
}

const PRESETS: Preset[] = [
  { name: "Neon Flame", c1: "#ff416c", c2: "#ff4b2b", angle: 135 },
  { name: "Oceanic Blue", c1: "#2b5876", c2: "#4e4376", angle: 135 },
  { name: "Hyper Purple", c1: "#8a2387", c2: "#e94057", angle: 90 },
  { name: "Emerald Mint", c1: "#11998e", c2: "#38ef7d", angle: 135 },
  { name: "Midnight Sky", c1: "#0f2027", c2: "#203a43", angle: 180 },
  { name: "Sunset Horizon", c1: "#f12711", c2: "#f5af19", angle: 90 },
];

export default function GradientGenerator() {
  const [color1, setColor1] = useState("#3b82f6");
  const [color2, setColor2] = useState("#8b5cf6");
  const [angle, setAngle] = useState(135);
  const [type, setType] = useState<"linear" | "radial">("linear");

  const gradientString =
    type === "linear"
      ? `linear-gradient(${angle}deg, ${color1}, ${color2})`
      : `radial-gradient(circle, ${color1}, ${color2})`;

  const applyPreset = (p: Preset) => {
    setColor1(p.c1);
    setColor2(p.c2);
    setAngle(p.angle);
    setType("linear");
    toast.success(`Loaded ${p.name} gradient`);
  };

  const copyCss = () => {
    navigator.clipboard.writeText(`background: ${gradientString};`);
    toast.success("Copied CSS background gradient!");
  };

  const copyTailwind = () => {
    const tw = `bg-[${gradientString.replace(/\s+/g, "_")}]`;
    navigator.clipboard.writeText(tw);
    toast.success("Copied Tailwind CSS background snippet!");
  };

  return (
    <div className="space-y-8">
      {/* Presets */}
      <div className="space-y-2">
        <label className="text-xs font-black uppercase tracking-widest text-slate-700 ml-1">
          Curated Gradient Palettes
        </label>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.name}
              onClick={() => applyPreset(p)}
              className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:border-primary transition-all flex items-center gap-2"
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/10"
                style={{ background: `linear-gradient(135deg, ${p.c1}, ${p.c2})` }}
              />
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Controls */}
        <div className="space-y-6 bg-white p-8 rounded-4xl border-2 border-slate-100 shadow-xs">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-700">
                Start Color
              </label>
              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-50 border border-slate-200">
                <input
                  type="color"
                  value={color1}
                  onChange={(e) => setColor1(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                  aria-label="Start Color"
                />
                <span className="text-xs font-mono font-bold text-slate-900 uppercase">
                  {color1}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-700">
                End Color
              </label>
              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-slate-50 border border-slate-200">
                <input
                  type="color"
                  value={color2}
                  onChange={(e) => setColor2(e.target.value)}
                  className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                  aria-label="End Color"
                />
                <span className="text-xs font-mono font-bold text-slate-900 uppercase">
                  {color2}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2 p-1.5 bg-slate-100 rounded-2xl">
              <button
                onClick={() => setType("linear")}
                className={`flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                  type === "linear" ? "bg-white text-primary shadow-sm" : "text-slate-500"
                }`}
              >
                Linear Gradient
              </button>
              <button
                onClick={() => setType("radial")}
                className={`flex-1 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                  type === "radial" ? "bg-white text-primary shadow-sm" : "text-slate-500"
                }`}
              >
                Radial Gradient
              </button>
            </div>

            {type === "linear" && (
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500">
                    Linear Angle
                  </label>
                  <span className="text-xs font-black text-slate-900 bg-slate-100 px-3 py-1 rounded-lg font-mono">
                    {angle}°
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="360"
                  value={angle}
                  onChange={(e) => setAngle(parseInt(e.target.value, 10))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
                  aria-label="Gradient angle slider"
                />
              </div>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={copyCss}
              className="btn-primary flex-1 h-12 rounded-xl text-xs flex items-center justify-center gap-2"
            >
              <Icons.copy className="w-3.5 h-3.5" /> Copy CSS Code
            </button>
            <button
              onClick={copyTailwind}
              className="px-5 h-12 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors"
            >
              Tailwind
            </button>
          </div>
        </div>

        {/* Live Preview Display */}
        <div className="p-4 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 min-h-[380px] flex items-center justify-center">
          <div
            className="w-full min-h-[340px] rounded-[2.5rem] transition-all duration-300 shadow-xl flex flex-col items-center justify-center p-8 text-center"
            style={{ background: gradientString }}
          >
            <span className="text-white font-black text-3xl drop-shadow-md tracking-tight">
              LIVE PREVIEW
            </span>
            <span className="text-white/80 font-mono text-xs mt-2 drop-shadow-sm">
              {type === "linear" ? `${angle}° Direction` : "Circular Radial"}
            </span>
          </div>
        </div>
      </div>

      {/* Code Snippet Box */}
      <div className="p-6 bg-slate-950 rounded-3xl text-xs font-mono text-emerald-400 overflow-x-auto border-2 border-slate-900 shadow-inner flex items-center justify-between">
        <code>background: {gradientString};</code>
        <button onClick={copyCss} className="text-xs text-slate-400 hover:text-white font-bold ml-4">
          Copy
        </button>
      </div>
    </div>
  );
}
