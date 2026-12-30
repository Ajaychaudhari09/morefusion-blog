import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Icons } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Projects & Ecosystem | MoreFusion",
  description:
    "Explore MoreFusion's original digital projects, software engines, and creator platforms, including FusionDraw and FusionToon.",
  alternates: {
    canonical: "https://morefusion.in/projects",
  },
  openGraph: {
    title: "MoreFusion Ecosystem & Original Projects",
    description:
      "Explore MoreFusion's original digital projects, including FusionDraw and FusionToon.",
    url: "https://morefusion.in/projects",
  },
};

const PROJECTS = [
  {
    slug: "fusion-draw",
    name: "FusionDraw",
    tagline: "Professional Digital Illustration & Webtoon Studio",
    status: "Active Development",
    statusColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
    description:
      "A high-performance digital painting and comic creation studio engineered for webtoonists and illustrators. Built on a customized, hardware-accelerated core, FusionDraw brings webtoon panel workflows, brush presets, and continuous canvas scrolling into one unified suite.",
    features: [
      "Custom continuous canvas scrolling for long-strip webtoons",
      "Advanced brush engines with GPU acceleration",
      "Native PSD & KRA file format interoperability",
      "Built-in panel layout guides and speech bubble tools",
    ],
    techStack: ["C++", "Qt", "OpenGL", "CMake"],
    icon: "palette",
    accentColor: "from-blue-600 to-indigo-600",
  },
  {
    slug: "fusion-toon",
    name: "FusionToon",
    tagline: "AI-Assisted Webtoon Storyboarding & Paneling Engine",
    status: "Beta Testing",
    statusColor: "bg-purple-100 text-purple-800 border-purple-300",
    description:
      "FusionToon automates the layout, storyboarding, and spacing process for webtoon artists. By bridging creator scriptwriting with automated frame composition, creators can convert script drafts into scrollable webtoon drafts in seconds.",
    features: [
      "Automated script-to-panel layout parser",
      "Pacing & scroll length analyzer for webtoon reader retention",
      "Export directly to vertical strip slices ready for publishing",
      "Privacy-first local asset preview engine",
    ],
    techStack: ["Next.js", "TypeScript", "Canvas", "Web Workers"],
    icon: "sparkles",
    accentColor: "from-purple-600 to-pink-600",
  },
  {
    slug: "morefusion-platform",
    name: "MoreFusion Web Platform",
    tagline: "Privacy-First Developer & Productivity Suite",
    status: "Live Production",
    statusColor: "bg-cyan-100 text-cyan-800 border-cyan-300",
    description:
      "The underlying platform powering 25+ browser-native utilities, technical articles, and developer insights. Built with zero tracking cookies and client-side processing first.",
    features: [
      "25+ free utilities running client-side in the browser",
      "Zero server logging or external data transmission",
      "Technical deep dives and software engineering guides",
      "Ultra-fast mobile and desktop performance",
    ],
    techStack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    icon: "binary",
    accentColor: "from-slate-800 to-slate-950",
  },
];

export default function ProjectsPage() {
  return (
    <main className="information-surface pt-40 pb-24 px-6 min-h-screen bg-slate-50/50">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center max-w-4xl mx-auto relative">
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10" />

          <div className="inline-flex items-center gap-2 text-primary font-black uppercase tracking-[0.3em] text-xs mb-8 bg-primary/5 px-4 py-2 rounded-full">
            <Icons.sparkles className="w-4 h-4" />
            <span>MoreFusion Ecosystem</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-[0.9] text-slate-950">
            Original <span className="text-gradient">Projects</span> &amp; <br />
            Software Engines.
          </h1>

          <p className="text-xl md:text-2xl text-text-secondary font-medium leading-relaxed max-w-3xl mx-auto">
            Beyond our free online utilities, MoreFusion builds original software products,
            creator platforms, and digital illustration tools for modern creators.
          </p>
        </header>

        <div className="space-y-16">
          {PROJECTS.map((project) => {
            const Icon = Icons[project.icon as keyof typeof Icons] || Icons.zap;

            return (
              <section
                key={project.slug}
                className="bg-white rounded-[3rem] p-8 md:p-16 border border-slate-200/80 shadow-xl shadow-slate-200/40 relative overflow-hidden group hover:border-primary/30 transition-all duration-500"
              >
                <div className="flex flex-col lg:flex-row gap-12 items-start justify-between">
                  <div className="space-y-8 flex-1">
                    <div className="flex flex-wrap items-center gap-4">
                      <div
                        className={`w-16 h-16 rounded-2xl bg-linear-to-br ${project.accentColor} text-white flex items-center justify-center shadow-lg`}
                      >
                        <Icon className="w-8 h-8" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3">
                          <h2 className="text-3xl md:text-4xl font-black text-slate-950 tracking-tight">
                            {project.name}
                          </h2>
                          <span
                            className={`px-3 py-1 text-[11px] font-black uppercase tracking-widest rounded-full border ${project.statusColor}`}
                          >
                            {project.status}
                          </span>
                        </div>
                        <p className="text-sm font-bold text-text-tertiary mt-1">
                          {project.tagline}
                        </p>
                      </div>
                    </div>

                    <p className="text-lg text-text-secondary font-medium leading-relaxed">
                      {project.description}
                    </p>

                    <div className="space-y-4">
                      <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">
                        Key Architecture &amp; Capabilities
                      </h3>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {project.features.map((feat, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-3 text-sm font-bold text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-100"
                          >
                            <Icons.checkCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-slate-400 mr-2">
                        Stack:
                      </span>
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-black"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Ecosystem CTA */}
        <section className="mt-32 p-12 md:p-24 rounded-[3.5rem] bg-slate-950 text-white text-center relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
              Have Feedback or a Project Collaboration?
            </h2>
            <p className="text-xl text-slate-300 font-medium leading-relaxed">
              We are actively developing our ecosystem tools. Reach out to share feedback,
              request early access, or partner on developer projects.
            </p>
            <div className="pt-4 flex justify-center gap-4">
              <Link
                href="/contact"
                className="px-10 py-5 bg-white text-slate-950 font-black rounded-2xl hover:bg-slate-100 transition-all text-lg shadow-xl"
              >
                Contact Team
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
