"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function LinkedinBioGenerator() {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    topSkill: "",
    achievement: "",
    tone: "professional",
  });

  const [generated, setGenerated] = useState("");

  const generate = () => {
    const templates: Record<string, string> = {
      professional: `🚀 ${formData.role} | Specialized in ${formData.topSkill}\n\nPassionate about driving results and innovation in the industry. Highlights include ${formData.achievement}.\n\nAlways open to networking and discussing new opportunities!`,
      creative: `✨ Turning ideas into reality as a ${formData.role}\n\nExpertise in ${formData.topSkill} 🎨. Most proud of ${formData.achievement}. Let's create something amazing together.`,
      minimalist: `${formData.role} @ ${formData.achievement.split(' ')[0]} | ${formData.topSkill} expert.`,
    };

    setGenerated(templates[formData.tone] || templates.professional);
    toast.success("Bio Generated!");
  };

  const copy = () => {
    navigator.clipboard.writeText(generated);
    toast.success("Copied to clipboard!");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <Input label="Your Name" value={formData.name} onChange={(val: string) => setFormData({...formData, name: val})} />
          <Input label="Current Role" value={formData.role} onChange={(val: string) => setFormData({...formData, role: val})} />
          <Input label="Top Skill" value={formData.topSkill} onChange={(val: string) => setFormData({...formData, topSkill: val})} />
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Biggest Achievement</label>
            <textarea 
              value={formData.achievement}
              onChange={(e) => setFormData({...formData, achievement: e.target.value})}
              className="w-full h-24 px-5 py-4 rounded-2xl bg-slate-50 border-2 border-slate-100 outline-none focus:border-primary transition-all font-medium text-sm"
              placeholder="e.g., Increased sales by 40% in Q3"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tone</label>
            <div className="flex gap-2">
              {["professional", "creative", "minimalist"].map((t) => (
                <button
                  key={t}
                  onClick={() => setFormData({...formData, tone: t})}
                  className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all border-2 ${formData.tone === t ? "bg-primary border-primary text-white" : "bg-white border-slate-100 text-slate-400"}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button onClick={generate} className="btn-primary w-full h-14 rounded-2xl">Generate Bio</button>
        </div>

        <div className="space-y-4">
          <label className="text-sm font-bold text-slate-700 uppercase tracking-wider ml-1">Generated Bio</label>
          {generated ? (
            <div className="p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 shadow-xl relative min-h-[300px] flex flex-col justify-between">
              <p className="text-slate-800 font-medium leading-relaxed whitespace-pre-wrap">{generated}</p>
              <button 
                onClick={copy}
                className="mt-6 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary hover:bg-primary/5 py-3 rounded-xl transition-all"
              >
                <Icons.share className="w-3 h-3" /> Copy Bio
              </button>
            </div>
          ) : (
            <div className="h-full min-h-[300px] flex items-center justify-center rounded-[2.5rem] bg-slate-50 border-2 border-dashed border-slate-200 text-slate-400 font-bold italic text-center p-8">
              Fill in the details and click generate to create your LinkedIn summary.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-12 px-6 rounded-2xl bg-slate-50 border-2 border-slate-100 outline-none focus:border-primary transition-all font-bold text-sm"
      />
    </div>
  );
}
