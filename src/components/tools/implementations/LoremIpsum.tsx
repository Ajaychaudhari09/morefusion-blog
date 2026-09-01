"use client";

import React, { useState, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

const LOREM_WORDS = [
  "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
  "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
  "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud",
  "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo",
  "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate",
  "velit", "esse", "cillum", "fugiat", "nulla", "pariatur", "excepteur", "sint",
  "occaecat", "cupidatat", "non", "proident", "sunt", "culpa", "qui", "officia",
  "deserunt", "mollit", "anim", "id", "est", "laborum", "perspiciatis", "unde",
  "omnis", "iste", "natus", "error", "voluptatem", "accusantium", "doloremque",
  "laudantium", "totam", "rem", "aperiam", "eaque", "ipsa", "quae", "ab", "illo",
  "inventore", "veritatis", "quasi", "architecto", "beatae", "vitae", "dicta",
  "explicabo", "nemo", "ipsam", "quia", "voluptas", "aspernatur", "aut", "odit"
];

function generateSentence(): string {
  const length = Math.floor(Math.random() * 10) + 8;
  const words: string[] = [];
  for (let i = 0; i < length; i++) {
    const word = LOREM_WORDS[Math.floor(Math.random() * LOREM_WORDS.length)];
    words.push(word);
  }
  const str = words.join(" ");
  return str.charAt(0).toUpperCase() + str.slice(1) + ".";
}

function generateParagraph(sentencesCount = 5): string {
  const sentences: string[] = [];
  for (let i = 0; i < sentencesCount; i++) {
    sentences.push(generateSentence());
  }
  return sentences.join(" ");
}

export default function LoremIpsum() {
  const [type, setType] = useState<"paragraphs" | "sentences" | "words" | "list">("paragraphs");
  const [count, setCount] = useState(3);
  const [startWithLorem, setStartWithLorem] = useState(true);
  const [result, setResult] = useState("");

  const generate = () => {
    let output = "";

    if (type === "paragraphs") {
      const paras: string[] = [];
      for (let i = 0; i < count; i++) {
        let p = generateParagraph(5);
        if (i === 0 && startWithLorem) {
          p = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " + p;
        }
        paras.push(p);
      }
      output = paras.join("\n\n");
    } else if (type === "sentences") {
      const sentences: string[] = [];
      for (let i = 0; i < count; i++) {
        sentences.push(generateSentence());
      }
      output = sentences.join(" ");
    } else if (type === "words") {
      const words: string[] = [];
      for (let i = 0; i < count; i++) {
        words.push(LOREM_WORDS[i % LOREM_WORDS.length]);
      }
      output = words.join(" ");
      output = output.charAt(0).toUpperCase() + output.slice(1) + ".";
    } else if (type === "list") {
      const items: string[] = [];
      for (let i = 0; i < count; i++) {
        items.push(`• ${generateSentence()}`);
      }
      output = items.join("\n");
    }

    setResult(output);
  };

  useEffect(() => {
    generate();
  }, [type, count, startWithLorem]);

  const copyToClipboard = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    toast.success("Copied Lorem Ipsum text!");
  };

  return (
    <div className="space-y-8">
      {/* Controls */}
      <div className="p-8 bg-white border-2 border-slate-100 rounded-4xl space-y-6 shadow-xs">
        <div className="flex flex-wrap gap-2 p-1.5 bg-slate-100 rounded-2xl">
          {[
            { id: "paragraphs", label: "Paragraphs" },
            { id: "sentences", label: "Sentences" },
            { id: "words", label: "Words" },
            { id: "list", label: "List Items" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setType(t.id as any)}
              className={`flex-1 min-w-[100px] py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all ${
                type === t.id
                  ? "bg-white text-primary shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-black uppercase tracking-widest text-slate-700">
                Quantity ({type})
              </label>
              <span className="font-black text-primary font-mono text-lg">{count}</span>
            </div>
            <input
              type="range"
              min="1"
              max={type === "words" ? 200 : type === "sentences" ? 20 : 10}
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
              aria-label="Quantity slider"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={startWithLorem}
                onChange={(e) => setStartWithLorem(e.target.checked)}
                className="w-4 h-4 rounded-md text-primary focus:ring-primary border-slate-300"
              />
              Start with &quot;Lorem ipsum...&quot;
            </label>

            <button
              onClick={generate}
              className="btn-primary h-11 px-6 rounded-xl flex items-center gap-2 text-xs"
            >
              <Icons.refresh className="w-3.5 h-3.5" /> Regenerate
            </button>
          </div>
        </div>
      </div>

      {/* Generated Text Area */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-500">
            Generated Dummy Text ({result.split(/\s+/).filter(Boolean).length} words, {result.length} chars)
          </label>
          <button
            onClick={copyToClipboard}
            className="text-xs font-bold text-primary hover:underline flex items-center gap-1.5"
          >
            <Icons.copy className="w-3.5 h-3.5" /> Copy Text
          </button>
        </div>

        <div className="w-full min-h-[16rem] p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 text-slate-700 font-serif text-base leading-relaxed shadow-sm whitespace-pre-wrap">
          {result}
        </div>
      </div>
    </div>
  );
}
