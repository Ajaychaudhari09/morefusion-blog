"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function HasherTool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [algo, setAlgo] = useState("SHA-256");

  const generateHash = async () => {
    if (!input) return;
    try {
      const msgUint8 = new TextEncoder().encode(input);
      const hashBuffer = await crypto.subtle.digest(algo, msgUint8);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      setOutput(hashHex);
    } catch (err) {
      toast.error("Hashing failed");
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output);
    toast.success("Hash copied!");
  };

  return (
    <div className="space-y-8">
      <div className="flex gap-4 p-2 bg-slate-100 rounded-3xl overflow-x-auto">
        {["SHA-1", "SHA-256", "SHA-384", "SHA-512"].map((a) => (
          <button
            key={a}
            onClick={() => setAlgo(a)}
            className={`whitespace-nowrap flex-1 py-4 px-6 rounded-2xl font-black transition-all ${
              algo === a ? "bg-white text-primary shadow-lg" : "text-slate-500"
            }`}
          >
            {a}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-black text-slate-700 uppercase tracking-widest mb-3">Input Text</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full h-40 p-6 bg-slate-50 border-2 border-slate-100 rounded-[2rem] font-mono text-lg outline-hidden focus:border-primary transition-all resize-none"
            placeholder="Type or paste text to hash..."
          />
        </div>

        <div className="flex justify-center">
          <button
            onClick={generateHash}
            className="btn-primary w-full md:w-auto"
          >
            <Icons.hash className="w-5 h-5" />
            Generate {algo} Hash
          </button>
        </div>

        {output && (
          <div className="p-8 rounded-[2rem] bg-slate-900 border-2 border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-widest">Hash Result</span>
              <button onClick={copyToClipboard} className="text-green-400 hover:text-green-300 flex items-center gap-2">
                <Icons.save className="w-4 h-4" /> Copy
              </button>
            </div>
            <p className="text-xl font-mono text-green-400 break-all leading-relaxed">
              {output}
            </p>
          </div>
        )}
      </div>

      <div className="p-8 rounded-[2rem] bg-secondary/5 border border-secondary/10">
        <h4 className="font-black text-lg mb-2 flex items-center gap-2 text-secondary">
          <Icons.shieldCheck className="w-5 h-5" />
          Secure & Private
        </h4>
        <p className="text-slate-600 font-medium">Hashing is performed locally in your browser using the Web Crypto API. Your plain text never leaves your device.</p>
      </div>
    </div>
  );
}
