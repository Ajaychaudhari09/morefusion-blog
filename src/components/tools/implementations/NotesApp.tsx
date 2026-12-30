"use client";

import { useState, useEffect } from "react";
import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface Note {
  id: string;
  title: string;
  content: string;
  date: number;
}

export default function NotesApp() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(true);
  const [search, setSearch] = useState("");
  const [storageReady, setStorageReady] = useState(false);
  const [storageWarning, setStorageWarning] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("morefusion_notes");
      const parsed: unknown = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(parsed) || !parsed.every((note) =>
        note && typeof note.id === "string" && typeof note.title === "string" &&
        typeof note.content === "string" && typeof note.date === "number" && Number.isFinite(note.date)
      )) throw new Error("Invalid saved notes");
      setNotes(parsed);
      setActiveNoteId(parsed[0]?.id ?? null);
      setStorageReady(true);
    } catch {
      setStorageWarning("Saved notes could not be loaded. Existing saved data was not overwritten. Export new notes before leaving.");
    }
  }, []);

  useEffect(() => {
    if (!storageReady) return;
    try {
      localStorage.setItem("morefusion_notes", JSON.stringify(notes));
      setStorageWarning("");
    } catch {
      setStorageWarning("New edits could not be saved in this browser. Export your note before leaving.");
    }
  }, [notes, storageReady]);

  const activeNote = notes.find((n) => n.id === activeNoteId);

  const createNote = () => {
    if (notes.length >= 100) { toast.error("This notebook holds up to 100 notes."); return; }
    const newNote: Note = {
      id: Math.random().toString(36).substring(2, 9),
      title: "Untitled Note",
      content: "",
      date: Date.now(),
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
    setIsEditing(true);
    toast.success("Created new note");
  };

  const updateNote = (updates: Partial<Note>) => {
    setNotes(
      notes.map((n) =>
        n.id === activeNoteId ? { ...n, ...updates, date: Date.now() } : n
      )
    );
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter((n) => n.id !== id));
    if (activeNoteId === id) setActiveNoteId(null);
    toast.success("Note removed");
  };

  const exportNote = (format: "txt" | "md") => {
    if (!activeNote) return;
    const filename = `${activeNote.title.replace(/[^a-zA-Z0-9_-]/g, "_") || "note"}.${format}`;
    const blob = new Blob([activeNote.content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported as ${filename}`);
  };

  const copyNoteContent = () => {
    if (!activeNote) return;
    navigator.clipboard.writeText(`${activeNote.title}\n\n${activeNote.content}`);
    toast.success("Copied note to clipboard!");
  };

  const filteredNotes = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:min-h-[600px] animate-fade-in-up">
      <p className="lg:col-span-12 text-sm">Notes save to this browser, not your account. Export a copy before clearing site data.</p>
      {storageWarning && <p className="lg:col-span-12 tool-error p-3" role="alert">{storageWarning}</p>}
      {/* Sidebar List */}
      <div
        className={cn(
          "lg:col-span-4 flex flex-col space-y-4",
          activeNoteId ? "hidden lg:flex" : "flex"
        )}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black text-slate-900 tracking-tight">
            Notes ({notes.length})
          </h3>
          <button
            onClick={createNote}
            className="h-10 px-4 rounded-xl bg-primary text-white font-bold text-xs flex items-center gap-1.5 hover:opacity-90 transition-all shadow-sm"
          >
            <Icons.plus className="w-4 h-4" /> New Note
          </button>
        </div>

        <div className="relative">
          <Icons.search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search in notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-11 pr-4 rounded-2xl bg-slate-100 border-none focus:ring-2 focus:ring-primary/20 text-xs font-bold text-slate-800 placeholder:text-slate-400"
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar min-h-[300px]">
          {filteredNotes.length === 0 ? (
            <div className="text-center py-16 px-6 bg-slate-50 rounded-3xl border border-slate-100">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Icons.edit className="w-5 h-5 text-slate-400" />
              </div>
              <p className="text-xs font-bold text-slate-500">
                {notes.length === 0 ? "No notes yet. Create one!" : "No matching notes found."}
              </p>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => {
                  setActiveNoteId(note.id);
                  setIsEditing(true);
                }}
                className={cn(
                  "p-4 rounded-2xl cursor-pointer transition-all border-2",
                  activeNoteId === note.id
                    ? "bg-white border-primary shadow-md"
                    : "bg-slate-50/70 border-transparent hover:bg-white hover:border-slate-200"
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-black text-slate-900 truncate pr-2 text-sm">
                    {note.title || "Untitled Note"}
                  </h4>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider shrink-0">
                    {new Date(note.date).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2 font-medium">
                  {note.content || "Empty note..."}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Editor/View Area */}
      <div
        className={cn(
          "lg:col-span-8 rounded-[2.5rem] overflow-hidden flex flex-col bg-white border-2 border-slate-100 shadow-sm",
          activeNoteId ? "flex" : "hidden lg:flex"
        )}
      >
        {activeNote ? (
          <>
            {/* Header Controls */}
            <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-2">
                {/* Mobile Back Button */}
                <button
                  onClick={() => setActiveNoteId(null)}
                  className="lg:hidden p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                  aria-label="Back to Notes List"
                >
                  <Icons.arrowRight className="w-4 h-4 rotate-180" />
                </button>

                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-black transition-all",
                    isEditing
                      ? "bg-slate-900 text-white"
                      : "bg-white text-slate-700 shadow-xs border border-slate-200"
                  )}
                >
                  {isEditing ? "Preview Mode" : "Edit Mode"}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={copyNoteContent}
                  className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors"
                  aria-label="Copy Note Text"
                  title="Copy Note"
                >
                  <Icons.copy className="w-4 h-4" />
                </button>
                <button
                  onClick={() => exportNote("txt")}
                  className="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition-colors"
                  title="Download .txt"
                >
                  .TXT
                </button>
                <button
                  onClick={() => exportNote("md")}
                  className="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-200 transition-colors"
                  title="Download .md"
                >
                  .MD
                </button>
                <button
                  onClick={() => deleteNote(activeNote.id)}
                  className="p-2.5 rounded-xl bg-white text-rose-500 hover:bg-rose-50 border border-rose-200 transition-colors"
                  aria-label="Delete Note"
                  title="Delete Note"
                >
                  <Icons.trash className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Note Editor Body */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-10">
              {isEditing ? (
                <div className="space-y-4 h-full flex flex-col">
                  <input
                    type="text"
                    value={activeNote.title}
                    onChange={(e) => updateNote({ title: e.target.value })}
                    className="text-2xl sm:text-3xl font-black text-slate-950 border-none focus:ring-0 w-full p-0 bg-transparent placeholder:text-slate-300 outline-hidden"
                    aria-label="Note title"
                    maxLength={150}
                    placeholder="Note Title..."
                  />
                  <textarea
                    value={activeNote.content}
                    onChange={(e) => updateNote({ content: e.target.value })}
                    className="flex-1 w-full min-h-[350px] text-slate-700 font-medium border-none focus:ring-0 p-0 bg-transparent resize-none leading-relaxed text-base placeholder:text-slate-300 outline-hidden"
                    aria-label="Note body"
                    maxLength={50000}
                    placeholder="Start typing your note here..."
                  />
                </div>
              ) : (
                <div className="space-y-6">
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-950">
                    {activeNote.title || "Untitled Note"}
                  </h1>
                  <div className="text-slate-700 leading-relaxed whitespace-pre-wrap font-medium text-base">
                    {activeNote.content || (
                      <span className="text-slate-300 italic">No content in this note.</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-3xl flex items-center justify-center mb-4">
              <Icons.edit className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-2">Select or Create a Note</h3>
            <p className="text-slate-500 font-medium text-xs max-w-xs mx-auto mb-6">
              Notes are saved in this browser profile using local storage. They are not encrypted; avoid storing sensitive information.
            </p>
            <button
              onClick={createNote}
              className="px-6 py-3 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-primary transition-all flex items-center gap-2"
            >
              <Icons.plus className="w-4 h-4" /> Create New Note
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
