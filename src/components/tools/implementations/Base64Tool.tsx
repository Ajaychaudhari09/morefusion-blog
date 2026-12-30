"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import { utf8ToBase64, base64ToUtf8 } from "@/lib/tool-calculations";

export default function Base64Tool() {
  const [input, setInput] = useState("Hello World! 🚀");
  const [output, setOutput] = useState(() => utf8ToBase64("Hello World! 🚀"));
  const [mode, setMode] = useState<"encode" | "decode">("encode");
  const [urlSafe, setUrlSafe] = useState(false);
  const [fileError, setFileError] = useState("");
  const [isFileOutput, setIsFileOutput] = useState(false);

  const processInput = (text: string, currentMode = mode, isUrlSafe = urlSafe) => {
    setInput(text);
    setIsFileOutput(false);
    setFileError("");
    if (text.length > 2_000_000) { setOutput("Error: Text input exceeds 2,000,000 characters."); return; }
    if (text.length === 0) {
      setOutput("");
      return;
    }

    try {
      if (currentMode === "encode") {
        setOutput(utf8ToBase64(text, isUrlSafe));
      } else {
        setOutput(base64ToUtf8(text));
      }
    } catch {
      setOutput("Error: Invalid input for Base64 decoding.");
    }
  };

  const handleModeSwitch = (newMode: "encode" | "decode") => {
    if (newMode === mode) return;
    setMode(newMode);
    if (isFileOutput) { setInput(""); setOutput(""); setIsFileOutput(false); return; }
    if (output && !output.startsWith("Error:")) {
      setInput(output);
      processInput(output, newMode, urlSafe);
    } else {
      processInput(input, newMode, urlSafe);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    setFileError("");
    if (file.size > 5 * 1024 * 1024) {
      setFileError("Choose a file smaller than 5 MiB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setInput(`[File: ${file.name}] (${(file.size / 1024).toFixed(1)} KB)`);
      setIsFileOutput(true);
      setOutput(result);
      toast.success(`Encoded ${file.name} to Base64!`);
    };
    reader.onerror = () => setFileError("The file could not be read.");
    reader.readAsDataURL(file);
  };

  const downloadDecodedFile = () => {
    try {
      const raw = input.trim();
      const encoded = raw.startsWith("data:") ? raw.slice(raw.indexOf(",")+1) : raw;
      if (!raw || encoded.length > 7_000_000 || (raw.startsWith("data:") && !/^data:[^,]*;base64,/i.test(raw))) throw new Error();
      const binary = atob(encoded.replace(/-/g,"+").replace(/_/g,"/").replace(/\s/g,""));
      const bytes = Uint8Array.from(binary, c=>c.charCodeAt(0));
      if (bytes.length > 5*1024*1024) throw new Error();
      const url = URL.createObjectURL(new Blob([bytes], {type:"application/octet-stream"}));
      const a = document.createElement("a"); a.href=url; a.download="decoded-file.bin"; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
      setFileError("");
    } catch {setFileError("Invalid or oversized Base64 file data (maximum 5 MiB decoded).");}
  };

  const handleReset = () => {
    setIsFileOutput(false);
    setInput("");
    setOutput("");
    setFileError("");
    toast.info("Cleared workspace");
  };

  const copyToClipboard = () => {
    if (!output || output.startsWith("Error:")) {
      toast.error("No valid output to copy");
      return;
    }
    navigator.clipboard.writeText(output);
    toast.success("Copied output to clipboard!");
  };

  return (
    <div className="space-y-8">
      {fileError && <p className="tool-error p-3" role="alert">{fileError}</p>}
      {/* Mode Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex p-1.5 bg-slate-100 rounded-2xl w-full sm:w-auto">
          <button
            onClick={() => handleModeSwitch("encode")}
            className={`flex-1 sm:flex-initial py-3 px-8 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
              mode === "encode" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Encode Text
          </button>
          <button
            onClick={() => handleModeSwitch("decode")}
            className={`flex-1 sm:flex-initial py-3 px-8 rounded-xl font-black text-xs uppercase tracking-wider transition-all ${
              mode === "decode" ? "bg-white text-primary shadow-sm" : "text-slate-500 hover:text-slate-900"
            }`}
          >
            Decode Text
          </button>
        </div>

        <div className="flex items-center gap-4 w-full sm:w-auto justify-end">
          {mode === "encode" && (
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={urlSafe}
                onChange={(e) => {
                  setUrlSafe(e.target.checked);
                  processInput(input, mode, e.target.checked);
                }}
                className="w-4 h-4 rounded-md text-primary focus:ring-primary border-slate-300"
              />
              URL-Safe Base64 (- and _)
            </label>
          )}

          {mode === "encode" ? <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors">
            <Icons.download className="w-3.5 h-3.5" />
            Encode File
            <input
              type="file"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label> : <button type="button" onClick={downloadDecodedFile} className="edition-button">Download decoded bytes (.bin)</button>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Input */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest">
              {mode === "encode" ? "Input String (Unicode & UTF-8 Safe)" : "Base64 Encoded String"}
            </label>
            {input && (
              <button
                onClick={handleReset}
                className="text-xs font-bold text-slate-400 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>
          <textarea
            value={input}
            onChange={(e) => processInput(e.target.value)}
            className="w-full h-72 p-6 bg-white border-2 border-slate-100 rounded-[2rem] font-mono text-sm outline-hidden focus:border-primary transition-all resize-none shadow-sm text-slate-900"
            placeholder={
              mode === "encode"
                ? "Type or paste anything here (supports emojis, Hindi, Japanese, Unicode)..."
                : "Paste Base64 encoded string here..."
            }
          />
          <div className="text-[10px] text-slate-400 font-bold">
            {input.length} characters
          </div>
        </div>

        {/* Output */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-widest">
              {mode === "encode" ? "Base64 Result" : "Decoded UTF-8 Plain Text"}
            </label>
            {output && !output.startsWith("Error:") && (
              <button
                onClick={copyToClipboard}
                className="text-primary font-bold text-xs flex items-center gap-1.5 hover:underline"
              >
                <Icons.copy className="w-3.5 h-3.5" /> Copy Output
              </button>
            )}
          </div>
          <div
            className={`w-full h-72 p-6 rounded-[2rem] font-mono text-sm overflow-auto break-all shadow-sm border-2 ${
              output.startsWith("Error:")
                ? "bg-rose-50 border-rose-200 text-rose-700"
                : "bg-slate-950 border-slate-900 text-emerald-400"
            }`}
          >
            {output || <span className="text-slate-600 italic">Output will appear here instantly...</span>}
          </div>
          <div className="text-[10px] text-slate-400 font-bold">
            {output && !output.startsWith("Error:") ? `${output.length} characters` : ""}
          </div>
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.shieldCheck className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 text-emerald-400" />
        <h3 className="text-lg font-bold mb-2">UTF-8 Unicode Architecture</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          Standard browser <code>btoa</code> throws DOMExceptions on multi-byte characters. This tool uses native <code>TextEncoder</code> byte serialization to flawlessly encode emojis (🚀), Asian typography, diacritics, and symbols 100% locally.
        </p>
      </div>
    </div>
  );
}
