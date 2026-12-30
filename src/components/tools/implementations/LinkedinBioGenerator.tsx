"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function LinkedinBioGenerator() {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    company: "",
    topSkill: "",
    achievement: "",
    tone: "professional",
  });

  const [generated, setGenerated] = useState("");

  const generate = () => {
    const name = formData.name.trim();
    const role = formData.role.trim();
    const company = formData.company.trim();
    const skill = formData.topSkill.trim();
    const achievement = formData.achievement.trim();
    if (!name || !role || !skill) {
      setGenerated(""); toast.error("Name, role and skills are required."); return;
    }
    const companyPhrase = company ? " at " + company : "";
    const highlight = achievement ? "\n\nHighlight: " + achievement : "";
    const templates: Record<string, string> = {
      professional: `Hi, I'm ${name}, ${role}${companyPhrase}.\n\nMy skills include ${skill}.${highlight}\n\nOpen to connecting with others in my field.`,
      executive: `${role}${companyPhrase} | ${skill}${highlight}\n\nInterested in relevant professional opportunities and collaboration.`,
      story: `I'm ${name}. I work as ${role}${companyPhrase}, with an interest in ${skill}.${highlight}\n\nLet's connect.`,
      headline: [role + companyPhrase, skill, achievement].filter(Boolean).join(" | "),
    };

    setGenerated(templates[formData.tone] || templates.professional);
    toast.success("LinkedIn bio generated!");
  };

  const copy = () => {
    if (!generated) return;
    navigator.clipboard.writeText(generated);
    toast.success("Bio copied to clipboard!");
  };

  const handleReset = () => {
    setFormData({
      name: "",
      role: "",
      company: "",
      topSkill: "",
      achievement: "",
      tone: "professional",
    });
    setGenerated("");
    toast.info("Cleared inputs");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Input Form */}
        <div className="space-y-4 bg-white p-6 sm:p-8 rounded-4xl border-2 border-slate-100 shadow-xs">
          <Input
            label="Full Name"
            value={formData.name}
            placeholder="e.g. Alex Chen"
            onChange={(val: string) => setFormData({ ...formData, name: val })}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Current Job Role"
              value={formData.role}
              placeholder="e.g. Lead Architect"
              onChange={(val: string) => setFormData({ ...formData, role: val })}
            />
            <Input
              label="Company / Org (Optional)"
              value={formData.company}
              placeholder="e.g. Acme Tech"
              onChange={(val: string) => setFormData({ ...formData, company: val })}
            />
          </div>

          <Input
            label="Core Skills / Expertise"
            value={formData.topSkill}
            placeholder="e.g. Full-Stack, Next.js, Cloud AI"
            onChange={(val: string) => setFormData({ ...formData, topSkill: val })}
          />

          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
              Key Achievement / Project
            </label>
            <textarea
              value={formData.achievement}
              onChange={(e) => setFormData({ ...formData, achievement: e.target.value })}
              className="w-full h-20 px-4 py-3 rounded-2xl bg-slate-50 border-2 border-slate-100 outline-hidden focus:border-primary transition-all font-medium text-xs text-slate-900 resize-none"
              placeholder="e.g. Scaled platform to 2M users with 99.99% uptime"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
              Tone &amp; Style
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: "professional", label: "Standard Pro" },
                { id: "executive", label: "Executive" },
                { id: "story", label: "Story / Creative" },
                { id: "headline", label: "Short Headline" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setFormData({ ...formData, tone: t.id })}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                    formData.tone === t.id
                      ? "bg-slate-900 border-slate-900 text-white"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={generate} className="btn-primary flex-1 h-12 rounded-xl text-xs">
              Generate LinkedIn Bio
            </button>
            <button
              onClick={handleReset}
              className="px-5 h-12 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-100 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-2">
            <label className="text-xs font-black text-slate-700 uppercase tracking-wider">
              Generated Bio ({generated.length} chars)
            </label>
            {generated && (
              <button
                onClick={copy}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <Icons.copy className="w-3.5 h-3.5" /> Copy
              </button>
            )}
          </div>

          {generated ? (
            <div className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 shadow-xl relative min-h-[320px] flex flex-col justify-between animate-fade-in">
              <p className="text-slate-900 font-medium leading-relaxed whitespace-pre-wrap text-sm">
                {generated}
              </p>
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-bold">
                  Recommended for LinkedIn &quot;About&quot; section
                </span>
                <button
                  onClick={copy}
                  className="px-4 py-2 rounded-xl bg-primary/10 hover:bg-primary hover:text-white text-primary text-xs font-bold transition-all flex items-center gap-1.5"
                >
                  <Icons.copy className="w-3.5 h-3.5" /> Copy Text
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[320px] flex items-center justify-center rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold italic text-center p-8 text-sm">
              Fill in your experience and click generate.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
        {label}
      </label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-11 px-4 rounded-xl bg-slate-50 border-2 border-slate-100 outline-hidden focus:border-primary transition-all font-bold text-xs text-slate-900"
      />
    </div>
  );
}
