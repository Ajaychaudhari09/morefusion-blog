"use client";

import { useState } from "react";
import { Icons } from "@/lib/icons";
import CopyButton from "@/components/shared/CopyButton";


function reformatJson(source: string, indent: number) {
  JSON.parse(source);
  const tokens = source.match(/"(?:[^"\\]|\\[\s\S])*"|[\[\]{}:,]|[^ \t\r\n\[\]{}:,"]+/g) ?? [];
  const output: string[] = [];
  let depth = 0;
  let length = 0;
  function append(value: string) {
    length += value.length;
    if (length > 1_000_000) throw new Error("Formatted output is too large. Try Minify or a smaller input.");
    output.push(value);
  }
  const line = () => append("\n" + " ".repeat(depth * indent));
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (!indent) { append(token); continue; }
    if (token === "{" || token === "[") {
      append(token);
      depth++;
      if (tokens[i + 1] !== "}" && tokens[i + 1] !== "]") line();
    } else if (token === "}" || token === "]") {
      depth--;
      if (tokens[i - 1] !== "{" && tokens[i - 1] !== "[") line();
      append(token);
    } else if (token === ",") {
      append(token);
      line();
    } else {
      append(token === ":" ? ": " : token);
    }
  }
  return output.join("");
}

export default function JsonFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [clearedHistory, setClearedHistory] = useState(false);

  function formatJson(indent = 2) {
    try {
      setOutput("");
      if (!input.trim()) throw new Error("Paste JSON to get started.");
      if (input.length > 250_000) throw new Error("Input is too large. Try a JSON document under 250,000 characters.");
      setOutput(reformatJson(input, indent));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON");
    }
  }

  function clearSavedHistory() {
    try {
      localStorage.removeItem("morefusion_history_json-formatter");
      setClearedHistory(true);
    } catch {
      setError("Browser storage is unavailable. Clear this site’s saved data in browser settings.");
    }
  }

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
            <label htmlFor="json-input" className="text-xs font-black uppercase tracking-widest text-text-tertiary">Input JSON</label>
            <button onClick={clear} className="text-[10px] font-black uppercase text-primary hover:underline">Clear</button>
          </div>
          <textarea
            id="json-input"
            aria-invalid={!!error}
            aria-describedby={error ? "json-error" : undefined}
            value={input}
            onChange={(e) => { setInput(e.target.value); setOutput(""); setError(null); }}
            placeholder='Paste your JSON here... e.g. {"name":"John","age":30}'
            className="w-full h-80 p-6 rounded-3xl bg-slate-50 border border-slate-200 focus:ring-4 focus:ring-primary/10 outline-none transition-all font-mono text-sm resize-none"
          />
          <div className="flex flex-wrap gap-3">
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
              onClick={() => formatJson(0)}
              className="btn-premium neumorphism grow h-12 rounded-xl text-sm border-slate-200"
            >
              Minify
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label htmlFor="json-output" className="text-xs font-black uppercase tracking-widest text-text-tertiary">Formatted Output</label>
            {output && <div className="flex gap-2"><CopyButton value={output} label="Copy Output" /><button className="edition-button" type="button" onClick={() => { const url=URL.createObjectURL(new Blob([output],{type:"application/json"})); const a=document.createElement("a");a.href=url;a.download="formatted.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000); }}>Download JSON</button></div>}
          </div>
          <div className="relative group">
            <textarea
              id="json-output"
              readOnly
              value={output}
              placeholder="Output will appear here..."
              className="w-full h-80 p-6 rounded-3xl bg-slate-900 text-primary border border-slate-800 outline-none font-mono text-sm resize-none shadow-2xl"
            />
            {error && (
              <div className="absolute inset-0 flex items-center justify-center p-8 bg-red-500/10 backdrop-blur-[2px] rounded-3xl">
                <div id="json-error" role="alert" className="tool-error p-4 rounded-2xl border flex items-start gap-3">
                  <Icons.alertCircle className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <div>
                    <h4 className="font-black text-sm mb-1">Could not format JSON</h4>
                    <p className="text-sm break-words font-medium leading-relaxed">{error}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <p>Your input stays in this tab and is not saved by the formatter.</p>
        <button type="button" className="text-primary underline" onClick={clearSavedHistory}>
          {clearedHistory ? "Old saved history cleared" : "Clear old saved formatter history"}
        </button>
      </div>
    </div>
  );
}
