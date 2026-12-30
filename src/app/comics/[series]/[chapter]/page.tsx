import Link from "next/link";
import { notFound } from "next/navigation";
import { publicDatabase, sessionDatabase } from "@/lib/platform/supabase";
import styles from "../../comics.module.css";
import Reader from "./reader";

export default async function Chapter({ params }: { params: Promise<{ series: string; chapter: string }> }) {
  const { series, chapter } = await params;
  if (!/^[1-9]\d{0,8}$/.test(chapter)) notFound();
  const publicDb = publicDatabase();
  if (!publicDb) notFound();
  const [session, { data: collection, error: seriesError }] = await Promise.all([
    sessionDatabase(),
    publicDb.from("comic_series").select("id,title").eq("slug", series).maybeSingle(),
  ]);
  if (seriesError) throw new Error("Could not load the series");
  if (!collection) notFound();
  const database = session ?? publicDb;
  const { data: chapters, error } = await publicDb.from("comic_chapters").select("id,number,title,required_product_id").eq("series_id", collection.id).order("number");
  if (error) throw new Error("Could not load the chapter");
  const index = chapters.findIndex((row) => row.number === Number(chapter));
  if (index < 0) notFound();
  const current = chapters[index];
  // Keep page selection and URL signing on the same RLS-scoped client.
  const [{ data: rows, error: pagesError }, auth] = await Promise.all([
    database.from("comic_pages").select("object_name,position,width,height").eq("chapter_id", current.id).order("position"),
    session?.auth.getUser(),
  ]);
  if (pagesError) throw new Error("Could not load comic pages");
  const user = auth?.data.user;
  const names = rows.map((row) => row.object_name);
  const [{ data: signed, error: signingError }, progressResponse] = await Promise.all([
    names.length ? database.storage.from("chapters").createSignedUrls(names, 1800) : { data: [], error: null },
    user && rows.length ? database.from("reading_progress").select("position")
      .eq("user_id", user.id).eq("chapter_id", current.id).maybeSingle() : null,
  ]);
  if (signingError) throw new Error("Could not open comic pages");
  const urls = new Map((signed ?? []).map((item) => [item.path, item.signedUrl]));
  const pages = rows.map(({ object_name, position, width, height }) => ({ position, width, height, url: urls.get(object_name) ?? "" }));
  if (pages.some((page) => !page.url)) throw new Error("Some comic pages are unavailable");
  const previous = chapters[index - 1];
  const next = chapters[index + 1];
  return <main className="edition">
    <article className={styles.chapter}>
      <header className={styles.header}>
        <div>
          <Link className={styles.back} href={`/comics/${series}`}>← {collection.title}</Link>
          <p className={styles.kicker}>Chapter {current.number}</p>
          <h1 className={styles.chapterTitle}>{current.title}</h1>
        </div>
        {chapters.length > 1 && <details className={styles.switcher}>
          <summary>Choose a chapter</summary>
          <nav aria-label="Chapter selection">
            <ol className={styles.switchList}>{chapters.map((entry) => <li key={entry.id}>
              <Link prefetch={false} href={`/comics/${series}/${entry.number}`} aria-current={entry.id === current.id ? "page" : undefined}>
                Chapter {entry.number} · {entry.title}
              </Link>
            </li>)}</ol>
          </nav>
        </details>}
      </header>
      {pages.length ? <Reader id={current.id} signedIn={!!user} savedPosition={progressResponse?.data?.position} pages={pages} /> :
        current.required_product_id ? <div className={styles.state}>
          <strong>Premium chapter</strong>
          <p>This chapter requires a purchase. <Link href="/account">Sign in</Link> or <Link href="/store">browse the store</Link>.</p>
        </div> : <div className={styles.state}>Pages are currently unavailable.</div>}
      {(previous || next) && <nav aria-label="Chapter navigation" className={styles.chapterNav}>
        {previous && <Link prefetch={false} rel="prev" href={`/comics/${series}/${previous.number}`}>← Previous chapter</Link>}
        {next && <Link prefetch={false} rel="next" href={`/comics/${series}/${next.number}`}>Next chapter →</Link>}
      </nav>}
    </article>
  </main>;
}
