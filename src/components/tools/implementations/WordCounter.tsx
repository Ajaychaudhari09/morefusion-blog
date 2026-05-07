"use client";

import React, { useState, useEffect } from "react";
import { Icons } from "@/lib/icons";

export default function WordCounter() {
  const [text, setText] = useState("");
  const [stats, setStats] = useState({
    words: 0,
    chars: 0,
    charsNoSpaces: 0,
    sentences: 0,
    readingTime: 0
  });

  useEffect(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const sentences = text.split(/[.!?]+/).filter(Boolean).length;
    const readingTime = Math.ceil(words / 200);

    setStats({ words, chars, charsNoSpaces, sentences, readingTime });
  }, [text]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Words", value: stats.words, icon: Icons.type, color: "text-primary" },
          { label: "Chars", value: stats.chars, icon: Icons.alphabetize, color: "text-secondary" },
          { label: "Sentences", value: stats.sentences, icon: Icons.stickyNote, color: "text-green-500" },
          { label: "No Spaces", value: stats.charsNoSpaces, icon: Icons.minus, color: "text-orange-500" },
          { label: "Reading Time", value: `${stats.readingTime}m`, icon: Icons.clock, color: "text-blue-500" }
        ].map((item, idx) => (
          <div key={idx} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 text-center space-y-2">
            <item.icon className={cn("w-6 h-6 mx-auto", item.color)} />
            <div className="text-2xl font-black text-slate-900">{item.value}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-black text-slate-700 uppercase tracking-widest">Your Text</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-80 p-8 bg-white border-4 border-slate-50 rounded-[3rem] shadow-inner font-medium text-lg outline-hidden focus:border-primary transition-all resize-none"
          placeholder="Start typing or paste your content here..."
        />
      </div>

      <div className="flex justify-end">
        <button onClick={() => setText("")} className="text-sm font-bold text-slate-400 hover:text-danger flex items-center gap-2 transition-colors">
          <Icons.trash className="w-4 h-4" /> Clear Text
        </button>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
