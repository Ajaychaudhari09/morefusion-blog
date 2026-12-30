"use server";
import { revalidatePath } from "next/cache";
import { sessionDatabase } from "@/lib/platform/supabase";

export async function updateBookmark(_: string, form: FormData) {
  const database = await sessionDatabase();
  if (!database) return "Sign in to save a series.";
  const { data: { user } } = await database.auth.getUser();
  if (!user) return "Sign in to save a series.";
  const slug = String(form.get("series") ?? "");
  const { data: series } = await database.from("comic_series").select("id").eq("slug", slug).maybeSingle();
  if (!series) return "This series is unavailable.";
  const remove = form.get("intent") === "remove";
  const update = remove
    ? database.from("comic_bookmarks").delete().eq("series_id", series.id).eq("user_id", user.id)
    : database.from("comic_bookmarks").upsert({ user_id: user.id, series_id: series.id }, { ignoreDuplicates: true });
  if ((await update).error) return "Could not update this bookmark.";
  revalidatePath(`/comics/${slug}`);
  revalidatePath("/account");
  return remove ? "Bookmark removed." : "Series bookmarked.";
}

export async function recordReading(chapter: string, position: number) {
  if (!Number.isSafeInteger(position) || position < 1 || position > 1000) return false;
  const database = await sessionDatabase();
  if (!database) return false;
  const { data: { user } } = await database.auth.getUser();
  if (!user) return false;
  const { error } = await database.from("reading_progress").upsert({
    user_id: user.id, chapter_id: chapter, position, updated_at: new Date().toISOString(),
  });
  return !error;
}
