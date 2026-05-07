"use client";

import { useState, useCallback, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import CopyButton from "@/components/shared/CopyButton";

export default function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [version, setVersion] = useState<4 | 1>(4);
  const [uuids, setUuids] = useState<string[]>([]);

  const generateUuids = useCallback(() => {
    const newUuids = [];
    for (let i = 0; i < count; i++) {
      if (version === 4) {
        // v4 UUID
        newUuids.push(crypto.randomUUID());
      } else {
        // v1-like UUID (simplified for browser)
        const timestamp = Date.now().toString(16);
        const random = Math.random().toString(16).substring(2, 10);
        newUuids.push(`${timestamp}-1000-8000-${random}-${random}`);
      }
    }
    setUuids(newUuids);
  }, [count, version]);

  useEffect(() => {
    generateUuids();
  }, [generateUuids]);

  return (
    <div className="space-y-12 max-w-3xl mx-auto animate-fade-in-up">
      {/* Settings Control */}
      <div className="p-8 skeuomorphism rounded-4xl bg-white flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 w-full space-y-4">
          <div className="flex justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Quantity</label>
            <span className="font-black text-primary">{count}</span>
          </div>
          <input 
            type="range" min="1" max="20" value={count} 
            onChange={(e) => setCount(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
          />
        </div>
        
        <div className="flex bg-slate-100 p-1.5 rounded-2xl">
          <button 
            onClick={() => setVersion(4)}
            className={cn("px-6 py-3 rounded-xl text-xs font-black uppercase transition-all", version === 4 ? "bg-white shadow-md text-primary" : "text-text-tertiary")}
          >
            v4 (Random)
          </button>
          <button 
            onClick={() => setVersion(1)}
            className={cn("px-6 py-3 rounded-xl text-xs font-black uppercase transition-all", version === 1 ? "bg-white shadow-md text-primary" : "text-text-tertiary")}
          >
            v1 (Time)
          </button>
        </div>

        <button 
          onClick={generateUuids}
          className="btn-primary h-14 px-8 rounded-2xl shrink-0"
        >
          Refresh <Icons.refresh className="w-4 h-4" />
        </button>
      </div>

      {/* Results List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-4">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-text-tertiary">Generated Identifiers</h3>
          <button 
            onClick={() => {
              navigator.clipboard.writeText(uuids.join("\n"));
              // Use toast instead of alert for premium feel
              import('sonner').then(({ toast }) => toast.success("All UUIDs copied!"));
            }}
            className="text-[10px] font-black uppercase text-primary hover:underline"
          >
            Copy All
          </button>
        </div>
        
        <div className="space-y-3">
          {uuids.map((uuid, i) => (
            <div
              key={`${uuid}-${i}`}
              style={{ animationDelay: `${i * 0.05}s` }}
              className="group p-6 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between hover:border-primary/20 hover:bg-white transition-all animate-fade-in-up"
            >
              <code className="text-sm md:text-lg font-mono font-bold text-slate-700">{uuid}</code>
              <CopyButton value={uuid} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>

      {/* Educational Footer */}
      <div className="p-8 bg-slate-900 rounded-[3rem] text-white flex flex-col md:flex-row gap-8 items-center">
        <div className="w-16 h-16 bg-primary/20 text-primary flex items-center justify-center rounded-2xl shrink-0">
          <Icons.binary className="w-8 h-8" />
        </div>
        <div>
          <h4 className="font-black text-xl mb-2">What is a UUID?</h4>
          <p className="text-sm text-white/50 font-medium leading-relaxed">
            A Universally Unique Identifier (UUID) is a 128-bit number used to uniquely identify information in computer systems. 
            Version 4 is completely random, while Version 1 is based on the current time and node identifier.
          </p>
        </div>
      </div>
    </div>
  );
}
