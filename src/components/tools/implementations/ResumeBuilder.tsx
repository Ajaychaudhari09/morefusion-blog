"use client";

import React, { useId, useState, useRef } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import ResumePreview, { type ResumeData } from "./resume/ResumePreview";
import { toast } from "sonner";

const initialData: ResumeData = {
  personal: { fullName: "", email: "", phone: "", location: "", website: "", jobTitle: "", summary: "" },
  experience: [],
  education: [],
  skills: [],
  projects: [],
};

const draftKey = "mf_resume_data";

function hasTextFields(value: unknown, fields: string[]) {
  return !!value && typeof value === "object" && fields.every((key) => {
    const field = (value as Record<string, unknown>)[key];
    return typeof field === "string" && field.length <= 4000;
  });
}

function readDraft(raw: string): ResumeData {
  if (raw.length > 500_000) throw new Error("Saved draft is too large.");
  const draft = JSON.parse(raw);
  const rows = (value: unknown, fields: string[]) =>
    Array.isArray(value) && value.length <= 100 && value.every((row) => hasTextFields(row, fields));
  if (!draft || !hasTextFields(draft.personal, Object.keys(initialData.personal)) ||
    !rows(draft.experience, ["id", "company", "position", "startDate", "endDate", "description"]) ||
    !rows(draft.education, ["id", "school", "degree", "year", "description"]) ||
    !rows(draft.projects, ["id", "name", "link", "description"]) ||
    !Array.isArray(draft.skills) || draft.skills.length > 100 ||
    !draft.skills.every((skill: unknown) => typeof skill === "string" && skill.length <= 200)) {
    throw new Error("Saved draft has an invalid format.");
  }
  return draft;
}

function printResume(preview: HTMLElement, title: string, template: "modern" | "classic") {
  const frame = document.createElement("iframe");
  frame.title = "Printable resume";
  Object.assign(frame.style, { position: "fixed", width: "1px", height: "1px", border: "0", opacity: "0", pointerEvents: "none" });
  frame.setAttribute("aria-hidden", "true");
  document.body.append(frame);
  try {
    const doc = frame.contentDocument;
    const target = frame.contentWindow;
    if (!doc || !target) throw new Error("Print preview unavailable.");
    doc.title = title;
    doc.documentElement.lang = "en";
    const style = doc.createElement("style");
    style.textContent = `
      @page { size: A4; margin: 16mm; }
      body { color: #172033; margin: 0; font: 10.5pt/1.45 ${template === "classic" ? "Georgia, serif" : "Arial, sans-serif"}; overflow-wrap: anywhere; }
      header { padding-bottom: 10px; border-bottom: 2px solid #0d5665; }
      h1 { margin: 0 0 4px; font-size: 23pt; line-height: 1.15; }
      h2 { margin: 14px 0 5px; font-size: 12pt; color: #0d5665; break-after: avoid; }
      h3 { margin: 6px 0 2px; font-size: 11pt; break-after: avoid; }
      p { margin: 4px 0; white-space: pre-wrap; orphans: 2; widows: 2; }
      span + span { margin-inline-start: 8px; }
    `;
    doc.head.append(style);
    doc.body.append(doc.importNode(preview, true));
    target.addEventListener("afterprint", () => frame.remove(), { once: true });
    target.focus();
    target.print();
    window.setTimeout(() => frame.remove(), 600_000);
  } catch (error) {
    frame.remove();
    throw error;
  }
}

const STEPS = [
  { id: 1, title: "Personal", icon: <Icons.user className="w-4 h-4" /> },
  { id: 2, title: "Work", icon: <Icons.briefcase className="w-4 h-4" /> },
  { id: 3, title: "Education", icon: <Icons.graduationCap className="w-4 h-4" /> },
  { id: 4, title: "Skills", icon: <Icons.zap className="w-4 h-4" /> },
  { id: 5, title: "Projects", icon: <Icons.code className="w-4 h-4" /> },
];

