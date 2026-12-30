"use server";

import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { getPostBySlug } from "@/lib/blog";
import { editorialImage } from "@/lib/platform/images";
import { sessionDatabase, studioDatabase } from "@/lib/platform/supabase";

function field(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function signIn(_: string, form: FormData) {
  const database = await sessionDatabase();
  if (!database) return "Studio authentication is unavailable.";
  const { error } = await database.auth.signInWithPassword({
    email: field(form, "email"),
    password: String(form.get("password") ?? ""),
  });
  if (error) return "Sign-in failed. Check your credentials and try again.";
  redirect("/admin");
}

export async function signOut() {
  const database = await sessionDatabase();
  await database?.auth.signOut();
  redirect("/admin");
}

export async function enrollFactor() {
  const database = await sessionDatabase();
  if (!database) return { error: "Studio authentication is unavailable." };
  const { data, error } = await database.auth.mfa.enroll({ factorType: "totp", issuer: "MoreFusion" });
  if (error || !data) return { error: "Could not start setup. Try again." };
  return { id: data.id, secret: data.totp.secret };
}

export async function verifyFactor(_: string, form: FormData) {
  const database = await sessionDatabase();
  if (!database) return "Studio authentication is unavailable.";
  const code = field(form, "code");
  if (!/^\d{6}$/.test(code)) return "Enter the six-digit authenticator code.";
  const { error } = await database.auth.mfa.challengeAndVerify({ factorId: field(form, "factor"), code });
  if (error) return "That code could not be verified. Try a fresh code.";
  redirect("/admin");
}

export async function saveArticle(_: string, form: FormData) {
  const database = await studioDatabase();
  if (!database) return "An authorized Studio session with MFA is required.";

  const id = field(form, "id");
  const category = field(form, "category");
  const slug = field(form, "slug");
  const title = field(form, "title");
  const body = field(form, "body");
  const excerpt = field(form, "excerpt");
  const coverAlt = field(form, "cover_alt");
  const seoTitle = field(form, "seo_title");
  const seoDescription = field(form, "seo_description");
  const segment = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  if (!segment.test(category) || !segment.test(slug) || category.length > 80 || slug.length > 180) {
    return "Use lowercase words separated by hyphens for the category and slug.";
  }
  if (!id && getPostBySlug(`${category}/${slug}`)) return "That URL belongs to an existing bundled article.";
  if (!title || title.length > 180 || !body || body.length > 250000 || excerpt.length > 500 ||
      coverAlt.length > 300 || seoTitle.length > 180 || seoDescription.length > 320) {
    return "Check the required fields and their character limits.";
  }

  const intent = field(form, "intent");
  if (!["draft", "publish", "schedule"].includes(intent)) return "Choose a publication state.";
  const schedule = field(form, "schedule");
  const scheduledAt = /^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(schedule) ? Date.parse(schedule + "Z") : NaN;
  if (intent === "schedule" && !(scheduledAt > Date.now())) return "Enter a future UTC date and time.";

  let current = null;
  if (id) {
    const { data, error } = await database.from("cms_posts").select("cover_url,publish_at,updated_at,legacy")
      .eq("id", id).single();
    if (error || data.updated_at !== field(form, "updated_at")) return "This article changed. Reopen it before saving.";
    if (data.legacy && intent !== "publish") return "Imported articles retain their publication date and URL.";
    current = data;
  }

  let cover = current?.cover_url ?? null;
  const upload = form.get("cover");
  if (upload instanceof File && upload.size) {
    const path = `${crypto.randomUUID()}.webp`;
    try {
      const { data } = await editorialImage(upload);
      const { error } = await database.storage.from("editorial").upload(path, data, { contentType: "image/webp" });
      if (error) return "The cover upload failed. Try again.";
    } catch {
      return "Choose a valid JPG, PNG, WebP, or AVIF image up to 8 MB.";
    }
    cover = database.storage.from("editorial").getPublicUrl(path).data.publicUrl;
  }

  const publishAt = intent === "schedule" ? new Date(scheduledAt).toISOString()
    : intent === "publish" ? (current?.publish_at && Date.parse(current.publish_at) <= Date.now()
        ? current.publish_at : new Date().toISOString()) : null;
  const values = {
    category, slug, title, excerpt, body, cover_alt: coverAlt, cover_url: cover,
    seo_title: seoTitle, seo_description: seoDescription, publish_at: publishAt,
    featured: form.get("featured") === "on",
  };
  const query = id
    ? database.from("cms_posts").update(values).eq("id", id).eq("updated_at", current!.updated_at)
    : database.from("cms_posts").insert(values);
  const { data, error } = await query.select("id").maybeSingle();
  if (error?.code === "23505") return "An article already uses that category and slug.";
  if (error || !data) return "The article could not be saved. Reopen it and try again.";

  updateTag("public-articles");
  for (const path of ["/", "/blog", "/search", "/sitemap.xml", `/blog/${category}`, `/blog/${category}/${slug}`]) {
    revalidatePath(path);
  }
  redirect(`/admin?article=${data.id}&saved=1`);
}

export async function uploadArticleImage(form: FormData) {
  const database = await studioDatabase();
  const file = form.get("image");
  if (!database || !(file instanceof File)) return { error: "Choose an image in Studio." };
  try {
    const { data } = await editorialImage(file);
    const path = `${crypto.randomUUID()}.webp`;
    const { error } = await database.storage.from("editorial").upload(path, data, { contentType: "image/webp" });
    if (!error) return { url: database.storage.from("editorial").getPublicUrl(path).data.publicUrl };
  } catch {
    return { error: "Choose a valid image under 8 MB." };
  }
  return { error: "The image upload failed." };
}
