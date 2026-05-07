"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function SqlFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  const formatSql = () => {
    if (!input.trim()) {
      toast.error("Please enter some SQL to format");
      return;
    }

    try {
      // Basic SQL formatter logic
      let formatted = input
        .replace(/\s+/g, " ")
        .replace(/\s*,\s*/g, ", ")
        .replace(/\s*\(\s*/g, " (")
        .replace(/\s*\)\s*/g, ") ")
        .replace(/\b(SELECT|FROM|WHERE|INSERT|UPDATE|DELETE|JOIN|LEFT|RIGHT|INNER|OUTER|ON|GROUP BY|ORDER BY|HAVING|LIMIT|UNION|VALUES|SET|AND|OR|AS)\b/gi, (match) => `\n${match.toUpperCase()}`)
        .split("\n")
        .map(line => line.trim())
        .filter(line => line !== "")
        .join("\n")
        .trim();

      setOutput(formatted);
      toast.success("SQL Formatted!");
    } catch (error) {
      toast.error("Error formatting SQL");
    }
  };

  const copyToClipboard = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    toast.success("Copied to clipboard!");
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6">
        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">
            Input SQL
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="SELECT * FROM users WHERE id = 1;"
            className="w-full h-48 p-6 rounded-3xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all resize-none bg-white text-slate-900 font-mono text-sm shadow-inner"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={formatSql}
            className="btn-primary h-14 px-8 rounded-2xl"
          >
            <Icons.sparkles className="w-5 h-5 mr-2" />
            Format SQL
          </button>
          <button
            onClick={clearAll}
            className="px-8 h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all border-2 border-slate-100"
          >
            Clear
          </button>
        </div>

        {output && (
          <div className="space-y-4 animate-fade-in-up">
            <div className="flex items-center justify-between ml-1">
              <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">
                Formatted SQL
              </label>
              <button
                onClick={copyToClipboard}
                className="text-primary hover:text-primary-dark font-bold text-sm flex items-center gap-2"
              >
                <Icons.copy className="w-4 h-4" />
                Copy
              </button>
            </div>
            <pre className="w-full min-h-48 p-6 rounded-3xl bg-slate-900 text-slate-100 font-mono text-sm overflow-x-auto border-2 border-slate-800 shadow-2xl">
              <code>{output}</code>
            </pre>
          </div>
        )}
      </div>

      <div className="p-8 rounded-3xl bg-blue-50 border border-blue-100">
        <h3 className="text-lg font-bold text-blue-900 mb-2 flex items-center gap-2">
          <Icons.info className="w-5 h-5" />
          Pro Tip
        </h3>
        <p className="text-blue-800/80 leading-relaxed text-sm">
          This formatter helps make complex SQL queries readable by aligning keywords and properly spacing elements. It works entirely in your browser.
        </p>
      </div>
    </div>
  );
}
