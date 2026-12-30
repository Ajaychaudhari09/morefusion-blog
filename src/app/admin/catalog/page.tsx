import Link from "next/link";
import type { Metadata } from "next";
import { studioDatabase } from "@/lib/platform/supabase";
import { CatalogForm, ReleaseForm } from "./forms";
import "../studio.css";

export const metadata: Metadata = { title: "Studio Catalog", robots: { index: false, follow: false } };

export default async function Catalog({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const db = await studioDatabase();
  if (!db) return <main className="studio"><h1>Catalog</h1><Link href="/admin">Sign in to Studio</Link></main>;
  const tables = ["comic_series", "comic_chapters", "products"] as const;
  const results = await Promise.all(tables.map((table) => db.from(table).select("id,title,publish_at").order("title").limit(100)));
  const [series, chapters, products] = results.map(({ data }) => data ?? []);
  const { saved } = await searchParams;
  return <main className="studio">
    <header className="studio-heading"><h1>Catalog</h1><Link href="/admin">Articles and revisions</Link></header>
    {saved && <p role="status">Catalog saved.</p>}
    {results.some((result) => result.error) && <p role="alert">Some catalog data could not be loaded.</p>}
    {(["series", "chapter", "product"] as const).map((kind, index) => <section key={kind} className="studio-revisions">
      <h2>{["Comic series", "Comic chapters", "Digital products"][index]}</h2>
      <details><summary>Create {kind}</summary><CatalogForm kind={kind} series={series} products={products} /></details>
      {[series, chapters, products][index].map((item) => <details key={item.id}>
        <summary>{item.title} · {!item.publish_at ? "Draft" : Date.parse(item.publish_at) > Date.now() ? "Scheduled" : "Published"}</summary>
        {kind === "chapter" && <p><Link href={`/admin/catalog/preview/${item.id}`}>Preview chapter</Link></p>}
        <ReleaseForm table={tables[index]} id={item.id} />
      </details>)}
    </section>)}
  </main>;
}
