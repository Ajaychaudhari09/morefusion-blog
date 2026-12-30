import type { Metadata } from "next";
import Link from "next/link";
import { sessionDatabase } from "@/lib/platform/supabase";
import type { ArticleRow } from "@/lib/platform/posts";
import { ArticleForm, FactorForm, SignInForm } from "./forms";
import { signOut } from "./actions";
import "./studio.css";

export const metadata: Metadata = { title: "MoreFusion Studio", robots: { index: false, follow: false } };

export default async function Studio({ searchParams }: { searchParams: Promise<{ article?: string; saved?: string }> }) {
  const database = await sessionDatabase();
  const { data: { user } } = database ? await database.auth.getUser() : { data: { user: null } };
  const assurance = user ? (await database!.auth.mfa.getAuthenticatorAssuranceLevel()).data : null;
  const admin = assurance?.currentLevel === "aal2" && (await database!.rpc("is_studio_admin")).data === true;
  const factors = user && assurance?.currentLevel === "aal1"
    ? (await database!.auth.mfa.listFactors()).data?.totp.map((factor) => ({
        id: factor.id, label: factor.friendly_name || "Authenticator",
      })) ?? []
    : [];
  const { article: articleId, saved } = await searchParams;
  let articles: ArticleRow[] = [];
  let article: ArticleRow | undefined;
  let revisions: { id: number; saved_at: string; snapshot: ArticleRow }[] = [];
  let loadError = false;
  if (admin) {
    const [index, selected, history] = await Promise.all([
      database!.from("cms_posts").select("*").order("updated_at", { ascending: false }).limit(100),
      articleId ? database!.from("cms_posts").select("*").eq("id", articleId).maybeSingle() : null,
      articleId ? database!.from("cms_revisions").select("id,saved_at,snapshot").eq("post_id", articleId).order("id", { ascending: false }).limit(20) : null,
    ]);
    articles = index.data ?? [];
    article = selected?.data ?? undefined;
    revisions = history?.data ?? [];
    loadError = !!(index.error || selected?.error || history?.error || (articleId && !article));
  }
  return <main className="studio">
    <header className="studio-heading">
      <div><p className="edition-kicker">MoreFusion · Workspace</p><h1>Editorial Studio</h1></div>
      {user && <form action={signOut}><button>Sign out</button></form>}
    </header>
    {!database ? <p>Connect a Supabase project to use Studio.</p> :
      !user ? <SignInForm /> :
      assurance?.currentLevel === "aal1" ? <FactorForm factors={factors} /> :
      !admin ? <p>Your account does not have Studio access.</p> :
      <>
        {saved === "1" && article && <p role="status">Article saved.</p>}
        {loadError && <p role="alert">Some article data could not be loaded.</p>}
        <div className="studio-grid">
          <aside aria-label="Articles">
            <p><Link href="/admin/catalog">Comics and products</Link></p>
            <p><Link href="/admin/tools">Tool directory</Link></p>
            <p><Link href="/admin/activity">Activity and inbox</Link></p>
            <Link href="/admin">New article</Link>
            <ul>{articles.map((post) => <li key={post.id}>
              <Link href={`/admin?article=${post.id}`} aria-current={articleId === post.id ? "page" : undefined}>{post.title}</Link>
              <small>{!post.publish_at ? "Draft" : Date.parse(post.publish_at) > Date.now() ? "Scheduled" : "Published"}</small>
            </li>)}</ul>
          </aside>
          <section>
            <h2>{article ? "Edit article" : "New article"}</h2>
            {articleId && !article ? <p>Choose an article from the list.</p> : <ArticleForm key={article?.updated_at ?? "new"} article={article} />}
            {revisions.length > 0 && <section className="studio-revisions">
              <h2>Revision history</h2>
              {revisions.map((revision) => <details key={revision.id}>
                <summary>{new Date(revision.saved_at).toISOString().replace("T", " ").slice(0,16)} UTC · {revision.snapshot.title}</summary>
                <pre>{revision.snapshot.body}</pre>
              </details>)}
            </section>}
          </section>
        </div>
      </>}
  </main>;
}
