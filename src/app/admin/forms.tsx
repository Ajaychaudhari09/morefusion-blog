"use client";

import { useActionState, useState } from "react";
import ArticleEditor from "./editor";
import ArticleMarkdown from "@/components/platform/ArticleMarkdown";
import type { ArticleRow } from "@/lib/platform/posts";
import { enrollFactor, saveArticle, signIn, verifyFactor } from "./actions";

export function SignInForm() {
  const [message, action, pending] = useActionState(signIn, "");
  return <form action={action} className="studio-form">
    <label>Email<input type="email" name="email" autoComplete="username" required /></label>
    <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
    <button disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    {message && <p role="alert">{message}</p>}
  </form>;
}

export function FactorForm({ factors }: { factors: { id: string; label: string }[] }) {
  const [factor, setFactor] = useState<{ id: string; secret: string }>();
  const [enrollError, setEnrollError] = useState("");
  const [message, action, pending] = useActionState(verifyFactor, "");
  return <form action={action} className="studio-form">
    {factor && <p>Enter this setup key in your authenticator app <code>{factor.secret}</code></p>}
    {factor || factors.length ? <>
      {factor ? <input type="hidden" name="factor" value={factor.id} /> :
        <label>Authenticator<select name="factor">{factors.map(({ id, label }) =>
          <option key={id} value={id}>{label}</option>)}</select></label>}
      <label>Six-digit code<input name="code" inputMode="numeric" autoComplete="one-time-code" required pattern="[0-9]{6}" /></label>
      <button disabled={pending}>Verify code</button>
    </> : <button type="button" onClick={async () => {
      const result = await enrollFactor();
      if (result.id && result.secret) setFactor({ id: result.id, secret: result.secret });
      else setEnrollError(result.error ?? "Setup failed.");
    }}>Set up authenticator</button>}
    {(message || enrollError) && <p role="alert">{message || enrollError}</p>}
  </form>;
}

export function ArticleForm({ article }: { article?: ArticleRow }) {
  const [message, action, pending] = useActionState(saveArticle, "");
  const [body, setBody] = useState(article?.body ?? "");
  const [preview, setPreview] = useState(false);
  const scheduled = !!article?.publish_at && Date.parse(article.publish_at) > Date.now();
  return <form action={action} className="studio-form">
    <input type="hidden" name="id" value={article?.id ?? ""} />
    <input type="hidden" name="updated_at" value={article?.updated_at ?? ""} />
    <label>Title<input name="title" defaultValue={article?.title} required maxLength={180} /></label>
    <div className="studio-fields">
      <label>Category slug<input name="category" defaultValue={article?.category} required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={80} readOnly={!!article} /></label>
      <label>Article slug<input name="slug" defaultValue={article?.slug} required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={180} readOnly={!!article} /></label>
    </div>
    <label>Excerpt<textarea name="excerpt" defaultValue={article?.excerpt} maxLength={500} rows={2} /></label>
    <ArticleEditor body={body} onChange={setBody} draftKey={`morefusion:article:${article?.id ?? "new"}:${article?.updated_at ?? "draft"}`} />
    <button type="button" aria-expanded={preview} onClick={() => setPreview(!preview)}>{preview ? "Hide preview" : "Preview article"}</button>
    {preview && <section className="studio-preview" aria-label="Article preview"><ArticleMarkdown source={body} /></section>}
    <label>Cover image<input name="cover" type="file" accept="image/jpeg,image/png,image/webp,image/avif" /></label>
    <label>Cover alt text<input name="cover_alt" defaultValue={article?.cover_alt} maxLength={300} /></label>
    <label>SEO title<input name="seo_title" defaultValue={article?.seo_title} maxLength={180} /></label>
    <label>SEO description<textarea name="seo_description" defaultValue={article?.seo_description} maxLength={320} rows={2} /></label>
    <label className="studio-checkbox"><input type="checkbox" name="featured" defaultChecked={article?.featured} /> Featured article</label>
    <div className="studio-fields">
      <label>Publication<select name="intent" defaultValue={scheduled ? "schedule" : article?.publish_at ? "publish" : "draft"}>
        {!article?.legacy && <option value="draft">{article?.publish_at ? "Unpublish and save as draft" : "Save as draft"}</option>}
        <option value="publish">Publish now</option>
        {!article?.legacy && <option value="schedule">Schedule</option>}
      </select></label>
      <label>Scheduled date and time (UTC)<input type="datetime-local" name="schedule" defaultValue={scheduled ? new Date(article!.publish_at!).toISOString().slice(0, 16) : undefined} /></label>
    </div>
    <button disabled={pending}>{pending ? "Saving…" : "Save article"}</button>
    {message && <p role="alert">{message}</p>}
  </form>;
}
