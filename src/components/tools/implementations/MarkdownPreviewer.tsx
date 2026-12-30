"use client";

import React, { useState, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

const SAMPLE_MD = `# Welcome to MoreFusion Markdown Studio

Live browser-based markdown renderer. Edit this text to test typography, code syntax, and structure.

## Core Features
- **Fast & Responsive**: Instant client-side parsing.
- *Zero Data Leaks*: Content never leaves your local browser sandbox.
- [Visit MoreFusion](https://morefusion.in) for 20+ utilities.

### Code Demonstration
\`\`\`typescript
interface UserProfile {
  id: string;
  name: string;
  role: "admin" | "engineer";
}
\`\`\`

> "Simplicity is prerequisite for reliability." — Edsger W. Dijkstra

### Key Takeaways
1. Clean structured typography
2. Sanitized HTML output
3. Quick copy tools`;

export default function MarkdownPreviewer() {
  const [input, setInput] = useState(SAMPLE_MD);

  const previewRef = useRef<HTMLDivElement>(null);

  const copyHtml = () => {
    const html = previewRef.current?.innerHTML;
    if (!html) return;
    void navigator.clipboard.writeText(html).then(() => toast.success("Parsed HTML copied to clipboard!"), () => toast.error("Clipboard unavailable."));
  };

  const copyRawMarkdown = () => {
    navigator.clipboard.writeText(input);
    toast.success("Raw Markdown copied!");
  };

  const handleReset = () => {
    setInput("");
    toast.info("Cleared editor");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 min-h-[550px] items-stretch">
        {/* Editor */}
        <div className="space-y-3 flex flex-col">
          <div className="flex items-center justify-between px-1">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest">
              Markdown Source
            </label>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setInput(SAMPLE_MD)}
                className="text-xs font-bold text-primary hover:underline"
              >
                Sample
              </button>
              {input && (
                <button
                  onClick={handleReset}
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
            className="w-full flex-1 min-h-[420px] p-6 rounded-3xl border-2 border-slate-100 focus:border-primary outline-hidden transition-all resize-none bg-white text-slate-900 font-mono text-xs leading-relaxed shadow-xs"
            placeholder="Type or paste markdown code here..."
          />
        </div>

        {/* Live Preview */}
        <div className="space-y-3 flex flex-col">
          <div className="flex items-center justify-between px-1">
            <label className="text-xs font-black text-slate-700 uppercase tracking-widest">
              Live Formatted Preview
            </label>
            <div className="flex items-center gap-3">
              <button
                onClick={copyRawMarkdown}
                className="text-xs font-bold text-slate-500 hover:text-slate-900 flex items-center gap-1"
              >
                <Icons.copy className="w-3.5 h-3.5" /> Markdown
              </button>
              <button
                onClick={copyHtml}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <Icons.code className="w-3.5 h-3.5" /> HTML
              </button>
            </div>
          </div>
          <div
            className="w-full flex-1 min-h-[420px] p-6 sm:p-8 rounded-3xl bg-white border-2 border-slate-100 overflow-y-auto shadow-xs"
            ref={previewRef}><ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml components={{img: ({alt}) => <span>[Image: {alt ?? "external image"}]</span>}}>{input}</ReactMarkdown></div>
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.code className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 text-primary" />
        <h3 className="text-lg font-bold mb-2">Browser-Native Sanitized Renderer</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          All markdown input is automatically sanitized against script injection before compilation. Safe for previewing articles, documentation, notes, and technical snippets.
        </p>
      </div>
    </div>
  );
}
