"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";

export default function ResumeAnalyzer() {
  const [text, setText] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string[]>([]);

  const analyze = () => {
    if (!text) return;
    let s = 100;
    const f: string[] = [];

    // Length check
    if (text.length < 500) { f.push("Resume is too short. Add more details about your roles."); s -= 20; }
    if (text.length > 5000) { f.push("Resume might be too long. Aim for conciseness."); s -= 10; }

    // Keyword check
    const keywords = ["achieved", "developed", "led", "managed", "increased", "solved", "designed"];
    const foundKeywords = keywords.filter(k => text.toLowerCase().includes(k));
    if (foundKeywords.length < 3) { f.push("Use more action verbs like 'Achieved', 'Led', 'Developed'."); s -= 15; }

    // Contact info check
    if (!text.includes("@")) { f.push("Missing email address."); s -= 15; }
    if (!/\d{10}/.test(text)) { f.push("Missing or invalid phone number."); s -= 10; }

    // Structure check
    if (!text.toLowerCase().includes("education")) { f.push("Missing Education section."); s -= 10; }
    if (!text.toLowerCase().includes("skills")) { f.push("Missing Skills section."); s -= 10; }

    setScore(Math.max(0, s));
    setFeedback(f);
  };

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Paste Resume Text</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-80 p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-medium text-lg resize-none"
          placeholder="Paste your resume content here for analysis..."
        />
        <button onClick={analyze} className="btn-primary w-full py-5 text-lg">Analyze Resume</button>
      </div>

      {score !== null && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="md:col-span-1 p-10 skeuomorphism rounded-[3rem] text-center flex flex-col justify-center">
            <div className="text-[10px] font-black uppercase tracking-widest text-primary mb-4">ATS Score</div>
            <div className={`text-7xl font-black tracking-tighter ${score > 80 ? "text-emerald-500" : score > 50 ? "text-amber-500" : "text-red-500"}`}>
              {score}%
            </div>
          </div>
          <div className="md:col-span-2 p-10 bg-slate-50 rounded-[3rem] space-y-6">
            <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Key Feedback</h4>
            {feedback.length > 0 ? (
              <ul className="space-y-4">
                {feedback.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm font-bold text-text-secondary">
                    <Icons.zap className="w-5 h-5 text-amber-500 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-emerald-600 font-bold">Your resume looks great! No major issues found.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
