"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

// Registry of tool implementations
// Keys must match the slugs in lib/tools.ts
export const toolRegistry: Record<string, ComponentType> = {
  "percentage-calculator": dynamic(() => import("@/components/tools/implementations/PercentageCalculator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "json-formatter": dynamic(() => import("@/components/tools/implementations/JsonFormatter"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
  }),
  "age-calculator": dynamic(() => import("@/components/tools/implementations/AgeCalculator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "password-generator": dynamic(() => import("@/components/tools/implementations/PasswordGenerator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
  }),
  "uuid-generator": dynamic(() => import("@/components/tools/implementations/UuidGenerator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "resume-builder": dynamic(() => import("@/components/tools/implementations/ResumeBuilder"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
  }),
  "color-converter": dynamic(() => import("@/components/tools/implementations/ColorConverter"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "unit-converter": dynamic(() => import("@/components/tools/implementations/UnitConverter"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
  }),
  "base64-tool": dynamic(() => import("@/components/tools/implementations/Base64Tool"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "hasher-tool": dynamic(() => import("@/components/tools/implementations/HasherTool"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "word-counter": dynamic(() => import("@/components/tools/implementations/WordCounter"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "form-builder": dynamic(() => import("@/components/tools/implementations/FormBuilder"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "sql-formatter": dynamic(() => import("@/components/tools/implementations/SqlFormatter"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "markdown-previewer": dynamic(() => import("@/components/tools/implementations/MarkdownPreviewer"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "case-converter": dynamic(() => import("@/components/tools/implementations/CaseConverter"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "timestamp-converter": dynamic(() => import("@/components/tools/implementations/TimestampConverter"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "bmi-calculator": dynamic(() => import("@/components/tools/implementations/BmiCalculator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "qr-code-generator": dynamic(() => import("@/components/tools/implementations/QrCodeGenerator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "lorem-ipsum-generator": dynamic(() => import("@/components/tools/implementations/LoremIpsum"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "discount-calculator": dynamic(() => import("@/components/tools/implementations/DiscountCalculator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "gst-calculator": dynamic(() => import("@/components/tools/implementations/GstCalculator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "loan-calculator": dynamic(() => import("@/components/tools/implementations/LoanCalculator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "cgpa-calculator": dynamic(() => import("@/components/tools/implementations/CgpaCalculator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "binary-converter": dynamic(() => import("@/components/tools/implementations/BinaryConverter"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "shadow-generator": dynamic(() => import("@/components/tools/implementations/ShadowGenerator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "gradient-generator": dynamic(() => import("@/components/tools/implementations/GradientGenerator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "linkedin-bio-generator": dynamic(() => import("@/components/tools/implementations/LinkedinBioGenerator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "jwt-debugger": dynamic(() => import("@/components/tools/implementations/JwtDebugger"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "resume-analyzer": dynamic(() => import("@/components/tools/implementations/ResumeAnalyzer"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "cover-letter-generator": dynamic(() => import("@/components/tools/implementations/CoverLetterGenerator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "time-calculator": dynamic(() => import("@/components/tools/implementations/TimeCalculator"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "notes-app": dynamic(() => import("@/components/tools/implementations/NotesApp"), {
    loading: () => <div className="animate-pulse h-96 bg-slate-100 rounded-3xl" />,
    ssr: false,
  }),
  "url-encoder": dynamic(() => import("@/components/tools/implementations/UrlEncoder")),
  "contrast-checker": dynamic(() => import("@/components/tools/implementations/ContrastChecker")),
};
