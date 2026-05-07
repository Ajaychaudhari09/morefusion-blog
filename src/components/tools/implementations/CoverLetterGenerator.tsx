"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";

export default function CoverLetterGenerator() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    role: "",
    hiringManager: "Hiring Manager",
    experience: "",
    keySkill: "",
  });

  const [generated, setGenerated] = useState("");

  const generate = () => {
    const letter = `
${formData.name}
${formData.email} | ${formData.phone}

Date: ${new Date().toLocaleDateString()}

To,
${formData.hiringManager}
${formData.company}

Subject: Application for ${formData.role} position

Dear ${formData.hiringManager},

I am writing to express my enthusiastic interest in the ${formData.role} position at ${formData.company}. With over ${formData.experience} years of experience in the industry and a strong background in ${formData.keySkill}, I am confident that I am the ideal candidate for this role.

During my career, I have consistently demonstrated a commitment to excellence and a passion for driving results. At my previous roles, I successfully implemented strategies that led to significant improvements in workflow efficiency and project outcomes. My expertise in ${formData.keySkill} has allowed me to solve complex problems and deliver high-quality solutions.

I am particularly drawn to ${formData.company} because of your reputation for innovation and your commitment to quality. I am eager to bring my skills and experience to your team and contribute to your continued success.

Thank you for considering my application. I look forward to the possibility of discussing my qualifications with you in more detail.

Sincerely,

${formData.name}
    `.trim();
    setGenerated(letter);
  };

  const copy = () => navigator.clipboard.writeText(generated);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Your Name" value={formData.name} onChange={(e: any) => setFormData({...formData, name: e.target.value})} />
          <Input label="Your Email" value={formData.email} onChange={(e: any) => setFormData({...formData, email: e.target.value})} />
          <Input label="Company Name" value={formData.company} onChange={(e: any) => setFormData({...formData, company: e.target.value})} />
          <Input label="Job Role" value={formData.role} onChange={(e: any) => setFormData({...formData, role: e.target.value})} />
          <Input label="Experience (Years)" value={formData.experience} onChange={(e: any) => setFormData({...formData, experience: e.target.value})} />
          <Input label="Key Skill" value={formData.keySkill} onChange={(e: any) => setFormData({...formData, keySkill: e.target.value})} />
        </div>
        <button onClick={generate} className="btn-primary w-full py-5 text-lg">Generate Cover Letter</button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">Generated Letter</label>
          {generated && (
            <button onClick={copy} className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-primary">
              <Icons.share className="w-3 h-3" /> Copy Text
            </button>
          )}
        </div>
        <textarea
          readOnly
          value={generated}
          className="w-full h-[500px] p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 font-medium text-slate-800 resize-none leading-relaxed"
          placeholder="Your letter will appear here..."
        />
      </div>
    </div>
  );
}

function Input({ label, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">{label}</label>
      <input
        {...props}
        className="w-full px-5 py-3 rounded-xl bg-slate-50 border border-slate-100 outline-none focus:border-primary transition-all font-medium text-sm"
      />
    </div>
  );
}
