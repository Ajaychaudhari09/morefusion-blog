"use client";

import React, { useMemo, useRef, useState } from "react";
import { Icons } from "@/lib/icons";
import { toast } from "sonner";

function escapeHtml(value: string) { return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;"); }

interface FormField {
  id: string;
  type: "text" | "email" | "number" | "textarea" | "checkbox" | "dropdown" | "date";
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
}

export default function FormBuilder() {
  const [fields, setFields] = useState<FormField[]>([
    { id: "1", type: "text", label: "Full Name", placeholder: "e.g. Alex Chen", required: true },
    { id: "2", type: "email", label: "Work Email", placeholder: "alex@company.com", required: true },
    { id: "3", type: "textarea", label: "Project Details", placeholder: "Describe your project requirements...", required: false },
  ]);
  const nextFieldId = useRef(4);

  const addField = (type: FormField["type"]) => {
    const newField: FormField = {
      id: String(nextFieldId.current++),
      type,
      label: `New ${type.charAt(0).toUpperCase() + type.slice(1)} Field`,
      placeholder: type === "checkbox" ? undefined : "Enter value...",
      required: false,
      options: type === "dropdown" ? ["Option 1", "Option 2", "Option 3"] : undefined,
    };
    setFields((prev) => [...prev, newField]);
    toast.success(`Added ${type} field`);
  };

  const removeField = (id: string) => {
    setFields(fields.filter((f) => f.id !== id));
    toast.info("Field removed");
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
    return `<!-- Template only: set your own form action and change the button to type="submit" when your endpoint is ready. -->\n<form class="morefusion-form" method="POST">\n${fields
      .map((f) => {
        const requiredAttr = f.required ? " required" : "";
        if (f.type === "checkbox") {
          return `  <div class="form-group">\n    <label>\n      <input type="checkbox" name="${f.id}"${requiredAttr}> ${escapeHtml(f.label)}\n    </label>\n  </div>`;
        }
        if (f.type === "textarea") {
          return `  <div class="form-group">\n    <label for="${f.id}">${escapeHtml(f.label)}</label>\n    <textarea id="${f.id}" name="${f.id}" placeholder="${escapeHtml(f.placeholder || "")}"${requiredAttr}></textarea>\n  </div>`;
        }
        if (f.type === "dropdown") {
          return `  <div class="form-group">\n    <label for="${f.id}">${escapeHtml(f.label)}</label>\n    <select id="${f.id}" name="${f.id}"${requiredAttr}>\n${f.options
            ?.map((opt) => `      <option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`)
            .join("\n")}\n    </select>\n  </div>`;
        }
        return `  <div class="form-group">\n    <label for="${f.id}">${escapeHtml(f.label)}</label>\n    <input type="${f.type}" id="${f.id}" name="${f.id}" placeholder="${escapeHtml(f.placeholder || "")}"${requiredAttr}>\n  </div>`;
      })
      .join("\n")}\n  <button type="button">Submit Form (configure endpoint)</button>\n</form>`;
  }, [fields]);

  const handlePreviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Live preview form validated successfully!");
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 animate-fade-in-up items-start">
      {/* Editor Controls */}
      <div className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-black uppercase tracking-widest text-slate-700 ml-1">
            Add New Form Field
          </label>
          <div className="flex flex-wrap gap-2">
            {(["text", "email", "number", "textarea", "dropdown", "date", "checkbox"] as const).map(
              (type) => (
                <button
                  key={type}
                  onClick={() => addField(type)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-primary hover:text-primary transition-all text-xs font-bold text-slate-800 flex items-center gap-1.5 shadow-2xs"
                >
                  <Icons.plus className="w-3.5 h-3.5 text-primary" />
                  {type.toUpperCase()}
                </button>
              )
            )}
          </div>
        </div>

        <div className="space-y-3">
          {fields.map((field, idx) => (
            <div
              key={field.id}
              className="p-5 bg-white border-2 border-slate-100 rounded-3xl group shadow-2xs space-y-3"
            >
              <div className="flex items-start gap-4">
                <div className="flex flex-col gap-1 mt-1">
                  <button
                    onClick={() => moveField(idx, "up")}
                    disabled={idx === 0}
                    aria-label="Move Field Up"
                    className="p-1 text-slate-400 hover:text-primary disabled:opacity-20"
                  >
                    <Icons.chevronUp className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => moveField(idx, "down")}
                    disabled={idx === fields.length - 1}
                    aria-label="Move Field Down"
                    className="p-1 text-slate-400 hover:text-primary disabled:opacity-20"
                  >
                    <Icons.chevronDown className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <input
                      type="text"
                      value={field.label}
                      onChange={(e) => updateField(field.id, { label: e.target.value })}
                      className="font-bold text-slate-900 outline-hidden border-b border-dashed border-slate-200 focus:border-primary text-sm w-full"
                      placeholder="Field Label"
                    />
                    <div className="flex items-center gap-4 shrink-0">
                      <label className="flex items-center gap-1.5 cursor-pointer select-none text-xs font-bold text-slate-500">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e) => updateField(field.id, { required: e.target.checked })}
                          className="w-3.5 h-3.5 rounded text-primary border-slate-300"
                        />
                        Required
                      </label>
                      <button
                        onClick={() => removeField(field.id)}
                        className="text-slate-300 hover:text-rose-500 transition-colors p-1"
                        aria-label="Delete field"
                      >
                        <Icons.trash className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {field.type !== "checkbox" && field.type !== "dropdown" && (
                    <input
                      type="text"
                      value={field.placeholder || ""}
                      onChange={(e) => updateField(field.id, { placeholder: e.target.value })}
                      className="w-full bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100 text-xs font-medium outline-hidden focus:border-primary text-slate-700"
                      placeholder="Placeholder text"
                    />
                  )}

                  {field.type === "dropdown" && (
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                        Options (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={field.options?.join(", ") || ""}
                        onChange={(e) =>
                          updateField(field.id, {
                            options: e.target.value.split(",").map((s) => s.trim()),
                          })
                        }
                        className="w-full bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-100 text-xs font-medium outline-hidden focus:border-primary text-slate-700"
                        placeholder="Option 1, Option 2, Option 3"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Form Preview & HTML */}
      <div className="space-y-8">
        {/* Preview */}
        <div className="p-8 bg-white border-2 border-slate-100 rounded-4xl shadow-md">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
            <h4 className="text-xs font-black uppercase tracking-widest text-primary">
              Live Interactive Form Preview
            </h4>
            <span className="text-[10px] font-bold text-slate-400">
              {fields.length} field(s) configured
            </span>
          </div>

          <form onSubmit={handlePreviewSubmit} className="space-y-4">
            {fields.map((field) => (
              <div key={field.id} className="space-y-1.5">
                {field.type === "checkbox" ? (
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      required={field.required}
                      className="w-4 h-4 rounded text-primary border-slate-300"
                    />
                    <span className="text-xs font-bold text-slate-800">{field.label}</span>
                  </label>
                ) : (
                  <>
                    <label className="text-xs font-bold text-slate-800 flex items-center gap-1">
                      {field.label}
                      {field.required && <span className="text-rose-500">*</span>}
                    </label>

                    {field.type === "dropdown" ? (
                      <select
                        required={field.required}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 outline-hidden font-medium text-xs text-slate-800"
                      >
                        {field.options?.map((opt, i) => (
                          <option key={i} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : field.type === "textarea" ? (
                      <textarea
                        required={field.required}
                        placeholder={field.placeholder}
                        rows={3}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 outline-hidden font-medium text-xs text-slate-800 resize-none"
                      />
                    ) : (
                      <input
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 outline-hidden font-medium text-xs text-slate-800"
                      />
                    )}
                  </>
                )}
              </div>
            ))}

            <button type="submit" className="btn-primary w-full h-12 rounded-xl text-xs mt-4">
              Test Submit Form
            </button>
          </form>
        </div>

        {/* Export HTML */}
        <div className="space-y-2">
          <div className="flex items-center justify-between px-1">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500">
              Clean Semantic HTML Code
            </label>
            <button
              onClick={() => {
                navigator.clipboard.writeText(generatedHtml);
                toast.success("Copied clean HTML snippet!");
              }}
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <Icons.copy className="w-3.5 h-3.5" /> Copy HTML
            </button>
          </div>
          <pre className="p-6 rounded-3xl bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto shadow-inner border border-slate-900">
            <code>{generatedHtml}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
