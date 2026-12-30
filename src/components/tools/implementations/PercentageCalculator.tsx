"use client";

import React, { useState, useMemo, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { StorageManager, type HistoryEntry } from "@/lib/storage";
import CopyButton from "@/components/shared/CopyButton";
import Tabs from "@/components/shared/Tabs";
import { calculatePercentage } from "@/lib/tool-calculations";
import { toast } from "sonner";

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
        const p = parseFloat(val1);
        const v = parseFloat(val2);
        if (isNaN(p) || isNaN(v)) return null;
        return calculatePercentage("percent", p, v);
      }
      case "change": {
        const v1 = parseFloat(change1);
        const v2 = parseFloat(change2);
        if (isNaN(v1) || isNaN(v2)) return null;
        return calculatePercentage("change", v1, v2);
      }
      case "reverse": {
        const v1 = parseFloat(rev1);
        const v2 = parseFloat(rev2);
        if (isNaN(v1) || isNaN(v2)) return null;
        return calculatePercentage("reverse", v1, v2);
      }
    }
  }, [mode, val1, val2, change1, change2, rev1, rev2]);

  const handleSave = () => {
    if (!result) return;
    const entry = StorageManager.saveHistory("percentage-calculator", {
      toolSlug: "percentage-calculator",
      input: { mode, val1, val2, change1, change2, rev1, rev2 },
      output: result.text,
    });
    if (entry) setHistory((prev) => [entry, ...prev].slice(0, 5));
    toast.success("Saved to history!");
  };

  const handleReset = () => {
    if (mode === "percent") {
      setVal1("");
      setVal2("");
    } else if (mode === "change") {
      setChange1("");
      setChange2("");
    } else {
      setRev1("");
      setRev2("");
    }
    toast.info("Cleared inputs");
  };

  return (
    <div className="space-y-12 animate-fade-in-up">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        {/* Left: Calculator Inputs */}
        <div className="flex-1 w-full space-y-8">
          <Tabs
            tabs={[
              {
                label: "Find Percent",
                value: "percent",
                active: mode === "percent",
                onClick: () => setMode("percent"),
                icon: <Icons.percent className="w-4 h-4" />,
              },
              {
                label: "Percent Change",
                value: "change",
                active: mode === "change",
                onClick: () => setMode("change"),
                icon: <Icons.trendingUp className="w-4 h-4" />,
              },
              {
                label: "Reverse Calculation",
                value: "reverse",
                active: mode === "reverse",
                onClick: () => setMode("reverse"),
                icon: <Icons.refresh className="w-4 h-4" />,
              },
            ]}
          />

          <div
            key={mode}
            className="space-y-6 p-8 bg-slate-50 rounded-4xl border border-slate-100"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mode === "percent" && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">
                      Percentage (%)
                    </label>
                    <input
                      type="number"
                      value={val1}
                      onChange={(e) => setVal1(e.target.value)}
                      placeholder="e.g. 15"
                      className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg bg-white text-slate-900"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">
                      Of Total Value
                    </label>
                    <input
                      type="number"
                      value={val2}
                      onChange={(e) => setVal2(e.target.value)}
                      placeholder="e.g. 200"
                      className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg bg-white text-slate-900"
                    />
                  </div>
                </>
              )}

              {mode === "change" && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">
                      Initial / Old Value
                    </label>
                    <input
                      type="number"
                      value={change1}
                      onChange={(e) => setChange1(e.target.value)}
                      placeholder="e.g. 100"
                      className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg bg-white text-slate-900"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">
                      Final / New Value
                    </label>
                    <input
                      type="number"
                      value={change2}
                      onChange={(e) => setChange2(e.target.value)}
                      placeholder="e.g. 150"
                      className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg bg-white text-slate-900"
                    />
                  </div>
                </>
              )}

              {mode === "reverse" && (
                <>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">
                      Given Part Value (X)
                    </label>
                    <input
                      type="number"
                      value={rev1}
                      onChange={(e) => setRev1(e.target.value)}
                      placeholder="e.g. 30"
                      className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg bg-white text-slate-900"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">
                      Is What Percentage (%)
                    </label>
                    <input
                      type="number"
                      value={rev2}
                      onChange={(e) => setRev2(e.target.value)}
                      placeholder="e.g. 15"
                      className="w-full h-14 px-6 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-lg bg-white text-slate-900"
                    />
                  </div>
                </>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-200 font-bold text-xs transition-colors"
              >
                Clear Inputs
              </button>
            </div>
          </div>
        </div>

        {/* Right: Real-time Result */}
        <div className="w-full md:w-80 space-y-6">
          <div className="p-8 bg-slate-900 rounded-4xl text-white shadow-2xl relative overflow-hidden group">
            <div className="pointer-events-none absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-4 block">
              Calculation Result
            </span>
            {result ? (
              <>
                <div className="text-3xl font-black mb-3 tracking-tight text-white leading-tight">
                  {result.text}
                </div>
                <div className="text-xs font-mono text-white/50 mb-8 break-all">
                  {result.formula}
                </div>
                <div className="flex gap-3">
                  <CopyButton
                    value={result.result.toString()}
                    className="bg-white/10 hover:bg-white/20 text-white border-none grow"
                  />
                  <button
                    onClick={handleSave}
                    className="w-12 h-12 bg-primary text-white flex items-center justify-center rounded-xl hover:scale-105 transition-all shadow-lg shadow-primary/20"
                    aria-label="Save to History"
                  >
                    <Icons.save className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <p className="text-slate-400 text-sm font-medium py-6">
                Enter values to calculate
              </p>
            )}
          </div>

          <div className="p-6 bg-slate-50 border border-slate-100 rounded-4xl">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-text-tertiary mb-4">
              Quick History
            </h4>
            {history.length > 0 ? (
              <div className="space-y-3">
                {history.map((h) => (
                  <div
                    key={h.id}
                    className="text-xs font-medium text-slate-600 flex items-center justify-between gap-2 p-2 hover:bg-white rounded-lg transition-colors"
                  >
                    <span className="truncate">{h.output}</span>
                    <Icons.clock className="w-3 h-3 shrink-0 opacity-40" />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[10px] text-text-tertiary italic text-center py-4">
                No recent calculations
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