export default function ResumeBuilder() {
  const [data, setData] = useState<ResumeData>(initialData);
  const [step, setStep] = useState(1);
  const [template, setTemplate] = useState<"modern" | "classic">("modern");
  const previewRef = useRef<HTMLDivElement>(null);

  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  function handleDraft(action: "save" | "load" | "clear") {
    try {
      setError("");
      if (action === "save") {
        const draft = JSON.stringify(data);
        readDraft(draft);
        localStorage.setItem(draftKey, draft);
        setNotice("Draft saved on this browser. Use Clear saved draft when working on a shared device.");
      } else if (action === "clear") {
        localStorage.removeItem(draftKey);
        setNotice("Saved draft cleared. Your current edits are still in this tab.");
      } else {
        const raw = localStorage.getItem(draftKey);
        if (!raw) { setNotice("No saved draft found on this browser."); return; }
        setData(readDraft(raw));
        setNotice("Saved draft loaded.");
      }
    } catch {
      setNotice("");
      setError("Could not use the saved draft. Your current edits were not changed.");
    }
  }

  const handleExport = () => {
    setNotice("");
    if (!data.personal.fullName.trim()) {
      setStep(1);
      setError("Enter your full name before exporting.");
      return;
    }
    if (data.personal.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.personal.email.trim())) {
      setStep(1);
      setError("Enter a valid email address or leave it blank.");
      return;
    }
    if (!previewRef.current) return;
    try {
      setError("");
      printResume(previewRef.current, data.personal.fullName.trim() + " — Resume", template);
      setNotice("Choose Save as PDF in your browser’s print dialog.");
    } catch {
      setError("The print dialog could not be opened in this browser.");
    }
  };

  return (
    <div className="grid min-w-0 grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      {/* Editor Side */}
      <div className="space-y-10">
        <div className="space-y-3">
          <p className="text-sm">Your edits are not saved unless you choose Save draft. Saved drafts stay in this browser.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="text-primary underline" onClick={() => handleDraft("save")}>Save draft</button>
            <button type="button" className="text-primary underline" onClick={() => handleDraft("load")}>Replace edits with saved draft</button>
            <button type="button" className="text-primary underline" onClick={() => handleDraft("clear")}>Clear saved draft</button>
          </div>
          {notice && <p role="status" className="text-sm">{notice}</p>}
          {error && <p role="alert" className="tool-error p-3">{error}</p>}
        </div>
        {/* Progress Bar */}
        <div className="flex justify-between items-center bg-slate-100 p-2 rounded-2xl">
          {STEPS.map((s) => (
            <button
              key={s.id}
              aria-label={s.title}
              aria-pressed={step === s.id}
              onClick={() => setStep(s.id)}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                step === s.id ? "bg-white shadow-md text-primary" : "text-text-tertiary hover:text-text-secondary"
              )}
            >
              <span className={cn("hidden md:inline", step === s.id ? "text-primary" : "text-text-tertiary")}>{s.title}</span>
              {s.icon}
            </button>
          ))}
        </div>

        {/* Form Sections */}
        <div className="min-w-0">
          {step === 1 && <PersonalInfo data={data} setData={setData} />}
          {step === 2 && <ExperienceInfo data={data} setData={setData} />}
          {step === 3 && <EducationInfo data={data} setData={setData} />}
          {step === 4 && <SkillsInfo data={data} setData={setData} />}
          {step === 5 && <ProjectsInfo data={data} setData={setData} />}
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-8 border-t border-slate-100">
          <button
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-2 font-black text-xs uppercase tracking-widest text-text-tertiary disabled:opacity-30 hover:text-primary transition-colors"
          >
            <Icons.arrowLeft className="w-4 h-4" /> Previous
          </button>
          <div className="flex gap-4">
            {step < 5 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="btn-primary h-12 px-8"
              >
                Next Step <Icons.arrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={handleExport} className="btn-premium neumorphism h-12 px-8 text-sm">
                Print / Save PDF <Icons.download className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Preview Side */}
      <div className="min-w-0 lg:sticky lg:top-24 space-y-6">
        <div className="flex items-center justify-between p-4 skeuomorphism rounded-2xl">
          <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
            <button
              onClick={() => setTemplate("modern")}
              className={cn("px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all", template === "modern" ? "bg-white shadow-sm text-primary" : "text-text-tertiary")}
            >
              Modern
            </button>
            <button
              onClick={() => setTemplate("classic")}
              className={cn("px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all", template === "classic" ? "bg-white shadow-sm text-primary" : "text-text-tertiary")}
            >
              Classic
            </button>
          </div>
          <button onClick={handleExport} aria-label="Print or save resume PDF" className="w-10 h-10 neumorphism flex items-center justify-center text-primary hover:scale-110 transition-all">
            <Icons.download className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-slate-200 p-2 sm:p-4 rounded-3xl shadow-inner">
          <div ref={previewRef} className="resume-paper bg-white overflow-hidden break-words">
            <ResumePreview data={data} template={template} />
          </div>
        </div>
        <p className="text-center text-xs">Live preview. Print uses a readable, paginated A4 layout.</p>
      </div>
    </div>
  );
}

// --- Internal Sub-Components ---

