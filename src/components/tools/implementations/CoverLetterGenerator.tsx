"use client";

import React, { useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

export default function CoverLetterGenerator() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    role: "",
    hiringManager: "",
    experience: "",
    keySkill: "",
  });

  const [generated, setGenerated] = useState("");

  const generate = () => {
    const { name, email, phone, company, role, hiringManager, experience, keySkill } = Object.fromEntries(Object.entries(formData).map(([k,v]) => [k,v.trim()]));
    if (!name || !company || !role || !keySkill) {
      setGenerated(""); toast.error("Name, company, role and key skills are required."); return;
    }
    if (experience && (!Number.isFinite(Number(experience)) || Number(experience) < 0)) {
      setGenerated(""); toast.error("Please enter valid years of experience."); return;
    }
    const today = new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    const letter = [
      name, [email, phone].filter(Boolean).join(" | "), "",
      "Date: " + today, "", hiringManager || "Hiring Team", company, "",
      "Subject: Application for " + role, "", "Dear " + (hiringManager || "Hiring Team") + ",", "",
      "I am writing to apply for the " + role + " position at " + company + ". My key skills include " + keySkill + "." + (experience ? " I have " + experience + " years of experience." : ""),
      "",
      "I would welcome the opportunity to discuss how my skills could contribute to the role. Thank you for considering my application.",
      "", "Sincerely,", name
    ].join("\n").trim();

    setGenerated(letter);
    toast.success("Cover letter generated!");
  };

  const copy = () => {
    if (!generated) return;
    navigator.clipboard.writeText(generated);
    toast.success("Cover letter copied to clipboard!");
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      role: "",
      hiringManager: "",
      experience: "",
      keySkill: "",
    });
    setGenerated("");
    toast.info("Cleared form fields");
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Inputs */}
        <div className="lg:col-span-6 space-y-4 bg-white p-6 sm:p-8 rounded-4xl border-2 border-slate-100 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Your Full Name"
              value={formData.name}
              placeholder="e.g. Alex Morgan"
              onChange={(v: string) => setFormData({ ...formData, name: v })}
            />
            <Input
              label="Email Address"
              type="email"
              value={formData.email}
              placeholder="e.g. alex@example.com"
              onChange={(v: string) => setFormData({ ...formData, email: v })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Phone Number"
              value={formData.phone}
              placeholder="e.g. +1 555-0199"
              onChange={(v: string) => setFormData({ ...formData, phone: v })}
            />
            <Input
              label="Hiring Manager / Team"
              value={formData.hiringManager}
              placeholder="e.g. Jane Doe or Engineering Team"
              onChange={(v: string) => setFormData({ ...formData, hiringManager: v })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input
              label="Target Company"
              value={formData.company}
              placeholder="e.g. Stripe"
              onChange={(v: string) => setFormData({ ...formData, company: v })}
            />
            <Input
              label="Target Job Role"
              value={formData.role}
              placeholder="e.g. Senior Software Engineer"
              onChange={(v: string) => setFormData({ ...formData, role: v })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-1">
              <Input
                label="Experience (Yrs)"
                value={formData.experience}
                placeholder="e.g. 5"
                onChange={(v: string) => setFormData({ ...formData, experience: v })}
              />
            </div>
            <div className="sm:col-span-2">
              <Input
                label="Key Technical Skills"
                value={formData.keySkill}
                placeholder="e.g. Next.js, Cloud Architecture"
                onChange={(v: string) => setFormData({ ...formData, keySkill: v })}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button onClick={generate} className="btn-primary flex-1 h-12 rounded-xl text-xs">
              Generate Cover Letter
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
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between px-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-700">
              Formatted Cover Letter
            </label>
            {generated && (
              <button
                onClick={copy}
                className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
              >
                <Icons.copy className="w-3.5 h-3.5" /> Copy Letter
              </button>
            )}
          </div>

          <textarea
            readOnly
            value={generated}
            className="w-full h-[460px] p-6 sm:p-8 rounded-[2.5rem] bg-white border-2 border-slate-100 font-medium text-slate-800 resize-none leading-relaxed shadow-xs text-sm outline-hidden"
            placeholder="Fill in the target job details to generate your professional cover letter..."
          />
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  placeholder,
  type = "text",
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  type?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
        {label}
      </label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-11 px-4 rounded-xl bg-slate-50 border-2 border-slate-100 outline-hidden focus:border-primary transition-all font-bold text-xs text-slate-900"
      />
    </div>
  );
}
