"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

const SAMPLE_RESUME = `ALEX MORGAN
alex.morgan@email.com | +1 (555) 234-5678 | San Francisco, CA | linkedin.com/in/alexmorgan

SUMMARY
Lead Software Engineer with 6+ years of experience architecting distributed cloud applications and high-throughput web APIs.

EXPERIENCE
Staff Engineer — CloudScale Technologies (2022 - Present)
• Architected real-time event streaming pipeline processing 15M+ daily messages with 99.99% availability.
• Spearheaded migration from legacy monolith to Next.js and Go microservices, reducing p99 latency by 45%.
• Managed a team of 8 engineers, facilitating sprint planning, architectural reviews, and code quality audits.

Software Engineer — Apex Innovations (2019 - 2022)
• Developed responsive web applications using React, TypeScript, and Tailwind CSS, increasing user engagement by 32%.
• Implemented automated CI/CD testing pipelines, cutting deployment failure rate by 60%.

EDUCATION
B.S. in Computer Science — University of California, Berkeley (2015 - 2019)

SKILLS
TypeScript, React, Next.js, Node.js, Go, AWS, Docker, Kubernetes, PostgreSQL, Redis, System Architecture`;

export default function ResumeAnalyzer() {
  const [text, setText] = useState(SAMPLE_RESUME);
  const [score, setScore] = useState<number | null>(null);
  const [breakdown, setBreakdown] = useState<{
    contact: boolean;
    sections: string[];
    actionVerbs: number;
    metrics: number;
  } | null>(null);
  const [feedback, setFeedback] = useState<{ type: "good" | "warn"; text: string }[]>([]);

  const analyze = () => {
    if (!text.trim()) {
      toast.error("Please paste your resume text to analyze.");
      return;
    }

    let s = 100;
    const f: { type: "good" | "warn"; text: string }[] = [];
    const lower = text.toLowerCase();

    // 1. Length check
    const wordCount = text.trim().split(/\s+/).length;
    if (wordCount < 150) {
      f.push({ type: "warn", text: "Resume is too brief (<150 words). Add detail to your role descriptions and impact." });
      s -= 15;
    } else if (wordCount > 1000) {
      f.push({ type: "warn", text: "Resume exceeds 1,000 words. Consider condensing into a crisp 1-2 page layout." });
      s -= 10;
    } else {
      f.push({ type: "good", text: `Optimal length (${wordCount} words).` });
    }

    // 2. Action verbs check
    const actionVerbs = [
      "achieved", "developed", "led", "managed", "increased", "solved", "designed",
      "architected", "spearheaded", "implemented", "delivered", "built", "optimized",
      "engineered", "created", "reduced", "scaled"
    ];
    const foundVerbs = actionVerbs.filter((v) => lower.includes(v));
    if (foundVerbs.length < 4) {
      f.push({ type: "warn", text: `Found only ${foundVerbs.length} strong action verbs. Use verbs like 'Architected', 'Spearheaded', 'Optimized'.` });
      s -= 15;
    } else {
      f.push({ type: "good", text: `Strong leadership verbs used (${foundVerbs.length} action verbs detected).` });
    }

    // 3. Quantifiable impact / Metrics check
    const hasNumbersOrMetrics = /(?:\d+[%kM$+]|\b\d{2,}\b)/.test(text);
    if (!hasNumbersOrMetrics) {
      f.push({ type: "warn", text: "Missing quantifiable metrics (e.g. 'reduced latency by 45%', 'scaled to 2M users'). Numbers validate your impact." });
      s -= 15;
    } else {
      f.push({ type: "good", text: "Quantifiable numbers, percentages, and metrics detected." });
    }

    // 4. Contact info check (Email & International Phone)
    const hasEmail = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text);
    const hasPhone = /(?:\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{3,4}/.test(text);

    if (!hasEmail) {
      f.push({ type: "warn", text: "Missing valid email address in header." });
      s -= 15;
    }
    if (!hasPhone) {
      f.push({ type: "warn", text: "Missing or unformatted telephone number." });
      s -= 10;
    }
    if (hasEmail && hasPhone) {
      f.push({ type: "good", text: "Complete contact information (Email & Phone detected)." });
    }

    // 5. Standard sections check
    const requiredSections = ["experience", "education", "skills"];
    const missingSections = requiredSections.filter((sec) => !lower.includes(sec));
    if (missingSections.length > 0) {
      f.push({ type: "warn", text: `Missing standard resume sections: ${missingSections.map((m) => m.toUpperCase()).join(", ")}.` });
      s -= missingSections.length * 10;
    } else {
      f.push({ type: "good", text: "All key ATS resume sections present (Experience, Education, Skills)." });
    }

    const finalScore = Math.max(10, Math.min(100, s));
    setScore(finalScore);
    setFeedback(f);
    setBreakdown({
      contact: hasEmail && hasPhone,
      sections: requiredSections.filter((sec) => lower.includes(sec)),
      actionVerbs: foundVerbs.length,
      metrics: hasNumbersOrMetrics ? 1 : 0,
    });
    toast.success("Resume analyzed against ATS criteria!");
  };

  const handleClear = () => {
    setText("");
    setScore(null);
    setFeedback([]);
    toast.info("Cleared resume");
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black uppercase tracking-widest text-slate-700 ml-1">
            Resume Content
          </label>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setText(SAMPLE_RESUME);
                setScore(null);
              }}
              className="text-xs font-bold text-primary hover:underline"
            >
              Load Sample Resume
            </button>
            {text && (
              <button
                onClick={handleClear}
                className="text-xs font-bold text-slate-400 hover:text-slate-700"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full h-72 p-6 rounded-3xl bg-white border-2 border-slate-100 focus:border-primary outline-hidden transition-all font-medium text-xs leading-relaxed resize-none shadow-sm text-slate-900"
          placeholder="Paste your plain resume text here for automated ATS keyword and section scoring..."
        />

        <div className="flex justify-center pt-2">
          <button
            onClick={analyze}
            className="btn-primary w-full md:w-auto min-w-[240px] h-14 rounded-2xl"
          >
            <Icons.sparkles className="w-5 h-5 mr-2" />
            Analyze Resume Score
          </button>
        </div>
      </div>

      {score !== null && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in items-start">
          {/* Score Card */}
          <div className="md:col-span-1 p-8 bg-white border-2 border-slate-100 rounded-4xl shadow-xl text-center flex flex-col justify-center space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              ATS Compatibility Score
            </span>
            <div
              className={`text-7xl font-black tracking-tighter ${
                score >= 80
                  ? "text-emerald-600"
                  : score >= 60
                  ? "text-amber-500"
                  : "text-rose-500"
              }`}
            >
              {score}%
            </div>
            <span
              className={`inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider mx-auto ${
                score >= 80
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : score >= 60
                  ? "bg-amber-50 text-amber-700 border border-amber-200"
                  : "bg-rose-50 text-rose-700 border border-rose-200"
              }`}
            >
              {score >= 80 ? "ATS Ready" : score >= 60 ? "Needs Improvement" : "Action Required"}
            </span>
          </div>

          {/* Feedback list */}
          <div className="md:col-span-2 p-8 bg-white border-2 border-slate-100 rounded-4xl space-y-4 shadow-sm">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-900">
              Audit Breakdown &amp; Action Items
            </h4>
            <ul className="space-y-3">
              {feedback.map((f, i) => (
                <li
                  key={i}
                  className={`p-3.5 rounded-2xl flex items-start gap-3 text-xs font-medium ${
                    f.type === "good"
                      ? "bg-emerald-50/70 text-emerald-900 border border-emerald-100"
                      : "bg-amber-50/70 text-amber-900 border border-amber-100"
                  }`}
                >
                  {f.type === "good" ? (
                    <Icons.checkCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Icons.alertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