function Input({ label, ...props }: any) {
  const id = useId();
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">{label}</label>
      <input
        id={id}
        maxLength={300}
        {...props}
        className="w-full h-12 px-5 rounded-xl bg-slate-50 border border-slate-100 outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-900"
      />
    </div>
  );
}

function PersonalInfo({ data, setData }: any) {
  const handleChange = (e: any) => {
    setData({ ...data, personal: { ...data.personal, [e.target.name]: e.target.value } });
  };
  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="space-y-2">
        <h3 className="text-2xl font-black text-slate-950">Personal Details</h3>
        <p className="text-sm text-text-tertiary font-medium">This is the first thing recruiters see.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Input label="Full Name" name="fullName" value={data.personal.fullName} onChange={handleChange} placeholder="John Doe" />
        <Input label="Job Title" name="jobTitle" value={data.personal.jobTitle} onChange={handleChange} placeholder="Software Engineer" />
        <Input label="Email" type="email" name="email" value={data.personal.email} onChange={handleChange} placeholder="john@example.com" />
        <Input label="Phone" type="tel" name="phone" value={data.personal.phone} onChange={handleChange} placeholder="+1 234 567 890" />
        <Input label="Location" name="location" value={data.personal.location} onChange={handleChange} placeholder="New York, NY" />
        <Input label="Portfolio/Website" name="website" value={data.personal.website} onChange={handleChange} placeholder="https://johndoe.me" />
      </div>
      <div className="space-y-3">
        <label htmlFor="resume-summary" className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Professional Summary</label>
        <textarea
          id="resume-summary"
          maxLength={4000}
          name="summary"
          value={data.personal.summary}
          onChange={handleChange}
          rows={5}
          placeholder="Briefly describe your career goals and key achievements..."
          className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-sm text-slate-900 resize-none"
        />
      </div>
    </div>
  );
}

