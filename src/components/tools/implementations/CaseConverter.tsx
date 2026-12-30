"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

interface CaseFormat {
  id: string;
  name: string;
  desc: string;
  fn: (s: string) => string;
}

const CASE_FORMATS: CaseFormat[] = [
  {
    id: "uppercase",
    name: "UPPERCASE",
    desc: "ALL LETTERS CAPITALIZED",
    fn: (s) => s.toUpperCase(),
  },
  {
    id: "lowercase",
    name: "lowercase",
    desc: "all letters in small caps",
    fn: (s) => s.toLowerCase(),
  },
  {
    id: "titlecase",
    name: "Title Case",
    desc: "First Letter Of Every Word Capitalized",
    fn: (s) =>
      s.replace(
        /\p{L}[\p{L}\p{M}\p{N}]*/gu,
        (txt) => txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase()
      ),
  },
  {
    id: "sentencecase",
    name: "Sentence case",
    desc: "First letter capitalized. Remaining in lowercase.",
    fn: (s) => {
      return s.toLowerCase().replace(/(^\s*|[.!?]\s*)(\p{L})/gu, (_, sep, char) => sep + char.toUpperCase());
    },
  },
  {
    id: "camelcase",
    name: "camelCase",
    desc: "lowerFirstLetterWithUpperSubsequent",
    fn: (s) => {
      const words = s.match(/[\p{L}\p{M}\p{N}]+/gu) || [];
      const first = words[0];
      if (!first) return "";
      return (
        first.toLowerCase() +
        words
          .slice(1)
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join("")
      );
    },
  },
  {
    id: "pascalcase",
    name: "PascalCase",
    desc: "AllWordsCapitalizedTogether",
    fn: (s) => {
      const words = s.match(/[\p{L}\p{M}\p{N}]+/gu) || [];
      return words
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join("");
    },
  },
  {
    id: "snakecase",
    name: "snake_case",
    desc: "lowercase_words_joined_with_underscores",
    fn: (s) => {
      const words = s.match(/[\p{L}\p{M}\p{N}]+/gu) || [];
      return words.map((w) => w.toLowerCase()).join("_");
    },
  },
  {
    id: "constantcase",
    name: "CONSTANT_CASE",
    desc: "UPPERCASE_WORDS_WITH_UNDERSCORES",
    fn: (s) => {
      const words = s.match(/[\p{L}\p{M}\p{N}]+/gu) || [];
      return words.map((w) => w.toUpperCase()).join("_");
    },
  },
  {
    id: "kebabcase",
    name: "kebab-case",
    desc: "lowercase-words-joined-with-hyphens",
    fn: (s) => {
      const words = s.match(/[\p{L}\p{M}\p{N}]+/gu) || [];
      return words.map((w) => w.toLowerCase()).join("-");
    },
  },
];

export default function CaseConverter() {
  const [input, setInput] = useState("Developer productivity tools for modern engineers");

  const copyToClipboard = (text: string, label: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    toast.success(`Copied ${label}!`);
  };

  const handleClear = () => {
    setInput("");
    toast.info("Cleared input");
  };

  return (
    <div className="space-y-8">
      {/* Input Box */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
            Input Text String
          </label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setInput("Developer productivity tools for modern engineers")}
              className="text-xs font-bold text-primary hover:underline"
            >
              Load Sample Text
            </button>
            {input && (
              <button
                onClick={handleClear}
                className="text-xs font-bold text-slate-400 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>
        </div>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type or paste your text here..."
          className="w-full h-32 p-5 rounded-3xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all resize-none bg-white text-slate-900 font-medium text-base shadow-sm outline-hidden"
        />
      </div>

      {/* Live Case Grid */}
      <div className="space-y-4">
        <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
          Converted Formats
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CASE_FORMATS.map((c) => {
            const converted = input.trim() ? c.fn(input) : "";
            return (
              <div
                key={c.id}
                className="p-5 rounded-2xl bg-white border-2 border-slate-100 shadow-xs flex flex-col justify-between gap-3 group hover:border-primary/20 transition-all"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-wider text-primary">
                    {c.name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold">
                    {c.desc}
                  </span>
                </div>

                <div className="font-mono text-sm font-bold text-slate-900 break-all min-h-[2.5rem] flex items-center">
                  {converted || <span className="text-slate-300 italic text-xs">Enter text above...</span>}
                </div>

                <div className="flex justify-end pt-1">
                  <button
                    onClick={() => copyToClipboard(converted, c.name)}
                    disabled={!converted}
                    className="px-4 py-2 rounded-xl bg-slate-50 hover:bg-primary hover:text-white text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5 disabled:opacity-30 disabled:pointer-events-none"
                  >
                    <Icons.copy className="w-3.5 h-3.5" />
                    Copy
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
