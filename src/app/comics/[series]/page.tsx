import Link from "next/link";
import { notFound } from "next/navigation";
import Bookmark from "../bookmark";
import styles from "../comics.module.css";
import { publicDatabase, sessionDatabase } from "@/lib/platform/supabase";

export default async function Series({ params }: { params: Promise<{ series: string }> }) {
  const { series: slug } = await params;
  const database = publicDatabase();
  if (!database) notFound();
  const { data: series, error } = await database.from("comic_series").select("*").eq("slug", slug).maybeSingle();
  if (error) throw new Error("Could not load the series");
  if (!series) notFound();
  const chaptersQuery = database.from("comic_chapters")
    .select("id,number,title,required_product_id").eq("series_id", series.id).order("number");
  const [session, { data: chapters, error: chaptersError }] = await Promise.all([sessionDatabase(), chaptersQuery]);
  const { data: { user } } = session ? await session.auth.getUser() : { data: { user: null } };
  const bookmark = user ? await session!.from("comic_bookmarks").select("series_id")
    .eq("user_id", user.id).eq("series_id", series.id).maybeSingle() : null;
  const first = chapters?.[0];
  return <main className="edition">
    <article className={styles.series}>
      <Link className={styles.back} href="/comics">← MoreFusion Comics</Link>
      <header className={styles.seriesHero}>
        {series.cover_url && <img className={styles.cover} src={series.cover_url} alt="" width={216} height={324} decoding="async" />}
        <div>
          <p className={styles.kicker}>{series.genre || "Original series"}</p>
          <h1>{series.title}</h1>
          {series.description && <p className={styles.description}>{series.description}</p>}
          {first && <Link className={`${styles.button} ${styles.primary}`} prefetch={false} href={`/comics/${slug}/${first.number}`}>Start reading</Link>}
        </div>
      </header>
      {user ? <Bookmark slug={slug} saved={!!bookmark?.data} /> : <Link className={styles.back} href="/account">Sign in to bookmark this series</Link>}
      <h2 className={styles.sectionTitle}>Chapters</h2>
      {chaptersError ? <p className={styles.state} role="alert">Chapters could not be loaded.</p> :
        !chapters?.length ? <p className={styles.state}>No chapters have been released.</p> :
        <ol className={styles.list}>{chapters.map((chapter) => <li key={chapter.id}>
          <Link href={`/comics/${slug}/${chapter.number}`} prefetch={false} className={styles.episode}>
            <span className={styles.number}>#{String(chapter.number).padStart(2, "0")}</span>
            <span>{chapter.title}</span>
            <span className={styles.access}>{chapter.required_product_id ? "Premium" : "Free"} <span aria-hidden="true">→</span></span>
          </Link>
        </li>)}</ol>}
    </article>
  </main>;
}
