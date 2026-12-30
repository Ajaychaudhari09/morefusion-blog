import { cache } from "react";
import { TOOLS_REGISTRY } from "@/lib/tools";
import { cachedPublicDatabase } from "./supabase";

export const getToolDirectory = cache(async () => {
  const database = cachedPublicDatabase("public-tools");
  if (!database) return TOOLS_REGISTRY;
  const { data, error } = await database.from("tool_metadata").select("slug,title,short_description,featured");
  if (error) {
    console.error("Tool metadata unavailable", error.code);
    return TOOLS_REGISTRY;
  }
  const metadata = new Map(data.map((row) => [row.slug, row]));
  return TOOLS_REGISTRY.map((tool) => {
    const row = metadata.get(tool.slug);
    return row ? { ...tool, title: row.title, shortDescription: row.short_description, isTrending: row.featured } : tool;
  });
});
