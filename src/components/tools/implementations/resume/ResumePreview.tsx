import React from "react";

export interface ResumeData {
  personal: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    jobTitle: string;
    summary: string;
  };
  experience: {
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];
  education: {
    id: string;
    school: string;
    degree: string;
    year: string;
    description: string;
  }[];
  skills: string[];
  projects: {
    id: string;
    name: string;
    link: string;
    description: string;
  }[];
}

export default function ResumePreview({ data, template }: { data: ResumeData; template: "modern" | "classic" }) {
  const { personal, experience, education, skills, projects } = data;

  if (template === "modern") {
    return (
      <div className="space-y-10 text-slate-900 bg-white p-4 sm:p-8 min-h-full">
        {/* Header */}
        <header className="flex flex-col gap-4 border-b-4 border-primary pb-8">
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter">{personal.fullName || "Your Name"}</h1>
          <div className="text-xl font-bold text-primary uppercase tracking-widest">{personal.jobTitle || "Professional Title"}</div>
          <div className="flex flex-wrap gap-6 text-sm font-bold text-slate-500">
            {personal.email && <span className="flex items-center gap-2 text-primary">{personal.email}</span>}
            {personal.phone && <span className="flex items-center gap-2">{personal.phone}</span>}
            {personal.location && <span className="flex items-center gap-2">{personal.location}</span>}
            {personal.website && <span>{personal.website}</span>}
          </div>
        </header>

        {/* Summary */}
        {personal.summary && (
          <section className="space-y-4">
            <h2 className="text-xl font-black text-primary uppercase tracking-widest border-b border-slate-100 pb-2">Summary</h2>
            <p className="text-sm leading-relaxed text-slate-700 font-medium">{personal.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl font-black text-primary uppercase tracking-widest border-b border-slate-100 pb-2">Experience</h2>
            <div className="space-y-8">
              {experience.map((ex) => (
                <div key={ex.id} className="space-y-2">
                  <div className="flex flex-wrap gap-x-2 justify-between items-start">
                    <h3 className="font-black text-lg text-slate-900">{ex.position} @ {ex.company}</h3>
                    <span className="text-sm font-bold text-slate-400">{ex.startDate} - {ex.endDate}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed font-medium">{ex.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid gap-5 min-[490px]:grid-cols-2">
          {/* Education */}
          {education.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-xl font-black text-primary uppercase tracking-widest border-b border-slate-100 pb-2">Education</h2>
              <div className="space-y-4">
                {education.map((ed) => (
                  <div key={ed.id}>
                    <h3 className="font-black text-slate-900">{ed.degree}</h3>
                    <div className="text-sm font-bold text-slate-500">{ed.school} | {ed.year}</div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-xl font-black text-primary uppercase tracking-widest border-b border-slate-100 pb-2">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((s, i) => (
                  <span key={i} className="px-3 py-1 bg-slate-50 text-slate-900 rounded-lg text-xs font-bold border border-slate-100">{s}</span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Projects */}
        {projects.length > 0 && (
          <section className="space-y-6">
            <h2 className="text-xl font-black text-primary uppercase tracking-widest border-b border-slate-100 pb-2">Projects</h2>
            <div className="grid gap-4 min-[490px]:grid-cols-2">
              {projects.map((p) => (
                <div key={p.id} className="space-y-2">
                  <h3 className="font-black text-slate-900">{p.name}</h3>
                  {p.link && <small>{p.link}</small>}
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">{p.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 bg-white text-slate-900 min-h-full font-serif">
      <header className="text-center border-b-2 border-slate-900 pb-8 mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2 uppercase tracking-tight">{personal.fullName || "Your Name"}</h1>
        <div className="text-sm flex flex-wrap justify-center gap-2 text-slate-600">
          <span>{personal.email}</span>
          {personal.phone && <span>•</span>}
          <span>{personal.phone}</span>
          {personal.location && <span>•</span>}
          <span>{personal.location}</span>
          {personal.website && <span>{personal.website}</span>}
        </div>
        {personal.jobTitle && <p>{personal.jobTitle}</p>}
      </header>

      <div className="space-y-8">
        {personal.summary && (
          <section>
            <h2 className="text-sm font-bold uppercase border-b border-slate-300 mb-2">Professional Profile</h2>
            <p className="text-sm leading-relaxed">{personal.summary}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase border-b border-slate-300 mb-4">Experience</h2>
            <div className="space-y-4">
              {experience.map(ex => (
                <div key={ex.id}>
                  <div className="flex flex-wrap gap-x-2 justify-between items-baseline">
                    <h3 className="font-bold">{ex.company} — {ex.position}</h3>
                    <span className="text-xs italic">{ex.startDate} – {ex.endDate}</span>
                  </div>
                  <p className="text-sm mt-1 whitespace-pre-line">{ex.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase border-b border-slate-300 mb-4">Education</h2>
            <div className="space-y-2">
              {education.map(ed => (
                <div key={ed.id} className="flex flex-wrap gap-x-2 justify-between items-baseline">
                  <span className="text-sm font-bold">{ed.school}</span>
                  <span className="text-xs italic">{ed.degree}, {ed.year}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase border-b border-slate-300 mb-2">Key Skills</h2>
            <p className="text-sm">{skills.join(", ")}</p>
          </section>
        )}
        {projects.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase border-b border-slate-300 mb-2">Projects</h2>
            {projects.map((project) => (
              <div key={project.id}>
                <h3 className="font-bold">{project.name}</h3>
                {project.link && <small>{project.link}</small>}
                <p className="text-sm">{project.description}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}
