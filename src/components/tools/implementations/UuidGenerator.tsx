"use client";

import React, { useState, useCallback, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import CopyButton from "@/components/shared/CopyButton";
import { toast } from "sonner";

export default function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [version, setVersion] = useState<4 | 1>(4);
  const [uppercase, setUppercase] = useState(false);
  const [noHyphens, setNoHyphens] = useState(false);
  const [uuids, setUuids] = useState<string[]>([]);

  const generateUuids = useCallback(() => {
    const newUuids: string[] = [];
    for (let i = 0; i < count; i++) {
      let id = "";
      if (version === 4) {
        id = typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
              const r = (Math.random() * 16) | 0;
              const v = c === "x" ? r : (r & 0x3) | 0x8;
              return v.toString(16);
            });
      } else {
        // Standard RFC-4122 v1 format (time-low, time-mid, time-hi-and-version, clk-seq, node)
        const now = Date.now();
        const timeHex = (BigInt(now) * BigInt(10000) + BigInt("122192928000000000")).toString(16).padStart(15, "0");
        const timeLow = timeHex.slice(-8);
        const timeMid = timeHex.slice(-12, -8);
        const timeHi = "1" + timeHex.slice(-15, -12);
        const clkSeq = ((Math.random() * 0x3fff) | 0x8000).toString(16);
        const node = Array.from(crypto.getRandomValues(new Uint8Array(6)))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
        id = `${timeLow}-${timeMid}-${timeHi}-${clkSeq}-${node}`;
      }

      if (noHyphens) id = id.replace(/-/g, "");
      if (uppercase) id = id.toUpperCase();
      else id = id.toLowerCase();

      newUuids.push(id);
    }
    setUuids(newUuids);
  }, [count, version, uppercase, noHyphens]);

  useEffect(() => {
    generateUuids();
  }, [generateUuids]);

  const copyAllUuids = () => {
    navigator.clipboard.writeText(uuids.join("\n"));
    toast.success(`Copied ${uuids.length} UUID(s) to clipboard!`);
  };

  return (
    <div className="space-y-10 max-w-3xl mx-auto animate-fade-in-up">
      {/* Settings Controls */}
      <div className="p-8 bg-white border-2 border-slate-100 rounded-4xl space-y-6 shadow-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1 w-full space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-black uppercase tracking-widest text-slate-700">
                Quantity
              </label>
              <span className="font-black text-primary text-lg font-mono">{count}</span>
            </div>
            <input
              type="range"
              min="1"
              max="25"
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
              aria-label="UUID quantity"
            />
          </div>

          <div className="flex bg-slate-100 p-1.5 rounded-2xl w-full md:w-auto">
            <button
              onClick={() => setVersion(4)}
              className={cn(
                "flex-1 md:flex-initial px-5 py-2.5 rounded-xl text-xs font-black uppercase transition-all",
                version === 4
                  ? "bg-white shadow-sm text-primary"
                  : "text-slate-500 hover:text-slate-900"
              )}
            >
              v4 (Random CSPRNG)
            </button>
            <button
              onClick={() => setVersion(1)}
              className={cn(
                "flex-1 md:flex-initial px-5 py-2.5 rounded-xl text-xs font-black uppercase transition-all",
                version === 1
                  ? "bg-white shadow-sm text-primary"
                  : "text-slate-500 hover:text-slate-900"
              )}
            >
              v1 (Time-based)
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={uppercase}
                onChange={(e) => setUppercase(e.target.checked)}
                className="w-4 h-4 rounded-md text-primary focus:ring-primary border-slate-300"
              />
              UPPERCASE
            </label>
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={noHyphens}
                onChange={(e) => setNoHyphens(e.target.checked)}
                className="w-4 h-4 rounded-md text-primary focus:ring-primary border-slate-300"
              />
              No Hyphens (32-char hex)
            </label>
          </div>

          <button
            onClick={generateUuids}
            className="btn-primary h-12 px-6 rounded-2xl flex items-center gap-2"
          >
            <Icons.refresh className="w-4 h-4" /> Regenerate
          </button>
        </div>
      </div>

      {/* Results List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-500">
            Generated UUIDs ({uuids.length})
          </h3>
          <button
            onClick={copyAllUuids}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
          >
            <Icons.copy className="w-3.5 h-3.5" /> Copy All
          </button>
        </div>

        <div className="space-y-3">
          {uuids.map((uuid, i) => (
            <div
              key={`${uuid}-${i}`}
              className="p-5 bg-white border-2 border-slate-100 rounded-2xl flex items-center justify-between hover:border-primary/20 transition-all shadow-2xs group"
            >
              <code className="text-xs sm:text-base font-mono font-bold text-slate-800 break-all pr-4">
                {uuid}
              </code>
              <CopyButton
                value={uuid}
                className="shrink-0 bg-slate-100 hover:bg-primary hover:text-white text-slate-700 border-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Educational Footer */}
      <div className="p-8 bg-slate-900 rounded-[3rem] text-white flex flex-col md:flex-row gap-6 items-center">
        <div className="w-14 h-14 bg-primary/20 text-primary flex items-center justify-center rounded-2xl shrink-0">
          <Icons.binary className="w-7 h-7" />
        </div>
        <div>
          <h4 className="font-black text-lg mb-1">RFC-4122 Standard Conformance</h4>
          <p className="text-xs text-white/70 font-medium leading-relaxed">
            UUIDs are 128-bit identifiers with 3.4 × 10³⁸ possible combinations. Version 4 uses CSPRNG cryptographic randomness. Generated purely in browser memory with zero network logging.
          </p>
        </div>
      </div>
    </div>
  );
}
