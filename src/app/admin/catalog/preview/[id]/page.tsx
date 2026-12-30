import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { studioDatabase } from "@/lib/platform/supabase";
import { ReleaseForm } from "../../forms";
import "../../../studio.css";

export const metadata: Metadata = { title: "Chapter Preview", robots: { index: false, follow: false } };

export default async function PreviewChapter({ params }: { params: Promise<{ id: string }> }) {
  const database = await studioDatabase();
  if (!database) return <main className="studio"><h1>Chapter preview</h1><Link href="/admin">Sign in to Studio</Link></main>;
  const { id } = await params;
  const [chapter, pages] = await Promise.all([
    database.from("comic_chapters").select("id,title,number").eq("id", id).maybeSingle(),
    database.from("comic_pages").select("object_name,position,width,height").eq("chapter_id", id).order("position"),
  ]);
  if (!chapter.data) notFound();
  if (pages.error) throw new Error("Could not load the page list");
  const { data, error } = pages.data.length
    ? await database.storage.from("chapters").createSignedUrls(pages.data.map((page) => page.object_name), 1800)
    : { data: [], error: null };
  if (error || data?.some((page) => page.error)) throw new Error("Could not load the artwork");
  const urls = new Map((data ?? []).map((page) => [page.path, page.signedUrl]));
  return <main className="studio">
    <header className="studio-heading">
      <h1>Chapter {chapter.data.number} · {chapter.data.title}</h1><Link href="/admin/catalog">Catalog</Link>
    </header>
    {!pages.data.length ? <p>This draft has no pages.</p> : <>
      <ReleaseForm table="comic_chapters" id={id} />
      <div className="comic-panels">
        {pages.data.map((page) => <img key={page.position} width={page.width} height={page.height}
          src={urls.get(page.object_name) ?? undefined} alt={`Comic page ${page.position}`} loading="lazy" />)}
      </div>
    </>}
  </main>;
}
