"use client";

import React, { useState, useEffect, useRef } from "react";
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

  useEffect(() => {
    const saved = localStorage.getItem("mf_resume_data");
    if (saved) setData(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("mf_resume_data", JSON.stringify(data));
  }, [data]);

  const handleExport = async () => {
    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      if (previewRef.current) {
        toast.info("Preparing your PDF...");
        const canvas = await html2canvas(previewRef.current, { 
          scale: 3,
          useCORS: true,
          logging: false 
        });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${data.personal.fullName || "Resume"}.pdf`);
        toast.success("Download started!");
      }
    } catch (e) {
      toast.error("Failed to export PDF. Check console for details.");
      console.error(e);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      {/* Editor Side */}
      <div className="space-y-10">
        {/* Progress Bar */}
        <div className="flex justify-between items-center bg-slate-100 p-2 rounded-2xl">
          {STEPS.map((s) => (
            <button
              key={s.id}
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
        <div className="min-h-[500px]">
          {step === 1 && <PersonalInfo data={data} setData={setData} />}
          {step === 2 && <ExperienceInfo data={data} setData={setData} />}
          {step === 3 && <EducationInfo data={data} setData={setData} />}
          {step === 4 && <SkillsInfo data={data} setData={setData} />}
          {step === 5 && <ProjectsInfo data={data} setData={setData} />}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between pt-8 border-t border-slate-100">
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
                Finish & Export <Icons.download className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Preview Side */}
      <div className="sticky top-32 space-y-6">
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
          <button onClick={handleExport} className="w-10 h-10 neumorphism flex items-center justify-center text-primary hover:scale-110 transition-all">
            <Icons.download className="w-5 h-5" />
          </button>
        </div>

        {/* A4 Preview Container */}
        <div className="bg-slate-200 p-8 rounded-4xl overflow-hidden shadow-inner flex justify-center">
          <div 
            className="bg-white shadow-2xl origin-top transition-transform duration-500 w-[210mm] min-h-[297mm]"
            style={{ transform: "scale(0.4)", marginBottom: "-140%" }}
          >
            <div ref={previewRef}>
              <ResumePreview data={data} template={template} />
            </div>
          </div>
        </div>

        <p className="text-center text-[10px] font-bold text-text-tertiary uppercase tracking-widest">
          Live A4 Preview (Export to see full quality)
        </p>
      </div>
    </div>
  );
}

// --- Internal Sub-Components ---

function Input({ label, ...props }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">{label}</label>
      <input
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
        <Input label="Email" name="email" value={data.personal.email} onChange={handleChange} placeholder="john@example.com" />
        <Input label="Phone" name="phone" value={data.personal.phone} onChange={handleChange} placeholder="+1 234 567 890" />
        <Input label="Location" name="location" value={data.personal.location} onChange={handleChange} placeholder="New York, NY" />
        <Input label="Portfolio/Website" name="website" value={data.personal.website} onChange={handleChange} placeholder="https://johndoe.me" />
      </div>
      <div className="space-y-3">
        <label className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Professional Summary</label>
        <textarea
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
  const add = () => setData({ ...data, experience: [...data.experience, { id: Math.random().toString(), company: "", position: "", startDate: "", endDate: "", description: "" }] });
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
  const add = () => setData({ ...data, education: [...data.education, { id: Math.random().toString(), school: "", degree: "", year: "", description: "" }] });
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
  const add = () => { if (skill) setData({ ...data, skills: [...data.skills, skill] }); setSkill(""); };
  const remove = (index: number) => setData({ ...data, skills: data.skills.filter((_: any, i: number) => i !== index) });

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="space-y-2">
        <h3 className="text-2xl font-black text-slate-950">Key Skills</h3>
        <p className="text-sm text-text-tertiary font-medium">Add skills that match the job description.</p>
      </div>
      <div className="flex gap-4">
        <input
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && add()}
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
  const add = () => setData({ ...data, projects: [...data.projects, { id: Math.random().toString(), name: "", link: "", description: "" }] });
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
