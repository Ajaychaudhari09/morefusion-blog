"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import { convertCgpaToPercentage, type CgpaFormula } from "@/lib/tool-calculations";

export default function CgpaCalculator() {
  const [cgpa, setCgpa] = useState("8.5");
  const [scale, setScale] = useState("10");
  const [formula, setFormula] = useState<CgpaFormula>("cbse");
  const [customMultiplier, setCustomMultiplier] = useState("9.5");

  const [result, setResult] = useState(() =>
    convertCgpaToPercentage(8.5, 10, "cbse", 9.5)
  );

  const calculate = () => {
    const val = parseFloat(cgpa);
    const s = parseFloat(scale);
    const mult = parseFloat(customMultiplier) || 10;

    if (isNaN(val) || val < 0 || val > s) {
      toast.error(`Invalid CGPA. Must be between 0 and ${s}.`);
      return;
    }

    const res = convertCgpaToPercentage(val, s, formula, mult);
    if (!res) {
      toast.error("Calculation error. Please check parameters.");
      return;
    }

    setResult(res);
    toast.success("CGPA converted to Percentage!");
  };

  const handleReset = () => {
    setCgpa("");
    setResult(null);
    toast.info("Cleared inputs");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          {/* Formula Selection */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
              Conversion Formula
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "cbse", label: "CBSE Standard (× 9.5)" },
                { id: "linear", label: "Standard Linear (% of Scale)" },
                { id: "mumbai", label: "Univ Formula ((CGPA - 0.75) × 10)" },
                { id: "custom", label: "Custom Multiplier" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFormula(f.id as CgpaFormula)}
                  className={`p-3 rounded-xl border text-xs font-bold text-left transition-all ${
                    formula === f.id
                      ? "bg-slate-900 border-slate-900 text-white shadow-sm"
                      : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scale Selection */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
              Grading Scale Max
            </label>
            <div className="grid grid-cols-3 gap-3">
              {["4.0", "5.0", "10"].map((s) => (
                <button
                  key={s}
                  onClick={() => setScale(s)}
                  className={`h-12 rounded-xl font-black text-sm transition-all border-2 ${
                    scale === s
                      ? "bg-primary border-primary text-white shadow-md"
                      : "bg-white border-slate-100 text-slate-600 hover:border-primary/30"
                  }`}
                >
                  {s} Scale
                </button>
              ))}
            </div>
          </div>

          {formula === "custom" && (
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
                Custom Multiplier Factor
              </label>
              <input
                type="number"
                step="0.1"
                value={customMultiplier}
                onChange={(e) => setCustomMultiplier(e.target.value)}
                placeholder="e.g. 9.5"
                className="w-full h-12 px-5 rounded-2xl border-2 border-slate-100 focus:border-primary bg-white text-slate-900 font-bold text-sm"
              />
            </div>
          )}

          {/* CGPA Input */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
              Your Obtained CGPA (0 to {scale})
            </label>
            <input
              type="number"
              min="0"
              max={scale}
              step="0.01"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              placeholder="e.g. 8.5"
              className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-black text-xl shadow-sm"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={calculate}
              className="btn-primary flex-1 h-14 rounded-2xl"
            >
              Convert to Percentage
            </button>
            <button
              onClick={handleReset}
              className="px-6 h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all border-2 border-slate-100"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {result ? (
            <div className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 shadow-xl flex flex-col items-center justify-center text-center space-y-4 animate-fade-in">
              <span className="text-slate-400 font-bold uppercase text-xs tracking-widest">
                Equivalent Percentage
              </span>
              <div className="text-6xl sm:text-7xl font-black text-slate-950 tracking-tighter">
                {result.percentage}%
              </div>
              <div className="px-5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wider">
                {result.formulaLabel}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(`${result.percentage}% (${result.formulaLabel})`);
                    toast.success("Result copied to clipboard!");
                  }}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
                >
                  <Icons.copy className="w-3.5 h-3.5" />
                  Copy Result
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex items-center justify-center rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold italic text-center p-8">
              Enter your CGPA and select your board / university formula.
            </div>
          )}
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.graduationCap className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 text-primary" />
        <h3 className="text-lg font-bold mb-2">University Formula Standards</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          CBSE and many central universities mandate <code>CGPA × 9.5</code>. Technical universities (e.g. VTU, Mumbai University) frequently use <code>(CGPA - 0.75) × 10</code>. Choose the formula aligned with your institution’s guidelines.
        </p>
      </div>
    </div>
  );
}
