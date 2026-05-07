"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function CaseConverter() {
  const [input, setInput] = useState("");

  const converters = [
    {
      name: "UPPERCASE",
      fn: (s: string) => s.toUpperCase(),
    },
    {
      name: "lowercase",
      fn: (s: string) => s.toLowerCase(),
    },
    {
      name: "Sentence case",
      fn: (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(),
    },
    {
      name: "Title Case",
      fn: (s: string) => s.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()),
    },
    {
      name: "camelCase",
      fn: (s: string) => s.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase()),
    },
    {
      name: "snake_case",
      fn: (s: string) => s.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g)?.map(x => x.toLowerCase()).join('_') || "",
    },
    {
      name: "kebab-case",
      fn: (s: string) => s.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g)?.map(x => x.toLowerCase()).join('-') || "",
    },
  ];

  const handleConvert = (fn: (s: string) => string) => {
    if (!input.trim()) {
      toast.error("Please enter some text first");
      return;
    }
    const result = fn(input);
    setInput(result);
    toast.success("Converted!");
  };

  const copyToClipboard = () => {
    if (!input) return;
    navigator.clipboard.writeText(input);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
          Your Text
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste your text here..."
          className="w-full h-64 p-6 rounded-3xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all resize-none bg-white text-slate-900 font-medium text-lg shadow-inner"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {converters.map((conv) => (
          <button
            key={conv.name}
            onClick={() => handleConvert(conv.fn)}
            className="px-6 h-12 rounded-xl bg-white border-2 border-slate-100 hover:border-primary hover:text-primary font-bold text-sm text-slate-600 transition-all shadow-sm"
          >
            {conv.name}
          </button>
        ))}
      </div>

      <div className="flex gap-4 pt-4">
            <button
              onClick={copyToClipboard}
              className="text-primary hover:text-primary-dark font-bold text-xs flex items-center gap-2"
            >
              <Icons.copy className="w-4 h-4" />
              Copy Text
            </button>
        <button
          onClick={() => setInput("")}
          className="px-10 h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all border-2 border-slate-100"
        >
          Clear
        </button>
      </div>

      <div className="p-8 rounded-3xl bg-indigo-50 border border-indigo-100">
        <h3 className="text-lg font-bold text-amber-900 mb-2 flex items-center gap-2">
          <Icons.info className="w-5 h-5" />
          Case Tips
        </h3>
        <p className="text-indigo-800/80 leading-relaxed text-sm">
          Quickly switch between different naming conventions. Perfect for developers switching between programming languages or writers formatting titles.
        </p>
      </div>
    </div>
  );
}
