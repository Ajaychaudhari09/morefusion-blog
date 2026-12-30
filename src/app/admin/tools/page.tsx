import Link from "next/link";
import type { Metadata } from "next";
import { studioDatabase } from "@/lib/platform/supabase";
import { getToolDirectory } from "@/lib/platform/tool-metadata";
import ToolMetadataForm from "./form";
import "../studio.css";

export const metadata: Metadata = { title: "Studio Tool Directory", robots: { index: false, follow: false } };

export default async function ToolMetadata({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const database = await studioDatabase();
  if (!database) return <main className="studio"><h1>Tool directory</h1><Link href="/admin">Sign in to Studio</Link></main>;
  const [tools, { saved }] = await Promise.all([getToolDirectory(), searchParams]);
  return <main className="studio">
    <header className="studio-heading"><h1>Tool directory</h1><Link href="/admin">Studio</Link></header>
    {saved && <p role="status">Tool metadata saved.</p>}
    <section className="studio-revisions">{tools.map((tool) => <details key={tool.slug}>
      <summary>{tool.title}</summary><ToolMetadataForm tool={tool} />
    </details>)}</section>
  </main>;
}
