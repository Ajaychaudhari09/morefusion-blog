"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

const LOREM_TEXT = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

export default function LoremIpsum() {
  const [paragraphs, setParagraphs] = useState(3);
  const [result, setResult] = useState("");

  const generateLorem = () => {
    let text = "";
    for (let i = 0; i < paragraphs; i++) {
      text += LOREM_TEXT + (i < paragraphs - 1 ? "\n\n" : "");
    }
    setResult(text);
    toast.success("Generated!");
  };

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    toast.success("Copied!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end">
        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Number of Paragraphs
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="1"
              max="10"
              value={paragraphs}
              onChange={(e) => setParagraphs(parseInt(e.target.value))}
              className="grow h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <span className="w-12 h-12 flex items-center justify-center bg-white border-2 border-slate-100 rounded-xl font-black text-primary shadow-sm">
              {paragraphs}
            </span>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={generateLorem}
            className="btn-primary h-14 px-10 rounded-2xl grow"
          >
            Generate Text
          </button>
          <button
            onClick={() => setResult("")}
            className="px-8 h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all border-2 border-slate-100"
          >
            Clear
          </button>
        </div>
      </div>

      {result && (
        <div className="space-y-4 animate-fade-in-up">
          <div className="flex items-center justify-between ml-1">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">
              Generated Lorem Ipsum
            </label>
            <button
              onClick={copyToClipboard}
              className="text-primary hover:text-primary-dark font-bold text-sm flex items-center gap-2"
            >
              <Icons.copy className="w-4 h-4" />
              Copy
            </button>
          </div>
          <div className="w-full min-h-[12rem] p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 text-slate-700 leading-relaxed shadow-sm">
            {result.split("\n\n").map((p, i) => (
              <p key={i} className="mb-4 last:mb-0">
                {p}
              </p>
            ))}
          </div>
        </div>
      )}

      <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100">
        <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
          <Icons.info className="w-5 h-5" />
          Placeholder Text
        </h3>
        <p className="text-slate-600 leading-relaxed text-sm">
          Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.
        </p>
      </div>
    </div>
  );
}
