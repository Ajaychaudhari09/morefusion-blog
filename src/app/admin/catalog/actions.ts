"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { studioDatabase } from "@/lib/platform/supabase";
import { readChapterArchive } from "@/lib/platform/chapter-archive";
import { editorialImage } from "@/lib/platform/images";

const text = (form: FormData, name: string) => String(form.get(name) ?? "").trim();
const segment = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function saveCatalogEntry(_: string, form: FormData) {
  const db = await studioDatabase();
  if (!db) return "An authorized Studio session with MFA is required.";
  const kind = text(form, "kind");
  const title = text(form, "title");
  const slug = text(form, "slug");
  const description = text(form, "description");
  const release = text(form, "release");
  if (!title || title.length > 180 || description.length > 10000) return "Check the title and description.";
  const publishAt = release === "now" ? new Date().toISOString() : null;

  let previewId: string | undefined;
  try {
    if (kind === "series") {
      const genre = text(form, "genre");
      if (!genre || genre.length > 70 || !segment.test(slug) || slug.length > 120) return "Enter a valid genre and slug.";
      const file = form.get("cover");
      let cover = null;
      if (file instanceof File && file.size) {
        const { data } = await editorialImage(file);
        const name = `${crypto.randomUUID()}.webp`;
        const { error } = await db.storage.from("editorial").upload(name, data, { contentType: "image/webp" });
        if (error) throw error;
        cover = db.storage.from("editorial").getPublicUrl(name).data.publicUrl;
      }
      const { error } = await db.from("comic_series").insert({ title, slug, description, genre, cover_url: cover, publish_at: publishAt });
      if (error) throw error;
    } else if (kind === "chapter") {
      const number = Number(text(form, "number"));
      const seriesId = text(form, "series");
      const requiredProductId = text(form, "product") || null;
      const picked = form.getAll("pages").filter((value): value is File => value instanceof File && value.size > 0);
      const archive = form.get("archive");
      const hasArchive = archive instanceof File && archive.size > 0;
      if (hasArchive && picked.length) return "Choose image files or one ZIP/CBZ archive.";
      const files = hasArchive ? await readChapterArchive(archive) : picked;
      if (!Number.isSafeInteger(number) || number < 1 || number > 999999999 || files.length < 1 ||
          files.length > 60 || files.reduce((size, file) => size + file.size, 0) > 8 * 1024 * 1024) {
        return "Provide a chapter number and up to 60 images with a combined size under 8 MB.";
      }
      // The browser submits the reviewed page order.
      const { data: chapter, error } = await db.from("comic_chapters").insert({
        series_id: seriesId, number, title, required_product_id: requiredProductId,
      }).select("id").single();
      if (error) throw error;
      const pages = [];
      for (const [index, file] of files.entries()) {
        const { data, info } = await editorialImage(file);
        const original = `${chapter.id}/original/${index + 1}`;
        const pathname = `${chapter.id}/reader/${index + 1}.webp`;
        const { error: originalError } = await db.storage.from("chapters").upload(original, file);
        if (originalError) throw originalError;
        const { error: imageError } = await db.storage.from("chapters").upload(pathname, data, { contentType: "image/webp" });
        if (imageError) throw imageError;
        pages.push({ chapter_id: chapter.id, position: index + 1, object_name: pathname, width: info.width, height: info.height });
      }
      const { error: pagesError } = await db.from("comic_pages").insert(pages);
      if (pagesError) throw pagesError;
      if (hasArchive) previewId = chapter.id;
      if (publishAt && !hasArchive) {
        const { error } = await db.from("comic_chapters").update({ publish_at: publishAt }).eq("id", chapter.id);
        if (error) throw error;
      }
    } else if (kind === "product") {
      const paise = text(form, "price");
      const file = form.get("file");
      if (!segment.test(slug) || slug.length > 120 || !/^\d{1,8}$/.test(paise) ||
          Number(paise) < 100 || Number(paise) > 50000000 || !(file instanceof File) ||
          !file.size || file.size > 8 * 1024 * 1024) return "Enter a valid product slug, price in paise, and file up to 8 MB.";
      const { data: product, error } = await db.from("products").insert({
        title, slug, description, price_paise: Number(paise),
      }).select("id").single();
      if (error) throw error;
      const path = `${product.id}/${crypto.randomUUID()}`;
      const { error: uploadError } = await db.storage.from("products").upload(path, file, { contentType: "application/octet-stream" });
      if (uploadError) throw uploadError;
      const { error: fileError } = await db.from("product_files").insert({
        product_id: product.id, object_name: path, filename: file.name.replace(/[^a-zA-Z0-9._ -]/g, "_").slice(-180) || "download",
      });
      if (fileError) throw fileError;
      if (publishAt) {
        const { error } = await db.from("products").update({ publish_at: publishAt }).eq("id", product.id);
        if (error) throw error;
      }
    } else return "Choose a catalog entry type.";
  } catch {
    return "Could not finish saving. Check for an existing draft, then verify the files and try again.";
  }
  if (previewId) redirect(`/admin/catalog/preview/${previewId}`);
  revalidatePath("/comics", "layout");
  revalidatePath("/store", "layout");
  redirect("/admin/catalog?saved=1");
}

export async function changeRelease(_: string, form: FormData) {
  const db = await studioDatabase();
  if (!db) return "An authorized Studio session with MFA is required.";
  const table = text(form, "table");
  if (!["products", "comic_series", "comic_chapters"].includes(table)) return "Unknown entry type.";
  const id = text(form, "id");
  const intent = text(form, "release");
  const schedule = text(form, "schedule");
  const target = /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(schedule) ? Date.parse(schedule + "Z") : NaN;
  if (intent === "schedule" && !(target > Date.now())) return "Enter a future UTC date and time.";
  if (!["draft", "now", "schedule"].includes(intent)) return "Choose a release state.";
  if (intent !== "draft" && table !== "comic_series") {
    const assets = table === "products" ? ["product_files", "product_id"] : ["comic_pages", "chapter_id"];
    const { data, error } = await db.from(assets[0]).select("id").eq(assets[1], id).limit(1);
    if (error || !data.length) return "Upload the required files before publishing.";
  }
  const publish_at = intent === "draft" ? null : new Date(intent === "schedule" ? target : Date.now()).toISOString();
  const { data, error } = await db.from(table).update({ publish_at }).eq("id", id).select("id").maybeSingle();
  if (error || !data) return "Could not update the release.";
  revalidatePath("/comics", "layout");
  revalidatePath("/store", "layout");
  redirect("/admin/catalog?saved=1");
}
