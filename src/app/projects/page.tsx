import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import DimensionalIcon from "@/components/ui/DimensionalIcon";
import { TOOLS_REGISTRY } from "@/lib/tools";
import { Icons } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Projects & Ecosystem",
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
      "The live platform bringing together free online utilities, articles and developer guides. Browser-based tools use client-side processing where supported.",
    features: [
      `${TOOLS_REGISTRY.length} free browser utilities`,
      "Local PDF processing, with separate account and contact services",
      "Technical deep dives and software engineering guides",
      "Responsive mobile and desktop layouts",
    ],
    techStack: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    icon: "binary",
    accentColor: "from-slate-800 to-slate-950",
  },
];

export default function ProjectsPage() {
  return <main className="edition mf-projects-page">
    <header className="mf-service-intro"><div><p className="edition-kicker">MoreFusion / Projects</p><h1>Projects and software</h1><p>Explore our creator tools, project concepts and the live MoreFusion platform.</p></div><DimensionalIcon name="tool"/></header>
    <div className="mf-project-list">
      {PROJECTS.map((project) => <section key={project.slug} className="mf-project-section">
        <div className="mf-project-heading"><DimensionalIcon name={project.slug==="fusion-draw"?"palette":project.slug==="fusion-toon"?"comics":"tool"}/><div><div className="mf-project-name"><h2>{project.name}</h2><span className={"mf-project-status "+(project.slug==="morefusion-platform"?"is-live":"")}>{project.status}</span></div><p>{project.tagline}</p></div></div>
        <p>{project.description}</p>
        <h3>{project.slug==="morefusion-platform"?"Platform features":"Project focus areas"}</h3>
        <ul className="mf-project-features">{project.features.map(feat=><li key={feat}>{project.slug==="morefusion-platform"?<Icons.check size={17} aria-hidden="true"/>:<Icons.chevronRight size={17} aria-hidden="true"/>}{feat}</li>)}</ul>
        <div className="mf-project-stack"><strong>Technology:</strong>{project.techStack.map(tech=><span key={tech}>{tech}</span>)}</div>
        {project.slug==="morefusion-platform" && <Link className="edition-button mf-icon-label" href="/tools"><Icons.tool size={17} aria-hidden="true"/> Explore the live tools <Icons.arrowRight size={16}/></Link>}
      </section>)}
    </div>
    <section className="mf-project-contact"><div><h2>Have a suggestion?</h2><p>Share feedback or discuss a project collaboration.</p></div><Link className="edition-button mf-icon-label" href="/contact"><Icons.mail size={18}/> Contact MoreFusion <Icons.arrowRight size={16}/></Link></section>
  </main>;
}
