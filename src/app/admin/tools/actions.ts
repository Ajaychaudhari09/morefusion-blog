"use server";

import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { studioDatabase } from "@/lib/platform/supabase";
import { TOOLS_REGISTRY } from "@/lib/tools";

export async function saveTool(_: string, form: FormData) {
  const database = await studioDatabase();
  if (!database) return "An authorized Studio session with MFA is required.";
  const slug = String(form.get("slug") ?? "");
  const title = String(form.get("title") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  if (!TOOLS_REGISTRY.some((tool) => tool.slug === slug) || !title || title.length > 180 ||
      !description || description.length > 320) return "Check the title and description.";
  const { error } = await database.from("tool_metadata").upsert({
    slug, title, short_description: description, featured: form.get("featured") === "on",
  });
  if (error) return "Could not save the tool metadata.";
  updateTag("public-tools");
  revalidatePath("/tools");
  revalidatePath("/search");
  redirect("/admin/tools?saved=1");
}
