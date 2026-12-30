"use client";

import { useEffect, useId, useState } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Markdown } from "@tiptap/markdown";
import Image from "@tiptap/extension-image";
import { TableKit } from "@tiptap/extension-table";
import { uploadArticleImage } from "./actions";

type Props = {
  body: string;
  onChange: (body: string) => void;
  draftKey: string;
};

export default function ArticleEditor({ body, onChange, draftKey }: Props) {
  const [markdown, showMarkdown] = useState(false);
  const [recoverable, setRecoverable] = useState("");
  const [imageStatus, setImageStatus] = useState("");
  const [uploading, setUploading] = useState(false);
  const editorLabel = useId();
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ link: { openOnClick: false } }),
      Markdown.configure({ markedOptions: { gfm: true } }),
      TableKit,
      Image,
    ],
    content: body,
    contentType: "markdown",
    immediatelyRender: false,
    editorProps: { attributes: { role: "textbox", "aria-multiline": "true", "aria-labelledby": editorLabel } },
    onUpdate: ({ editor }) => onChange(editor.getMarkdown()),
  });
  const active = useEditorState({
    editor,
    selector: ({ editor }) => ({
      bold: editor?.isActive("bold") ?? false,
      italic: editor?.isActive("italic") ?? false,
      heading: editor?.isActive("heading", { level: 2 }) ?? false,
      bullet: editor?.isActive("bulletList") ?? false,
      code: editor?.isActive("codeBlock") ?? false,
    }),
  });

  useEffect(() => {
    try {
      const localDraft = sessionStorage.getItem(draftKey);
      if (localDraft && localDraft !== body) setRecoverable(localDraft);
    } catch { /* Browser storage is optional. */ }
    // Each editor instance represents a specific saved revision.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [draftKey]);

  function saveLocally(value: string) {
    try { sessionStorage.setItem(draftKey, value); } catch { /* Browser storage is optional. */ }
  }

  useEffect(() => {
    if (recoverable) return;
    const timer = setTimeout(() => saveLocally(body), 600);
    return () => clearTimeout(timer);
  }, [body, draftKey, recoverable]);

  async function insertImage(file?: File) {
    if (!file || !editor || uploading) return;
    setUploading(true);
    setImageStatus("Uploading image…");
    const form = new FormData();
    form.append("image", file);
    try {
      const result = await uploadArticleImage(form);
      if (result.url) {
        const alt = file.name.replace(/\.[^.]+$/, "").replaceAll(/[-_]/g, " ");
        editor.chain().focus().setImage({ src: result.url, alt }).run();
        setImageStatus("Image inserted.");
      } else setImageStatus(result.error ?? "The upload failed.");
    } catch {
      setImageStatus("The upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return <section className="studio-editor" aria-labelledby={editorLabel}>
    <span id={editorLabel}>Article body</span>
    {recoverable && <div className="studio-editor-tools">
      <button type="button" onClick={() => {
        editor?.commands.setContent(recoverable, { contentType: "markdown", emitUpdate: false });
        onChange(recoverable);
        setRecoverable("");
      }}>Restore browser draft</button>
      <button type="button" onClick={() => { saveLocally(body); setRecoverable(""); }}>Discard browser draft</button>
    </div>}
    <div className="studio-editor-tools">
      <button type="button" onClick={() => {
        if (markdown) editor?.commands.setContent(body, { contentType: "markdown", emitUpdate: false });
        showMarkdown(!markdown);
      }}>{markdown ? "Visual editor" : "Edit Markdown"}</button>
      {!markdown && editor && <>
        <button type="button" aria-pressed={active?.bold} onClick={() => editor.chain().focus().toggleBold().run()}>Bold</button>
        <button type="button" aria-pressed={active?.italic} onClick={() => editor.chain().focus().toggleItalic().run()}>Italic</button>
        <button type="button" aria-pressed={active?.heading} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>Heading</button>
        <button type="button" aria-pressed={active?.bullet} onClick={() => editor.chain().focus().toggleBulletList().run()}>List</button>
        <button type="button" aria-pressed={active?.code} onClick={() => editor.chain().focus().toggleCodeBlock().run()}>Code block</button>
        <button type="button" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 2, withHeaderRow: true }).run()}>Insert table</button>
        <label>Insert image<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={uploading}
          onChange={(event) => void insertImage(event.target.files?.[0])} /></label>
      </>}
    </div>
    {imageStatus && <p role="status">{imageStatus}</p>}
    {markdown ? <textarea aria-labelledby={editorLabel} value={body} onChange={(event) => onChange(event.target.value)} rows={16} maxLength={250000} /> :
      <div onDragOver={(event) => { if (event.dataTransfer.types.includes("Files")) event.preventDefault(); }}
        onDrop={(event) => {
          const file = event.dataTransfer.files[0];
          if (file) { event.preventDefault(); void insertImage(file); }
        }}>
        <EditorContent editor={editor} />
      </div>}
    <input type="hidden" name="body" value={body} />
  </section>;
}
