"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import { convertNumberSystem, type NumberRadix } from "@/lib/tool-calculations";

const PRESETS: { label: string; type: NumberRadix; val: string }[] = [
  { label: "Decimal 255", type: "decimal", val: "255" },
  { label: "Binary 101010", type: "binary", val: "101010" },
  { label: "Hex 1A3F", type: "hex", val: "1A3F" },
  { label: "Octal 777", type: "octal", val: "777" },
];

export default function BinaryConverter() {
  const [value, setValue] = useState("255");
  const [type, setType] = useState<NumberRadix>("decimal");

  const results = convertNumberSystem(value, type);

  const handleReset = () => {
    setValue("");
    toast.info("Cleared input");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
                Input Value
              </label>
              {value && (
                <button
                  onClick={handleReset}
                  className="text-xs font-bold text-slate-400 hover:text-slate-700"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="flex gap-2">
              <select
                value={type}
                onChange={(e) => setType(e.target.value as NumberRadix)}
                className="h-14 px-4 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-slate-50 text-slate-900 font-bold text-sm"
                aria-label="Input number system"
              >
                <option value="decimal">Decimal</option>
                <option value="binary">Binary</option>
                <option value="hex">Hexadecimal</option>
                <option value="octal">Octal</option>
              </select>
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={
                  type === "binary"
                    ? "e.g. 101010"
                    : type === "hex"
                    ? "e.g. FF or 1A3"
                    : type === "octal"
                    ? "e.g. 777"
                    : "e.g. 255"
                }
                className="w-full h-14 px-6 rounded-2xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all bg-white text-slate-900 font-bold shadow-sm font-mono"
              />
            </div>
          </div>

          {/* Quick presets */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Quick Samples:
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.label}
                  onClick={() => {
                    setType(p.type);
                    setValue(p.val);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-primary/10 hover:text-primary text-slate-700 font-bold text-xs transition-colors"
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100 space-y-3">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">
              Validation Rules
            </h4>
            <ul className="text-xs text-slate-500 font-bold space-y-2">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Binary accepts only <code className="text-slate-800">0</code> and <code className="text-slate-800">1</code>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Hexadecimal accepts <code className="text-slate-800">0-9</code> and <code className="text-slate-800">A-F</code>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Octal accepts only <code className="text-slate-800">0-7</code>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                Arbitrary length supported via BigInt
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Conversion Breakdown
          </label>
          <div className="grid grid-cols-1 gap-3">
            {value.trim() === "" ? (
              <div className="h-48 flex items-center justify-center rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold text-sm">
                Enter a number to see live conversions.
              </div>
            ) : results ? (
              [
                { label: "Decimal (Base 10)", val: results.decimal, radix: "decimal" },
                { label: "Binary (Base 2)", val: results.binary, radix: "binary" },
                { label: "Hexadecimal (Base 16)", val: results.hex, radix: "hex" },
                { label: "Octal (Base 8)", val: results.octal, radix: "octal" },
              ].map((item) => (
                <div
                  key={item.radix}
                  className="p-5 rounded-2xl bg-white border-2 border-slate-100 shadow-xs flex items-center justify-between group hover:border-primary/30 transition-all"
                >
                  <div className="min-w-0 pr-4">
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary block mb-0.5">
                      {item.label}
                    </span>
                    <span className="text-lg font-black text-slate-900 break-all font-mono">
                      {item.val}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(item.val);
                      toast.success(`Copied ${item.radix.toUpperCase()} value!`);
                    }}
                    className="p-3 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-primary transition-all shrink-0"
                    aria-label={`Copy ${item.label}`}
                  >
                    <Icons.copy className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="p-8 rounded-3xl bg-rose-50 border-2 border-rose-100 text-rose-600 font-bold text-center space-y-2">
                <p className="text-sm font-black uppercase tracking-wider">Invalid Input</p>
                <p className="text-xs text-rose-500 font-medium">
                  The input contains characters that are not valid in {type.toUpperCase()} format.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.terminal className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
        <h3 className="text-lg font-bold mb-2">Developer Architecture Note</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          All number conversions run locally with native arbitrary-precision BigInt engines. This prevents 64-bit IEEE 754 floating-point overflow and guarantees exact bits for cryptographic and binary calculations.
        </p>
      </div>
    </div>
  );
}
