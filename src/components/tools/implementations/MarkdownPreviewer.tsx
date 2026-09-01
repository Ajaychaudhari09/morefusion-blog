"use client";

import React, { useState, useMemo } from "react";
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

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function parseMarkdownToHtml(md: string): string {
  // First escape raw HTML to prevent XSS
  let text = escapeHtml(md);

  // Fenced code blocks ```lang ... ```
  text = text.replace(/```([\s\S]*?)```/gm, (_, code) => {
    return `<pre class="bg-slate-900 text-slate-100 p-4 rounded-2xl overflow-x-auto text-xs font-mono my-4 border border-slate-800"><code>${code.trim()}</code></pre>`;
  });

  // Inline code `code`
  text = text.replace(/`([^`]+)`/g, '<code class="bg-slate-100 text-primary px-1.5 py-0.5 rounded-md font-mono text-xs font-bold">$1</code>');

  // Headings
  text = text.replace(/^### (.*$)/gm, '<h3 class="text-lg font-black text-slate-900 mt-6 mb-2 tracking-tight">$1</h3>');
  text = text.replace(/^## (.*$)/gm, '<h2 class="text-xl font-black text-slate-900 mt-8 mb-3 tracking-tight border-b pb-1 border-slate-100">$1</h2>');
  text = text.replace(/^# (.*$)/gm, '<h1 class="text-2xl sm:text-3xl font-black text-slate-950 mt-4 mb-4 tracking-tight">$1</h1>');

  // Blockquotes
  text = text.replace(/^> (.*$)/gm, '<blockquote class="border-l-4 border-primary pl-4 py-2 italic text-slate-600 bg-slate-50/70 rounded-r-2xl my-3 font-medium text-sm">$1</blockquote>');

  // Bold & Italic
  text = text.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-black text-slate-900">$1</strong>');
  text = text.replace(/\*(.*?)\*/g, '<em class="italic text-slate-700">$1</em>');

  // Links [text](url) - only allow safe http/https
  text = text.replace(/\[(.*?)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-primary underline font-bold hover:text-primary-dark">$1</a>');

  // Lists (- item, * item)
  text = text.replace(/^[*-] (.*$)/gm, '<li class="ml-5 list-disc text-slate-700 my-1 text-sm">$1</li>');

  // Numbered lists (1. item)
  text = text.replace(/^\d+\.\s(.*$)/gm, '<li class="ml-5 list-decimal text-slate-700 my-1 text-sm">$1</li>');

  // Horizontal Rules (--- or ***)
  text = text.replace(/^(?:---|===|\*\*\*)$/gm, '<hr class="my-6 border-slate-200" />');

  // Paragraphs
  const blocks = text.split(/\n{2,}/);
  const formattedBlocks = blocks.map((b) => {
    const trimmed = b.trim();
    if (!trimmed) return "";
    if (
      trimmed.startsWith("<h") ||
      trimmed.startsWith("<pre") ||
      trimmed.startsWith("<blockquote") ||
      trimmed.startsWith("<li") ||
      trimmed.startsWith("<hr")
    ) {
      return trimmed;
    }
    return `<p class="text-slate-700 leading-relaxed text-sm my-3 font-medium">${trimmed.replace(/\n/g, "<br/>")}</p>`;
  });

  return formattedBlocks.join("\n");
}

export default function MarkdownPreviewer() {
  const [input, setInput] = useState(SAMPLE_MD);

  const previewHtml = useMemo(() => parseMarkdownToHtml(input), [input]);

  const copyHtml = () => {
    navigator.clipboard.writeText(previewHtml);
    toast.success("Parsed HTML copied to clipboard!");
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
            dangerouslySetInnerHTML={{ __html: previewHtml }}
          />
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
