import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { createClient } from "@supabase/supabase-js";

const root = path.resolve("src/content/blog");
const slugify = (value) => value.trim().toLowerCase().replace(/['"]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
const paths = await readdir(root, { recursive: true });
const articles = [];
const keys = new Set();

for (const filename of paths.filter((name) => /\.mdx?$/.test(name)).sort()) {
  const { data, content } = matter(await readFile(path.join(root, filename), "utf8"));
  const parts = filename.split(path.sep);
  const category = slugify(parts.length > 1 ? parts[0] : "general");
  const sourceName = path.basename(filename).replace(/\.mdx?$/, "");
  const slug = slugify(typeof data.slug === "string" ? data.slug : sourceName);
  const key = `${category}/${slug}`;
  if (keys.has(key)) throw new Error(`Duplicate article route ${key}`);
  keys.add(key);

  const date = new Date(data.date);
  if (!Number.isFinite(date.getTime())) throw new Error(`Invalid publication date for ${filename}`);
  const title = typeof data.title === "string" ? data.title : sourceName.replaceAll("-", " ");
  const excerpt = typeof data.excerpt === "string" ? data.excerpt : typeof data.description === "string" ? data.description : "";
  if (!title.trim() || title.length > 180 || excerpt.length > 500 || !content.trim() || content.length > 250000) {
    throw new Error(`Article exceeds CMS field constraints: ${filename}`);
  }
  articles.push({
    category, slug, title, excerpt, body: content.trim(),
    cover_url: typeof data.image === "string" ? data.image : null,
    featured: Boolean(data.featured),
    tags: Array.isArray(data.tags) ? data.tags.filter((tag) => typeof tag === "string") : [],
    publish_at: date.toISOString(),
    legacy: true,
  });
}

if (!process.argv.includes("--apply")) {
  for (const key of keys) console.log(`/blog/${key}`);
  console.log(`${articles.length} articles validated. Use --apply to write to the configured project.`);
} else {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  const database = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
  const { error } = await database.from("cms_posts").upsert(articles, {
    onConflict: "category,slug",
    ignoreDuplicates: true,
  });
  if (error) throw new Error(`Import failed (${error.code}): ${error.message}`);
  console.log(`Processed ${articles.length} articles. Existing rows were preserved.`);
}