function ExperienceInfo({ data, setData }: any) {
  const add = () => {
    if (data.experience.length >= 100) { toast.error("A draft can contain up to 100 jobs."); return; }
    setData({ ...data, experience: [...data.experience, { id: Math.random().toString(), company: "", position: "", startDate: "", endDate: "", description: "" }] });
  };
  const update = (id: string, updates: any) => setData({ ...data, experience: data.experience.map((ex: any) => ex.id === id ? { ...ex, ...updates } : ex) });
  const remove = (id: string) => setData({ ...data, experience: data.experience.filter((ex: any) => ex.id !== id) });

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-slate-950">Work Experience</h3>
          <p className="text-sm text-text-tertiary font-medium">List your most recent roles first.</p>
        </div>
        <button onClick={add} className="btn-primary py-2 px-6 text-sm">Add Job</button>
      </div>
      {data.experience.length === 0 && (
        <div className="py-20 text-center bg-slate-50 rounded-4xl border-2 border-dashed border-slate-200">
          <Icons.briefcase className="w-12 h-12 text-slate-200 mx-auto mb-4" />
          <p className="text-text-tertiary font-bold">No experience added yet.</p>
        </div>
      )}
      {data.experience.map((ex: any) => (
        <div key={ex.id} className="p-8 bg-white border border-slate-100 rounded-4xl space-y-6 relative group shadow-sm hover:shadow-md transition-all">
          <button onClick={() => remove(ex.id)} className="absolute top-6 right-6 text-red-400 hover:text-red-600 transition-colors"><Icons.trash className="w-5 h-5" /></button>
          <div className="grid grid-cols-2 gap-6">
            <Input label="Company" value={ex.company} onChange={(e: any) => update(ex.id, { company: e.target.value })} />
            <Input label="Position" value={ex.position} onChange={(e: any) => update(ex.id, { position: e.target.value })} />
            <Input label="Start Date" value={ex.startDate} onChange={(e: any) => update(ex.id, { startDate: e.target.value })} placeholder="MM/YYYY" />
            <Input label="End Date" value={ex.endDate} onChange={(e: any) => update(ex.id, { endDate: e.target.value })} placeholder="Present" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Description</label>
            <textarea
              aria-label="Work description"
              maxLength={4000}
              value={ex.description}
              onChange={(e: any) => update(ex.id, { description: e.target.value })}
              placeholder="Highlight your impact and achievements..."
              className="w-full bg-slate-50 px-5 py-3 rounded-xl border border-slate-100 outline-none text-sm font-medium h-32 resize-none"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function EducationInfo({ data, setData }: any) {
  const add = () => {
    if (data.education.length >= 100) { toast.error("A draft can contain up to 100 education entries."); return; }
    setData({ ...data, education: [...data.education, { id: Math.random().toString(), school: "", degree: "", year: "", description: "" }] });
  };
  const update = (id: string, updates: any) => setData({ ...data, education: data.education.map((ed: any) => ed.id === id ? { ...ed, ...updates } : ed) });
  const remove = (id: string) => setData({ ...data, education: data.education.filter((ed: any) => ed.id !== id) });

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-black text-slate-950">Education</h3>
        <button onClick={add} className="btn-primary py-2 px-6 text-sm">Add New</button>
      </div>
      {data.education.map((ed: any) => (
        <div key={ed.id} className="p-8 bg-white border border-slate-100 rounded-4xl space-y-6 relative group shadow-sm">
          <button onClick={() => remove(ed.id)} className="absolute top-6 right-6 text-red-400 hover:text-red-600 transition-colors"><Icons.trash className="w-5 h-5" /></button>
          <div className="grid grid-cols-2 gap-6">
            <Input label="School/University" value={ed.school} onChange={(e: any) => update(ed.id, { school: e.target.value })} />
            <Input label="Degree" value={ed.degree} onChange={(e: any) => update(ed.id, { degree: e.target.value })} />
          </div>
          <Input label="Graduation Year" value={ed.year} onChange={(e: any) => update(ed.id, { year: e.target.value })} />
        </div>
      ))}
    </div>
  );
}

function SkillsInfo({ data, setData }: any) {
  const [skill, setSkill] = useState("");
  const add = () => {
    const trimmed = skill.trim();
    if (!trimmed || data.skills.includes(trimmed)) return;
    if (data.skills.length >= 100) { toast.error("A draft can contain up to 100 skills."); return; }
    setData({ ...data, skills: [...data.skills, trimmed] });
    setSkill("");
  };
  const remove = (index: number) => setData({ ...data, skills: data.skills.filter((_: any, i: number) => i !== index) });

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="space-y-2">
        <h3 className="text-2xl font-black text-slate-950">Key Skills</h3>
        <p className="text-sm text-text-tertiary font-medium">Add skills that match the job description.</p>
      </div>
      <div className="flex gap-4">
        <input
          aria-label="New skill"
          maxLength={200}
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          className="flex-1 h-14 px-8 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:ring-4 focus:ring-primary/10 transition-all font-bold text-slate-900"
          placeholder="e.g. Next.js, Product Design, Marketing Strategy"
        />
        <button onClick={add} className="btn-primary px-8 h-14">Add</button>
      </div>
      <div className="flex flex-wrap gap-3">
        {data.skills.map((s: string, i: number) => (
          <span key={i} className="px-5 py-3 bg-white border border-slate-100 shadow-sm rounded-xl font-black text-xs text-slate-900 flex items-center gap-3 group animate-in zoom-in duration-300">
            {s}
            <button onClick={() => remove(i)} className="text-slate-300 hover:text-red-500 transition-colors"><Icons.close className="w-3 h-3" /></button>
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectsInfo({ data, setData }: any) {
  const add = () => {
    if (data.projects.length >= 100) { toast.error("A draft can contain up to 100 projects."); return; }
    setData({ ...data, projects: [...data.projects, { id: Math.random().toString(), name: "", link: "", description: "" }] });
  };
  const update = (id: string, updates: any) => setData({ ...data, projects: data.projects.map((p: any) => p.id === id ? { ...p, ...updates } : p) });
  const remove = (id: string) => setData({ ...data, projects: data.projects.filter((p: any) => p.id !== id) });

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-black text-slate-950">Projects</h3>
        <button onClick={add} className="btn-primary py-2 px-6 text-sm">Add Project</button>
      </div>
      {data.projects.map((p: any) => (
        <div key={p.id} className="p-8 bg-white border border-slate-100 rounded-4xl space-y-6 relative group shadow-sm">
          <button onClick={() => remove(p.id)} className="absolute top-6 right-6 text-red-400 hover:text-red-600 transition-colors"><Icons.trash className="w-5 h-5" /></button>
          <div className="grid grid-cols-2 gap-6">
            <Input label="Project Name" value={p.name} onChange={(e: any) => update(p.id, { name: e.target.value })} />
            <Input label="Live Link / GitHub" value={p.link} onChange={(e: any) => update(p.id, { link: e.target.value })} placeholder="https://..." />
          </div>
          <textarea
            aria-label="Project description"
            maxLength={4000}
            value={p.description}
            onChange={(e: any) => update(p.id, { description: e.target.value })}
            placeholder="What was your role and what did the project achieve?"
            className="w-full bg-slate-50 px-5 py-3 rounded-xl border border-slate-100 outline-none text-sm font-medium h-32 resize-none"
          />
        </div>
      ))}
    </div>
  );
}
