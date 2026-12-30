"use client";

import { useActionState, useEffect, useState, type SubmitEvent } from "react";
import { changeRelease, saveCatalogEntry } from "./actions";

type Option = { id: string; title: string };
const naturalOrder = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });
type PageFile = { file: File; url: string };

export function CatalogForm({ kind, series, products }: { kind: "series" | "chapter" | "product"; series: Option[]; products: Option[] }) {
  const [message, action, pending] = useActionState(saveCatalogEntry, "");
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<PageFile[]>([]);
  useEffect(() => {
    const next = files.map((file) => ({ file, url: URL.createObjectURL(file) }));
    setPreviews(next);
    return () => next.forEach(({ url }) => URL.revokeObjectURL(url));
  }, [files]);

  function reorder(index: number, step: number) {
    setFiles((current) => {
      const next = [...current];
      [next[index], next[index + step]] = [next[index + step], next[index]];
      return next;
    });
  }

  function reviewOrder(event: SubmitEvent<HTMLFormElement>) {
    const input = event.currentTarget.elements.namedItem("pages");
    if (!(input instanceof HTMLInputElement)) return;
    const transfer = new DataTransfer();
    files.forEach((file) => transfer.items.add(file));
    input.files = transfer.files;
  }

  return <form action={action} onSubmit={reviewOrder} className="studio-form">
    <input type="hidden" name="kind" value={kind} />
    <label>Title<input name="title" required maxLength={180} /></label>
    {kind === "chapter" ? <>
      <label>Series<select name="series" required>{series.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
      <label>Chapter number<input type="number" name="number" min={1} max={999999999} required /></label>
      <label>Access<select name="product"><option value="">Free</option>{products.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
      <label>Comic pages (up to 8 MB combined)<input name="pages" type="file" accept="image/jpeg,image/png,image/webp,image/avif" multiple
        onChange={(event) => setFiles(Array.from(event.target.files ?? []).sort((a, b) => naturalOrder.compare(a.name, b.name)))} /></label>
      <label>Or choose a ZIP/CBZ archive<input type="file" name="archive" accept=".zip,.cbz" /></label>
      <p>Archives are saved as drafts for review before release.</p>
      {previews.length > 0 && <ol className="studio-page-order" aria-label="Preview and reorder pages">{previews.map(({ file, url }, index) => (
        <li key={url}><img src={url} alt={`Page ${index + 1}`} /><span>{file.name}</span>
          <button type="button" disabled={index === 0} onClick={() => reorder(index, -1)} aria-label={`Move page ${index + 1} up`}>↑</button>
          <button type="button" disabled={index === previews.length - 1} onClick={() => reorder(index, 1)} aria-label={`Move page ${index + 1} down`}>↓</button>
        </li>
      ))}</ol>}
    </> : <>
      <label>Slug<input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={120} /></label>
      <label>Description<textarea name="description" rows={4} maxLength={10000} /></label>
      {kind === "series" ? <>
        <label>Genre<input name="genre" required maxLength={70} /></label>
        <label>Cover<input name="cover" type="file" accept="image/jpeg,image/png,image/webp,image/avif" /></label>
      </> : <>
        <label>Price in paise<input name="price" type="number" min={100} max={50000000} required /></label>
        <label>Download file (up to 8 MB)<input name="file" type="file" required /></label>
      </>}
    </>}
    <label>Release<select name="release"><option value="draft">Draft</option><option value="now">Publish now</option></select></label>
    <button disabled={pending || (kind === "chapter" && !series.length)}>{pending ? "Saving…" : `Create ${kind}`}</button>
    {message && <p role="alert">{message}</p>}
  </form>;
}

export function ReleaseForm({ table, id }: { table: string; id: string }) {
  const [message, action, pending] = useActionState(changeRelease, "");
  return <form action={action} className="studio-form">
    <input type="hidden" name="table" value={table} />
    <input type="hidden" name="id" value={id} />
    <label>Change release<select required name="release" defaultValue=""><option value="" disabled>Choose a release state</option><option value="now">Publish now</option><option value="draft">Unpublish</option><option value="schedule">Schedule</option></select></label>
    <label>Scheduled date and time (UTC)<input name="schedule" type="datetime-local" /></label>
    <button disabled={pending}>Update release</button>
    {message && <p role="alert">{message}</p>}
  </form>;
}
