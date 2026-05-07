"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function BinaryConverter() {
  const [value, setValue] = useState("");
  const [type, setType] = useState<"decimal" | "binary" | "hex" | "octal">("decimal");

  const convert = (val: string, from: typeof type) => {
    if (!val) return { decimal: "", binary: "", hex: "", octal: "" };
    
    try {
      let decimal: number;
      if (from === "decimal") decimal = parseInt(val, 10);
      else if (from === "binary") decimal = parseInt(val, 2);
      else if (from === "hex") decimal = parseInt(val, 16);
      else if (from === "octal") decimal = parseInt(val, 8);
      else decimal = NaN;

      if (isNaN(decimal)) return null;

      return {
        decimal: decimal.toString(10),
        binary: decimal.toString(2),
        hex: decimal.toString(16).toUpperCase(),
        octal: decimal.toString(8),
      };
    } catch (e) {
      return null;
    }
  };

  const results = convert(value, type);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="space-y-4">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
              Input Value
            </label>
            <div className="flex gap-2">
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="h-14 px-4 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-slate-50 text-slate-900 font-bold text-sm"
              >
                <option value="decimal">Decimal</option>
                <option value="binary">Binary</option>
                <option value="hex">Hex</option>
                <option value="octal">Octal</option>
              </select>
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Enter value..."
                className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm"
              />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Quick Tips</h4>
            <ul className="text-xs text-slate-500 font-bold space-y-2">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Binary uses only 0 and 1
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Hex uses 0-9 and A-F
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Octal uses 0-7
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Conversion Results
          </label>
          <div className="grid grid-cols-1 gap-4">
            {results ? (
              Object.entries(results).map(([key, val]) => (
                <div key={key} className="p-6 rounded-2xl bg-white border-2 border-slate-100 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-1">{key}</span>
                    <span className="text-xl font-black text-slate-900 break-all">{val || "0"}</span>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(val);
                      toast.success(`${key.toUpperCase()} copied!`);
                    }}
                    className="p-3 rounded-xl hover:bg-slate-50 text-slate-400 hover:text-primary transition-all"
                  >
                    <Icons.share className="w-5 h-5" />
                  </button>
                </div>
              ))
            ) : (
              <div className="h-48 flex items-center justify-center rounded-2xl bg-red-50 border-2 border-dashed border-red-100 text-red-400 font-bold">
                Invalid Input for selected system
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.terminal className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
        <h3 className="text-lg font-bold mb-2">Developer Note</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          Computer systems natively use binary (base-2). Hexadecimal (base-16) is often used in programming to represent binary data in a more human-friendly way.
        </p>
      </div>
    </div>
  );
}
