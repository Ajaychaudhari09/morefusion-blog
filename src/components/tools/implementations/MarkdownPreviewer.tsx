"use client";

import React, { useState, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function MarkdownPreviewer() {
  const [input, setInput] = useState("# Welcome to MoreFusion Markdown\n\nEdit this text to see the **live preview**.\n\n### Features:\n- Live rendering\n- Clean interface\n- Browser native\n\n> Simple and fast.");
  const [preview, setPreview] = useState("");

  useEffect(() => {
    // Very basic markdown to HTML converter for "no heavy library" rule
    let html = input
      .replace(/^# (.*$)/gm, '<h1 class="text-3xl font-black mb-4">$1</h1>')
      .replace(/^## (.*$)/gm, '<h2 class="text-2xl font-bold mb-3">$1</h2>')
      .replace(/^### (.*$)/gm, '<h3 class="text-xl font-bold mb-2">$1</h3>')
      .replace(/\*\*(.*)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*)\*/g, '<em>$1</em>')
      .replace(/^> (.*$)/gm, '<blockquote class="border-l-4 border-primary pl-4 py-2 italic bg-slate-50 rounded-r-xl mb-4">$1</blockquote>')
      .replace(/^- (.*$)/gm, '<li class="ml-4 list-disc mb-1">$1</li>')
      .replace(/\n\n/g, '<div class="mb-4"></div>')
      .replace(/\n/g, '<br />');
    
    setPreview(html);
  }, [input]);

  const copyHtml = () => {
    navigator.clipboard.writeText(preview);
    toast.success("HTML copied to clipboard!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[500px]">
        <div className="space-y-4 flex flex-col">
          <div className="flex items-center justify-between ml-1">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">
              Editor
            </label>
            <span className="text-[10px] bg-slate-100 px-2 py-1 rounded-md text-slate-500 font-bold">
              MARKDOWN
            </span>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full grow p-8 rounded-[2rem] border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all resize-none bg-slate-50 text-slate-900 font-mono text-sm shadow-inner"
          />
        </div>

        <div className="space-y-4 flex flex-col">
          <div className="flex items-center justify-between ml-1">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">
              Preview
            </label>
            <button
              onClick={copyHtml}
              className="text-primary hover:text-primary-dark font-bold text-xs flex items-center gap-2"
            >
              <Icons.code className="w-4 h-4" />
              Copy HTML
            </button>
          </div>
          <div 
            className="w-full grow p-8 rounded-[2rem] bg-white border-2 border-slate-100 overflow-y-auto prose prose-slate max-w-none shadow-sm"
            dangerouslySetInnerHTML={{ __html: preview }}
          />
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-amber-50 border border-amber-100">
        <h3 className="text-lg font-bold text-amber-900 mb-2 flex items-center gap-2">
          <Icons.info className="w-5 h-5" />
          Markdown Guide
        </h3>
        <p className="text-amber-800/80 leading-relaxed text-sm mb-4">
          Use standard markdown syntax to format your notes. This previewer supports basic headers, bold, italics, blockquotes, and lists.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono text-amber-900/60">
          <div># Header 1</div>
          <div>**Bold**</div>
          <div>&gt; Quote</div>
          <div>- List</div>
        </div>
      </div>
    </div>
  );
}
