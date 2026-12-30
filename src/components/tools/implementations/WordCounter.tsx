"use client";

import React, { useState, useMemo } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function WordCounter() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
    const paragraphs = text.split(/\n+/).filter((p) => p.trim().length > 0).length;
    const readingTimeMin = Math.ceil(words / 200);
    const speakingTimeMin = Math.ceil(words / 130);

    return {
      words,
      chars,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingTimeMin,
      speakingTimeMin,
    };
  }, [text]);

  const copyText = () => {
    if (!text.trim()) return;
    navigator.clipboard.writeText(text);
    toast.success("Text copied to clipboard!");
  };

  const handleClear = () => {
    setText("");
    toast.info("Cleared text");
  };

  return (
    <div className="space-y-8">
      {/* Editor Box */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label htmlFor="word-count-input" className="block text-xs font-black text-slate-700 uppercase tracking-widest ml-1">
            Input Content
          </label>
          <div className="flex items-center gap-3">
            {text && (
              <>
                <button
                  onClick={copyText}
                  className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                >
                  <Icons.copy className="w-3.5 h-3.5" /> Copy Text
                </button>
                <button
                  onClick={handleClear}
                  className="text-xs font-bold text-rose-500 hover:text-rose-700 flex items-center gap-1"
                >
                  <Icons.trash className="w-3.5 h-3.5" /> Clear
                </button>
              </>
            )}
          </div>
        </div>

        <textarea
          id="word-count-input"
          maxLength={200000}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-80 p-6 bg-white border-2 border-slate-100 rounded-[2.5rem] shadow-sm font-medium text-base outline-hidden focus:border-primary transition-all resize-y text-slate-900 leading-relaxed"
          placeholder="Start typing or paste your content here to calculate real-time word count, paragraph metrics, and reading times..."
        />
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: "Words", value: stats.words, icon: Icons.type, color: "text-primary" },
          { label: "Characters", value: stats.chars, icon: Icons.code, color: "text-blue-600" },
          { label: "No Spaces", value: stats.charsNoSpaces, icon: Icons.minus, color: "text-purple-600" },
          { label: "Sentences", value: stats.sentences, icon: Icons.stickyNote, color: "text-emerald-600" },
          { label: "Paragraphs", value: stats.paragraphs, icon: Icons.layers, color: "text-amber-600" },
          { label: "Reading Time", value: `${stats.readingTimeMin} min`, icon: Icons.clock, color: "text-rose-600" },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-3xl bg-slate-50 border border-slate-100 text-center space-y-1.5 shadow-2xs"
            >
              <Icon className={cn("w-5 h-5 mx-auto", item.color)} />
              <div className="text-2xl font-black text-slate-950 tabular-nums">
                {item.value}
              </div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                {item.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Speaking vs Reading Estimates */}
      <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-600">
        <div className="flex items-center gap-2">
          <Icons.clock className="w-4 h-4 text-primary" />
          <span>
            Estimated Speaking Time (130 wpm):{" "}
            <strong className="text-slate-900">{stats.speakingTimeMin} minute(s)</strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Icons.fileText className="w-4 h-4 text-emerald-600" />
          <span>
            Estimated Reading Time (200 wpm):{" "}
            <strong className="text-slate-900">{stats.readingTimeMin} minute(s)</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
