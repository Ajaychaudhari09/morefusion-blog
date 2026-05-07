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
  const [isEditing, setIsEditing] = useState(false);
  const [search, setSearch] = useState("");

  // Load from local storage
  useEffect(() => {
    const saved = localStorage.getItem("morefusion_notes");
    if (saved) {
      try {
        setNotes(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load notes", e);
      }
    }
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem("morefusion_notes", JSON.stringify(notes));
  }, [notes]);

  const activeNote = notes.find((n) => n.id === activeNoteId);

  const createNote = () => {
    const newNote: Note = {
      id: Math.random().toString(36).substring(7),
      title: "Untitled Note",
      content: "",
      date: Date.now(),
    };
    setNotes([newNote, ...notes]);
    setActiveNoteId(newNote.id);
    setIsEditing(true);
  };

  const updateNote = (updates: Partial<Note>) => {
    setNotes(notes.map((n) => (n.id === activeNoteId ? { ...n, ...updates, date: Date.now() } : n)));
  };

  const deleteNote = (id: string) => {
    if (confirm("Are you sure you want to delete this note?")) {
      setNotes(notes.filter((n) => n.id !== id));
      if (activeNoteId === id) setActiveNoteId(null);
      toast.success("Note deleted");
    }
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(search.toLowerCase()) || 
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[700px] animate-fade-in-up">
      {/* Sidebar */}
      <div className="lg:col-span-4 flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-black text-slate-900">Your Notes</h3>
          <button 
            onClick={createNote}
            className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center hover:scale-110 transition-all shadow-lg shadow-primary/20"
          >
            <Icons.plus className="w-5 h-5" />
          </button>
        </div>

        <div className="relative">
          <Icons.search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-xl bg-slate-100 border-none focus:ring-2 focus:ring-primary/20 text-sm font-medium"
          />
        </div>

        <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
          {filteredNotes.length === 0 ? (
            <div className="text-center py-12 px-6">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icons.edit className="w-6 h-6 text-slate-200" />
              </div>
              <p className="text-xs font-bold text-text-tertiary uppercase tracking-widest">No notes found</p>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <div
                key={note.id}
                onClick={() => {
                  setActiveNoteId(note.id);
                  setIsEditing(false);
                }}
                className={cn(
                  "p-5 rounded-2xl cursor-pointer transition-all border-2",
                  activeNoteId === note.id 
                    ? "bg-white border-primary shadow-xl shadow-primary/5 -translate-y-1" 
                    : "bg-slate-50/50 border-transparent hover:bg-white hover:border-slate-200"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-black text-slate-900 truncate pr-4">{note.title}</h4>
                  <span className="text-[9px] font-black text-text-tertiary uppercase">
                    {new Date(note.date).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-xs text-text-tertiary line-clamp-2 font-medium">
                  {note.content || "No content..."}
                </p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Editor/View Area */}
      <div className="lg:col-span-8 skeuomorphism rounded-[2.5rem] overflow-hidden flex flex-col bg-white">
        {activeNote ? (
          <>
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsEditing(!isEditing)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-xs font-black transition-all",
                    isEditing ? "bg-slate-900 text-white" : "bg-white text-slate-700 shadow-sm border border-slate-100"
                  )}
                >
                  {isEditing ? "Preview" : "Edit"}
                </button>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => deleteNote(activeNote.id)}
                  className="w-10 h-10 rounded-xl bg-white text-text-tertiary hover:text-red-500 hover:bg-red-50 transition-all flex items-center justify-center border border-slate-100"
                >
                  <Icons.trash className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-8 lg:p-12">
              {isEditing ? (
                <div className="space-y-6 h-full flex flex-col">
                  <input
                    type="text"
                    value={activeNote.title}
                    onChange={(e) => updateNote({ title: e.target.value })}
                    className="text-3xl font-black text-slate-900 border-none focus:ring-0 w-full p-0 bg-transparent placeholder:text-slate-200"
                    placeholder="Note Title"
                  />
                  <textarea
                    value={activeNote.content}
                    onChange={(e) => updateNote({ content: e.target.value })}
                    className="flex-1 w-full text-slate-700 font-medium border-none focus:ring-0 p-0 bg-transparent resize-none leading-relaxed"
                    placeholder="Start typing your note here... (Supports basic text)"
                  />
                </div>
              ) : (
                <div className="prose prose-slate max-w-none">
                  <h1 className="text-3xl font-black text-slate-900 mb-8">{activeNote.title}</h1>
                  <div className="text-slate-700 leading-relaxed whitespace-pre-wrap font-medium">
                    {activeNote.content || <span className="text-slate-300 italic">No content...</span>}
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
            <div className="w-20 h-20 liquid-morphism text-white rounded-3xl flex items-center justify-center mb-6 shadow-2xl shadow-primary/20">
              <Icons.edit className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2">Select or Create a Note</h3>
            <p className="text-text-tertiary font-medium max-w-xs mx-auto">
              Your notes are stored locally in your browser, keeping your data private and secure.
            </p>
            <button 
              onClick={createNote}
              className="mt-8 px-8 py-4 rounded-2xl bg-slate-900 text-white font-black hover:bg-primary transition-all flex items-center gap-3 shadow-xl"
            >
              <Icons.plus className="w-5 h-5" />
              New Note
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
