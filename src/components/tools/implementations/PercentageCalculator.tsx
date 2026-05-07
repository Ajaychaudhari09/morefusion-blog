"use client";

import { useState, useCallback, useMemo, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { StorageManager, type HistoryEntry } from "@/lib/storage";
import CopyButton from "@/components/shared/CopyButton";
import Tabs from "@/components/shared/Tabs";

type Mode = "percent" | "change" | "reverse";

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>("percent");
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  // Mode 1: What is X% of Y?
  const [val1, setVal1] = useState("15");
  const [val2, setVal2] = useState("200");

  // Mode 2: Percentage Change (from X to Y)
  const [change1, setChange1] = useState("100");
  const [change2, setChange2] = useState("150");

  // Mode 3: X is Y% of what?
  const [rev1, setRev1] = useState("30");
  const [rev2, setRev2] = useState("15");

  useEffect(() => {
    setHistory(StorageManager.getHistory("percentage-calculator"));
  }, []);

  const result = useMemo(() => {
    switch (mode) {
      case "percent": {
        const p = parseFloat(val1) || 0;
        const v = parseFloat(val2) || 0;
        const res = (v * p) / 100;
        return {
          res,
          text: `${p}% of ${v} is ${res.toFixed(2)}`,
          formula: `(${v} × ${p}) ÷ 100 = ${res.toFixed(2)}`
        };
      }
      case "change": {
        const v1 = parseFloat(change1) || 0;
        const v2 = parseFloat(change2) || 0;
        if (v1 === 0) return { res: 0, text: "Cannot divide by zero", formula: "" };
        const res = ((v2 - v1) / v1) * 100;
        const type = res >= 0 ? "increase" : "decrease";
        return {
          res,
          text: `${Math.abs(res).toFixed(2)}% ${type}`,
          formula: `((${v2} - ${v1}) ÷ ${v1}) × 100 = ${res.toFixed(2)}%`
        };
      }
      case "reverse": {
        const v1 = parseFloat(rev1) || 0;
        const v2 = parseFloat(rev2) || 0;
        if (v2 === 0) return { res: 0, text: "Cannot divide by zero", formula: "" };
        const res = (v1 * 100) / v2;
        return {
          res,
          text: `${v1} is ${v2}% of ${res.toFixed(2)}`,
          formula: `(${v1} × 100) ÷ ${v2} = ${res.toFixed(2)}`
        };
      }
    }
  }, [mode, val1, val2, change1, change2, rev1, rev2]);

  const handleSave = () => {
    const entry = StorageManager.saveHistory("percentage-calculator", {
      toolSlug: "percentage-calculator",
      input: { mode, val1, val2, change1, change2, rev1, rev2 },
      output: result.text
    });
    if (entry) setHistory(prev => [entry, ...prev].slice(0, 5));
  };

  return (
    <div className="space-y-12 animate-fade-in-up">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Left: Calculator Inputs */}
        <div className="flex-1 w-full space-y-8">
          <Tabs
            tabs={[
              { label: "Find Percent", value: "percent", active: mode === "percent", onClick: () => setMode("percent"), icon: <Icons.percent className="w-4 h-4" /> },
              { label: "Percent Change", value: "change", active: mode === "change", onClick: () => setMode("change"), icon: <Icons.trendingUp className="w-4 h-4" /> },
              { label: "Reverse Calculation", value: "reverse", active: mode === "reverse", onClick: () => setMode("reverse"), icon: <Icons.refresh className="w-4 h-4" /> },
            ]}
          />

          <div
            key={mode}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-slate-50 rounded-4xl border border-slate-100 animate-fade-in-up"
          >
            {mode === "percent" && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Percentage (%)</label>
                  <input 
                    type="number" 
                    value={val1} 
                    onChange={(e) => setVal1(e.target.value)}
                    className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Of Value</label>
                  <input 
                    type="number" 
                    value={val2} 
                    onChange={(e) => setVal2(e.target.value)}
                    className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg"
                  />
                </div>
              </>
            )}

            {mode === "change" && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Old Value</label>
                  <input 
                    type="number" 
                    value={change1} 
                    onChange={(e) => setChange1(e.target.value)}
                    className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">New Value</label>
                  <input 
                    type="number" 
                    value={change2} 
                    onChange={(e) => setChange2(e.target.value)}
                    className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg"
                  />
                </div>
              </>
            )}

            {mode === "reverse" && (
              <>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Is Value</label>
                  <input 
                    type="number" 
                    value={rev1} 
                    onChange={(e) => setRev1(e.target.value)}
                    className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Of Percentage (%)</label>
                  <input 
                    type="number" 
                    value={rev2} 
                    onChange={(e) => setRev2(e.target.value)}
                    className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg"
                  />
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right: Real-time Result */}
        <div className="w-full md:w-80 space-y-6">
          <div className="p-8 bg-slate-900 rounded-4xl text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-4 block">Calculation Result</span>
            <div className="text-4xl font-black mb-4 tracking-tighter truncate">
              {result.text.split(' ')[0]} 
              <span className="text-primary text-xl ml-1">{result.text.split(' ').slice(1).join(' ')}</span>
            </div>
            <div className="text-[10px] font-mono text-white/40 mb-8 break-all">
              {result.formula}
            </div>
            <div className="flex gap-3">
              <CopyButton value={result.res.toString()} className="bg-white/10 hover:bg-white/20 text-white border-none grow" />
              <button 
                onClick={handleSave}
                className="w-12 h-12 bg-primary text-white flex items-center justify-center rounded-xl hover:scale-110 transition-all shadow-lg shadow-primary/20"
              >
                <Icons.save className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-6 bg-slate-50 border border-slate-100 rounded-4xl">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-text-tertiary mb-4">Quick History</h4>
            {history.length > 0 ? (
              <div className="space-y-3">
                {history.map((h) => (
                  <div key={h.id} className="text-xs font-medium text-slate-600 flex items-center justify-between gap-2 p-2 hover:bg-white rounded-lg transition-colors">
                    <span className="truncate">{h.output}</span>
                    <Icons.clock className="w-3 h-3 shrink-0 opacity-40" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[10px] text-text-tertiary italic text-center py-4">No recent calculations</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
