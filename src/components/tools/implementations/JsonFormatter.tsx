"use client";

import { useState, useCallback, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { StorageManager, type HistoryEntry } from "@/lib/storage";
import CopyButton from "@/components/shared/CopyButton";
import { toast } from "sonner";

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setHistory(StorageManager.getHistory("json-formatter"));
  }, []);

  const formatJson = useCallback((indent: number = 2) => {
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, indent);
      setOutput(formatted);
      setError(null);
      
      const entry = StorageManager.saveHistory("json-formatter", {
        toolSlug: "json-formatter",
        input: { input: input.substring(0, 100) },
        output: "Formatted successfully"
      });
      if (entry) setHistory(prev => [entry, ...prev].slice(0, 5));
    } catch (err: any) {
      setError(err.message || "Invalid JSON");
      setOutput("");
    }
  }, [input]);

  const minifyJson = useCallback(() => {
    try {
      if (!input.trim()) return;
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Invalid JSON");
      setOutput("");
    }
  }, [input]);

  const clear = () => {
    setInput("");
    setOutput("");
    setError(null);
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Input JSON</label>
            <button onClick={clear} className="text-[10px] font-black uppercase text-primary hover:underline">Clear</button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Paste your JSON here... e.g. {"name":"John","age":30}'
            className="w-full h-80 p-6 rounded-3xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-mono text-sm resize-none"
          />
          <div className="flex gap-3">
            <button 
              onClick={() => formatJson(2)} 
              className="btn-primary grow h-12 rounded-xl text-sm"
            >
              Prettify (2 Sp)
            </button>
            <button 
              onClick={() => formatJson(4)} 
              className="btn-primary grow h-12 rounded-xl text-sm"
            >
              Prettify (4 Sp)
            </button>
            <button 
              onClick={minifyJson} 
              className="btn-premium neumorphism grow h-12 rounded-xl text-sm border-slate-200"
            >
              Minify
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Formatted Output</label>
            {output && <CopyButton value={output} label="Copy Output" />}
          </div>
          <div className="relative group">
            <textarea
              readOnly
              value={output}
              placeholder="Output will appear here..."
              className="w-full h-80 p-6 rounded-3xl bg-slate-900 text-primary border border-slate-800 outline-none font-mono text-sm resize-none shadow-2xl"
            />
            {error && (
              <div className="absolute inset-0 flex items-center justify-center p-8 bg-red-500/10 backdrop-blur-[2px] rounded-3xl">
                <div className="bg-white p-6 rounded-2xl shadow-xl border border-red-100 flex items-start gap-4 animate-in fade-in zoom-in duration-300">
                  <Icons.alertCircle className="w-6 h-6 text-red-500 shrink-0" />
                  <div>
                    <h4 className="font-black text-red-950 text-sm mb-1">Invalid JSON Structure</h4>
                    <p className="text-xs text-red-700 font-medium leading-relaxed">{error}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick History */}
      {history.length > 0 && (
        <div className="p-8 skeuomorphism rounded-4xl">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-text-tertiary mb-6">Recent Formats</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {history.map((h) => (
              <button 
                key={h.id} 
                onClick={() => setInput(h.input.input)}
                className="p-4 bg-white rounded-2xl border border-slate-100 text-left hover:border-primary/20 transition-all group"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icons.history className="w-3 h-3 text-text-tertiary" />
                  <span className="text-[10px] font-bold text-text-tertiary">{new Date(h.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="text-[10px] font-mono text-slate-500 truncate">{h.input.input}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
