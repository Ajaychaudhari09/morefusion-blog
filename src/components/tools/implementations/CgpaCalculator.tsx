"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function CgpaCalculator() {
  const [cgpa, setCgpa] = useState("");
  const [scale, setScale] = useState("10");
  const [percentage, setPercentage] = useState<number | null>(null);

  const calculate = () => {
    const val = parseFloat(cgpa);
    const s = parseFloat(scale);

    if (isNaN(val) || val < 0 || val > s) {
      toast.error(`Invalid CGPA for ${s} scale`);
      return;
    }

    // Common conversion: (CGPA / Scale) * 100 or specific formulas (like CBSE 9.5x)
    // We'll use the standard (val/scale * 100) and mention common scales
    let result = (val / s) * 100;
    
    // CBSE style if scale is 10
    if (s === 10) {
      // result = val * 9.5; // Some universities use this
    }

    setPercentage(parseFloat(result.toFixed(2)));
    toast.success("Conversion Complete!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Select Scale
            </label>
            <div className="grid grid-cols-3 gap-3">
              {["4.0", "5.0", "10"].map((s) => (
                <button
                  key={s}
                  onClick={() => setScale(s)}
                  className={`h-12 rounded-xl font-black transition-all border-2 ${
                    scale === s
                      ? "bg-primary border-primary text-white shadow-lg shadow-primary/20"
                      : "bg-white border-slate-100 text-slate-600 hover:border-primary/30"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Enter CGPA
            </label>
            <input
              type="number"
              step="0.01"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              placeholder="9.5"
              className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
            />
          </div>

          <button
            onClick={calculate}
            className="btn-primary w-full h-14 rounded-2xl"
          >
            Convert to Percentage
          </button>
        </div>

        <div className="space-y-6">
          {percentage !== null ? (
            <div className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 shadow-xl flex flex-col items-center justify-center text-center space-y-4">
              <span className="text-slate-400 font-bold uppercase text-xs tracking-[0.2em]">Equivalent Percentage</span>
              <div className="text-7xl font-black text-gradient tracking-tighter">
                {percentage}%
              </div>
              <div className="px-6 py-2 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
                Scale: {scale}
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex items-center justify-center rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold italic text-center p-8">
              Convert your CGPA to percentage for applications and forms.
            </div>
          )}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 overflow-hidden relative">
        <Icons.graduationCap className="absolute -right-4 -bottom-4 w-32 h-32 text-slate-200 opacity-50" />
        <h3 className="text-lg font-bold text-slate-900 mb-2">Grading Systems</h3>
        <p className="text-slate-500 text-sm leading-relaxed max-w-xl font-medium">
          Most universities use a simple percentage conversion (CGPA/Scale * 100). However, some boards like CBSE use a factor of 9.5. This tool provides a standard linear conversion.
        </p>
      </div>
    </div>
  );
}
