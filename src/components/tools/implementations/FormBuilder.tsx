"use client";

import React, { useMemo, useRef, useState } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface FormField {
  id: string;
  type: "text" | "email" | "checkbox" | "dropdown" | "number";
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[]; // For dropdown
}

export default function FormBuilder() {
  const [fields, setFields] = useState<FormField[]>([
    { id: "1", type: "text", label: "Full Name", placeholder: "Enter your name", required: true },
    { id: "2", type: "email", label: "Email Address", placeholder: "hello@example.com", required: true },
  ]);
  const nextFieldId = useRef(3);

  const addField = (type: FormField["type"]) => {
    const newField: FormField = {
      id: String(nextFieldId.current++),
      type,
      label: `New ${type} Field`,
      placeholder: type === "checkbox" ? undefined : "Enter text...",
      required: false,
      options: type === "dropdown" ? ["Option 1", "Option 2"] : undefined,
    };
    setFields((prev) => [...prev, newField]);
  };

  const removeField = (id: string) => {
    setFields(fields.filter((f) => f.id !== id));
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map((f) => (f.id === id ? { ...f, ...updates } : f)));
  };

  const moveField = (index: number, direction: "up" | "down") => {
    const newFields = [...fields];
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= fields.length) return;
    
    [newFields[index], newFields[newIndex]] = [newFields[newIndex], newFields[index]];
    setFields(newFields);
  };

  const generatedHtml = useMemo(() => {
    return `<form class="morefusion-form">\n${fields.map(f => {
      const requiredAttr = f.required ? " required" : "";
      if (f.type === "checkbox") {
        return `  <div class="form-group">\n    <label>\n      <input type="checkbox"${requiredAttr}> ${f.label}\n    </label>\n  </div>`;
      }
      if (f.type === "dropdown") {
        return `  <div class="form-group">\n    <label>${f.label}</label>\n    <select${requiredAttr}>\n${f.options?.map(opt => `      <option value="${opt}">${opt}</option>`).join('\n')}\n    </select>\n  </div>`;
      }
      return `  <div class="form-group">\n    <label>${f.label}</label>\n    <input type="${f.type}" placeholder="${f.placeholder || ''}"${requiredAttr}>\n  </div>`;
    }).join('\n')}\n  <button type="submit">Submit</button>\n</form>`;
  }, [fields]);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 animate-fade-in-up">
      {/* Editor Side */}
      <div className="space-y-12">
        <div className="flex flex-wrap gap-3">
          {(["text", "email", "number", "checkbox", "dropdown"] as const).map((type) => (
            <button
              key={type}
              onClick={() => addField(type)}
              className="px-5 py-3 rounded-2xl bg-white border border-slate-100 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all text-sm font-black text-slate-900 flex items-center gap-2"
            >
              <Icons.plus className="w-4 h-4 text-primary" />
              {type.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {fields.map((field, idx) => (
            <div
              key={field.id}
              className="p-6 bg-slate-50/50 border border-slate-100 rounded-3xl group relative animate-fade-in-up"
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div className="flex items-start gap-6">
                <div className="flex flex-col gap-1 mt-2">
                  <button 
                    onClick={() => moveField(idx, "up")}
                    disabled={idx === 0}
                    className="p-1 text-text-tertiary hover:text-primary disabled:opacity-30"
                  >
                    <Icons.chevronUp className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => moveField(idx, "down")}
                    disabled={idx === fields.length - 1}
                    className="p-1 text-text-tertiary hover:text-primary disabled:opacity-30"
                  >
                    <Icons.chevronDown className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="flex-1 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={field.label}
                      onChange={(e) => updateField(field.id, { label: e.target.value })}
                      className="bg-transparent font-black text-slate-900 outline-none focus:text-primary transition-colors w-full"
                      placeholder="Field Label"
                    />
                    <div className="flex items-center justify-end gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e) => updateField(field.id, { required: e.target.checked })}
                          className="w-4 h-4 rounded text-primary border-slate-200 focus:ring-primary"
                        />
                        <span className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Required</span>
                      </label>
                      <button onClick={() => removeField(field.id)} className="text-red-400 hover:text-red-500 transition-colors">
                        <Icons.trash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {field.type !== "checkbox" && field.type !== "dropdown" && (
                    <input
                      type="text"
                      value={field.placeholder}
                      onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                      className="w-full bg-white px-4 py-2.5 rounded-xl border border-slate-100 text-sm font-medium outline-none focus:border-primary transition-all"
                      placeholder="Placeholder text"
                    />
                  )}

                  {field.type === "dropdown" && (
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-text-tertiary">Options (comma separated)</label>
                      <input
                        type="text"
                        value={field.options?.join(", ")}
                        onChange={(e) => updateField(field.id, { options: e.target.value.split(",").map(s => s.trim()) })}
                        className="w-full bg-white px-4 py-2.5 rounded-xl border border-slate-100 text-sm font-medium outline-none focus:border-primary transition-all"
                        placeholder="Option 1, Option 2"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview & Code Side */}
      <div className="space-y-12">
        {/* Live Preview */}
        <div className="p-10 skeuomorphism rounded-[3rem] bg-white border-white">
          <h4 className="text-sm font-black uppercase tracking-widest text-primary mb-10 pb-4 border-b border-slate-50">Live Preview</h4>
          <div className="space-y-8">
            {fields.map((field) => (
              <div key={field.id} className="space-y-3">
                {field.type === "checkbox" ? (
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div className="w-6 h-6 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:border-primary/30 transition-all">
                      <Icons.zap className="w-3 h-3 text-primary opacity-0 group-hover:opacity-100 transition-all" />
                    </div>
                    <span className="font-bold text-slate-800">{field.label}</span>
                  </label>
                ) : (
                  <>
                    <label className="text-sm font-black text-slate-950 flex items-center gap-2">
                      {field.label}
                      {field.required && <span className="text-red-500">*</span>}
                    </label>
                    {field.type === "dropdown" ? (
                      <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none font-medium text-slate-800">
                        {field.options?.map((opt, i) => <option key={i}>{opt}</option>)}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        placeholder={field.placeholder}
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 outline-none font-medium text-slate-800"
                      />
                    )}
                  </>
                )}
              </div>
            ))}
            <button className="btn-primary w-full py-5 text-lg">Submit Form</button>
          </div>
        </div>

        {/* Generated Code */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-black uppercase tracking-widest text-text-tertiary">HTML Output</label>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(generatedHtml);
                toast.success("HTML copied to clipboard!");
              }}
              className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-primary hover:text-primary/80"
            >
              <Icons.copy className="w-3 h-3" />
              Copy Code
            </button>
          </div>
          <pre className="p-8 rounded-[2.5rem] bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto shadow-2xl">
            <code>{generatedHtml}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
