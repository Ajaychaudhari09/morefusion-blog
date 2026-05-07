"use client";

import { useState, useMemo } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

export default function TimeCalculator() {
  const [hours, setHours] = useState<string>("0");
  const [minutes, setMinutes] = useState<string>("0");
  const [seconds, setSeconds] = useState<string>("0");
  const [operation, setOperation] = useState<"add" | "subtract">("add");
  const [history, setHistory] = useState<{ h: number; m: number; s: number; op: string }[]>([]);

  const totalTime = useMemo(() => {
    let totalSec = history.reduce((acc, curr) => {
      const s = curr.h * 3600 + curr.m * 60 + curr.s;
      return curr.op === "add" ? acc + s : acc - s;
    }, 0);

    // Current input
    const currentSec = parseInt(hours || "0") * 3600 + parseInt(minutes || "0") * 60 + parseInt(seconds || "0");
    // We don't add current input to totalTime directly, it's just for display if needed
    
    const absSec = Math.abs(totalSec);
    const h = Math.floor(absSec / 3600);
    const m = Math.floor((absSec % 3600) / 60);
    const s = absSec % 60;

    return { h, m, s, totalSec, isNegative: totalSec < 0 };
  }, [history, hours, minutes, seconds]);

  const addTime = () => {
    const h = parseInt(hours || "0");
    const m = parseInt(minutes || "0");
    const s = parseInt(seconds || "0");
    
    if (h === 0 && m === 0 && s === 0) return;

    setHistory([...history, { h, m, s, op: operation }]);
    setHours("0");
    setMinutes("0");
    setSeconds("0");
  };

  const clear = () => {
    setHistory([]);
    setHours("0");
    setMinutes("0");
    setSeconds("0");
  };

  return (
    <div className="space-y-12 animate-fade-in-up">
      <div className="max-w-2xl mx-auto space-y-10">
        {/* Input Area */}
        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Hours</label>
            <input
              type="number"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full h-16 px-6 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-2xl text-slate-900"
            />
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Minutes</label>
            <input
              type="number"
              value={minutes}
              onChange={(e) => setMinutes(e.target.value)}
              className="w-full h-16 px-6 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-2xl text-slate-900"
            />
          </div>
          <div className="space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Seconds</label>
            <input
              type="number"
              value={seconds}
              onChange={(e) => setSeconds(e.target.value)}
              className="w-full h-16 px-6 rounded-2xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-black text-2xl text-slate-900"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex p-2 bg-slate-100 rounded-2xl">
            <button
              onClick={() => setOperation("add")}
              className={cn(
                "px-6 py-3 rounded-xl font-black text-sm transition-all",
                operation === "add" ? "bg-white text-primary shadow-sm" : "text-text-tertiary hover:text-slate-900"
              )}
            >
              Add (+)
            </button>
            <button
              onClick={() => setOperation("subtract")}
              className={cn(
                "px-6 py-3 rounded-xl font-black text-sm transition-all",
                operation === "subtract" ? "bg-white text-secondary shadow-sm" : "text-text-tertiary hover:text-slate-900"
              )}
            >
              Subtract (-)
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={clear}
              className="px-8 py-4 rounded-2xl font-black text-sm text-text-tertiary hover:text-red-500 transition-colors"
            >
              Clear
            </button>
            <button
              onClick={addTime}
              className="px-10 py-4 rounded-2xl bg-slate-900 text-white font-black text-sm hover:bg-primary transition-all shadow-xl shadow-slate-900/10 active:scale-95"
            >
              Add Entry
            </button>
          </div>
        </div>

        {/* Result Area */}
        <div className="p-10 bg-slate-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 p-8 text-6xl opacity-10 font-black">
            <Icons.clock className="w-12 h-12" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-6 block">Total Duration</span>
          <div className="flex items-center justify-center gap-6">
            <div className="text-center">
              <div className="text-5xl font-black mb-2">{totalTime.isNegative ? "-" : ""}{totalTime.h}</div>
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Hrs</div>
            </div>
            <div className="text-3xl font-black text-white/20 mb-6">:</div>
            <div className="text-center">
              <div className="text-5xl font-black mb-2">{totalTime.m}</div>
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Min</div>
            </div>
            <div className="text-3xl font-black text-white/20 mb-6">:</div>
            <div className="text-center">
              <div className="text-5xl font-black mb-2">{totalTime.s}</div>
              <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Sec</div>
            </div>
          </div>
        </div>

        {/* Entry History */}
        {history.length > 0 && (
          <div className="space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-text-tertiary ml-1">Calculation History</h4>
            <div className="space-y-3">
              {history.map((entry, i) => (
                <div key={i} className="flex items-center justify-between p-5 skeuomorphism rounded-2xl animate-fade-in-up" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black",
                      entry.op === "add" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"
                    )}>
                      {entry.op === "add" ? "+" : "-"}
                    </div>
                    <span className="font-bold text-slate-700">
                      {entry.h}h {entry.m}m {entry.s}s
                    </span>
                  </div>
                  <button 
                    onClick={() => setHistory(history.filter((_, idx) => idx !== i))}
                    className="text-text-tertiary hover:text-red-500 transition-colors"
                  >
                    <Icons.trash className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
