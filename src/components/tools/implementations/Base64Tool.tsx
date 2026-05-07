"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const handleProcess = () => {
    try {
      if (mode === "encode") {
        setOutput(btoa(input));
      } else {
        setOutput(atob(input));
      }
    } catch (err) {
      toast.error("Invalid input for " + mode);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="space-y-8">
      <div className="flex gap-4 p-2 bg-slate-100 rounded-3xl">
        <button
          onClick={() => setMode("encode")}
          className={`flex-1 py-4 px-6 rounded-2xl font-black transition-all ${
            mode === "encode" ? "bg-white text-primary shadow-lg" : "text-slate-500"
          }`}
        >
          Encode
        </button>
        <button
          onClick={() => setMode("decode")}
          className={`flex-1 py-4 px-6 rounded-2xl font-black transition-all ${
            mode === "decode" ? "bg-white text-primary shadow-lg" : "text-slate-500"
          }`}
        >
          Decode
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <label className="block text-sm font-black text-slate-700 uppercase tracking-widest">Input Text</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-64 p-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] font-mono text-lg outline-hidden focus:border-primary transition-all resize-none"
            placeholder={mode === "encode" ? "Paste text here to encode..." : "Paste Base64 here to decode..."}
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-black text-slate-700 uppercase tracking-widest">Output</label>
            {output && (
              <button onClick={copyToClipboard} className="text-primary font-bold text-sm flex items-center gap-2 hover:underline">
                <Icons.save className="w-4 h-4" /> Copy
              </button>
            )}
          </div>
          <div className="w-full h-64 p-6 bg-slate-900 text-green-400 border-2 border-slate-800 rounded-[2rem] font-mono text-lg overflow-auto break-all">
            {output || <span className="text-slate-600 italic">Output will appear here...</span>}
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleProcess}
          className="btn-primary w-full md:w-auto min-w-[200px]"
        >
          <Icons.zap className="w-5 h-5" />
          {mode === "encode" ? "Encode to Base64" : "Decode from Base64"}
        </button>
      </div>
    </div>
  );
}
