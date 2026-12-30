"use client";
import { useActionState } from "react";
import type { Tool } from "@/lib/tools";
import { saveTool } from "./actions";

export default function ToolMetadataForm({ tool }: { tool: Tool }) {
  const [message, action, pending] = useActionState(saveTool, "");
  return <form action={action} className="studio-form">
    <input type="hidden" name="slug" value={tool.slug} />
    <label>Title<input name="title" defaultValue={tool.title} required maxLength={180} /></label>
    <label>Description<textarea name="description" defaultValue={tool.shortDescription} required maxLength={320} /></label>
    <label className="studio-checkbox"><input type="checkbox" name="featured" defaultChecked={tool.isTrending} /> Feature in directory</label>
    <button disabled={pending}>{pending ? "Saving…" : "Save metadata"}</button>
    {message && <p role="alert">{message}</p>}
  </form>;
}
