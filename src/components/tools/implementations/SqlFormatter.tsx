"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";
import { formatSqlQuery } from "@/lib/tool-calculations";

const SAMPLE_QUERY = `SELECT u.id AS user_id, u.first_name, u.last_name, count(o.id) AS total_orders, sum(o.amount) AS total_spent FROM users AS u LEFT JOIN orders AS o ON u.id = o.user_id WHERE u.status = 'active' AND o.created_at >= '2025-01-01' GROUP BY u.id, u.first_name, u.last_name HAVING count(o.id) > 5 ORDER BY total_spent DESC LIMIT 50;`;

export default function SqlFormatter() {
  const [input, setInput] = useState(SAMPLE_QUERY);
  const [output, setOutput] = useState(() => formatSqlQuery(SAMPLE_QUERY));

  const handleFormat = () => {
    if (!input.trim()) {
      toast.error("Please enter a SQL query to format.");
      return;
    }
    const formatted = formatSqlQuery(input);
    setOutput(formatted);
    toast.success("SQL query formatted!");
  };

  const copyToClipboard = () => {
    if (!output) {
      toast.error("No formatted output to copy.");
      return;
    }
    navigator.clipboard.writeText(output);
    toast.success("Copied formatted SQL to clipboard!");
  };

  const clearAll = () => {
    setInput("");
    setOutput("");
    toast.info("Cleared workspace");
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <label className="text-xs font-black uppercase tracking-wider text-slate-700 ml-1">
          Raw SQL Query
        </label>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setInput(SAMPLE_QUERY);
              setOutput(formatSqlQuery(SAMPLE_QUERY));
            }}
            className="text-xs font-bold text-primary hover:underline"
          >
            Load Sample Query
          </button>
          {input && (
            <button
              onClick={clearAll}
              className="text-xs font-bold text-slate-400 hover:text-slate-700"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Input */}
        <div className="space-y-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="SELECT * FROM users WHERE status = 'active';"
            className="w-full h-80 p-5 rounded-3xl border-2 border-slate-100 focus:border-primary focus:ring-0 transition-all resize-none bg-white text-slate-900 font-mono text-xs leading-relaxed shadow-sm outline-hidden"
          />
          <div className="flex gap-3">
            <button
              onClick={handleFormat}
              className="btn-primary flex-1 h-14 rounded-2xl"
            >
              <Icons.sparkles className="w-5 h-5 mr-2" />
              Format SQL Query
            </button>
            <button
              onClick={clearAll}
              className="px-6 h-14 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-all border-2 border-slate-100"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Formatted Output */}
        <div className="space-y-4">
          <div className="relative">
            {output && (
              <button
                onClick={copyToClipboard}
                className="absolute top-4 right-4 z-10 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                aria-label="Copy Formatted SQL"
              >
                <Icons.copy className="w-3.5 h-3.5" />
                Copy
              </button>
            )}
            <pre className="w-full h-80 p-6 rounded-3xl bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed overflow-auto border-2 border-slate-900 shadow-xl">
              <code>{output || "-- Formatted SQL output will appear here..."}</code>
            </pre>
          </div>
        </div>
      </div>

      <div className="p-8 rounded-3xl bg-slate-900 text-white overflow-hidden relative">
        <Icons.terminal className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
        <h3 className="text-lg font-bold mb-2">Tokenizer Architecture</h3>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
          Unlike simple regex replacers that break column aliases like <code>AS total_count</code> or complex <code>JOIN ... ON</code> conditions, our formatter properly tokenizes major clauses and indents fields for clean database readability.
        </p>
      </div>
    </div>
  );
}
