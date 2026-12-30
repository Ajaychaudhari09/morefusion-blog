import { cache } from "react";
import { getPublishedArticles } from "./platform/posts";
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_PATH = path.join(process.cwd(), "src/content/blog");
const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

const localEditorialCovers: Record<string, string> = {
  "news/future-of-upi-2026": "/blog/upi-future-2026.png",
  "news/gujarat-space-hub-2026": "/blog/gujarat_space_hub_launch_facility_2026.png",
  "news/himalayan-glacier-crisis-2026": "/blog/himalayan_glacier_melt_2026_climate_audit.png",
  "news/mp-dairy-revolution-2026": "/blog/mp_dairy_revolution_tech_2026.png",
  "news/raghu-rai-tribute-2026": "/blog/raghu_rai_photographer_tribute_2026.png",
};

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  author?: string;
  date: string;
  category: string;
  tags: string[];
  featured: boolean;
  readingTime: number;
  content: string;
  image?: string;
  summary?: string[];
  updatedAt?: string;
  imageAlt?: string;
  seoTitle?: string;
  seoDescription?: string;
  format?: "markdown";
}

export function toSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function optimizeRemoteImageUrl(imageUrl: string): string | undefined {
  // Block absolute local file paths - they crash next/image
  if (
    imageUrl.startsWith('file:///') ||
    /^[A-Za-z]:\\/.test(imageUrl) ||
    imageUrl.startsWith('C:/') ||
    imageUrl.startsWith('/Users/')
  ) {
    return undefined;
  }

  if (/^\/blog\/[\w-]+\.png$/.test(imageUrl)) {
    const optimized = imageUrl.replace(/\.png$/, ".webp");
    if (fs.existsSync(path.join(process.cwd(), "public", optimized))) return optimized;
  }

  try {
    const url = new URL(imageUrl);

    if (url.hostname === "morefusion.in") {
      return `${url.pathname}${url.search}`;
    }

    // Unsplash: cap origin download size + enable compression/format.
    if (url.hostname === "images.unsplash.com" || url.hostname === "plus.unsplash.com") {
      if (!url.searchParams.has("auto")) url.searchParams.set("auto", "format");
      if (!url.searchParams.has("fit")) url.searchParams.set("fit", "crop");
      if (!url.searchParams.has("q")) url.searchParams.set("q", "70");
      if (!url.searchParams.has("w")) url.searchParams.set("w", "1200");
      return url.toString();
    }

    // Pexels commonly supports width + compression params.
    if (url.hostname === "images.pexels.com") {
      if (!url.searchParams.has("auto")) url.searchParams.set("auto", "compress");
      if (!url.searchParams.has("cs")) url.searchParams.set("cs", "tinysrgb");
      if (!url.searchParams.has("w")) url.searchParams.set("w", "1200");
      return url.toString();
    }

    return imageUrl;
  } catch {
    // Relative paths like /blog/image.png - pass through as-is
    return imageUrl;
  }
}


async function fetchFromStrapi(): Promise<Post[]> {
  if (!STRAPI_URL) return [];

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1500);

    const response = await fetch(`${STRAPI_URL}/api/blogs?populate=*`, {
      headers: STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {},
      next: { revalidate: 3600 },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) throw new Error("Strapi fetch failed");

    const { data } = await response.json();
    if (!Array.isArray(data)) return [];

    return data.map((item: any) => {
      // Strapi v5 is flat, v4 uses .attributes
      const attr = item.attributes || item;
      const category = attr.category || "General";

      // Handle image data structure in both v4 and v5
      let image = attr.image?.url || attr.image?.data?.attributes?.url;

      const optimizedImage = image
        ? optimizeRemoteImageUrl(image.startsWith("http") ? image : `${STRAPI_URL}${image}`)
        : undefined;

      return {
        slug: `${toSlug(category)}/${attr.slug || toSlug(attr.title)}`,
        title: attr.title,
        excerpt: attr.excerpt || "",
        date: attr.publishedAt || attr.createdAt || new Date().toISOString(),
        category: category,
        tags: attr.tags ? (Array.isArray(attr.tags) ? attr.tags : attr.tags.split(",").map((t: string) => t.trim())) : [],
        featured: !!attr.featured,
        readingTime: attr.readingTime || Math.ceil((attr.content || "").split(/\s+/).length / 200),
        content: typeof attr.content === "string" ? attr.content : "",
        format: "markdown" as const,
        image: optimizedImage,
      };
    });
  } catch (error) {
    console.error("Error fetching from Strapi:", error);
    return [];
  }
}

// Bind postsCache to globalThis to persist across HMR reloads in dev mode
const globalForBlog = globalThis as unknown as {
  postsCache: Post[] | null;
};

let postsCache: Post[] | null = globalForBlog.postsCache || null;

export function getAllPosts(): Post[] {
  // Return cached posts if available
  if (postsCache) {
    return postsCache;
  }

  // Synchronous local fetch
  const getFilesRecursively = (dir: string): string[] => {
    let results: string[] = [];
    if (!fs.existsSync(dir)) return [];

    const list = fs.readdirSync(dir);
    list.forEach((file) => {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);
      if (stat && stat.isDirectory()) {
        results = results.concat(getFilesRecursively(filePath));
      } else if (file.endsWith(".mdx") || file.endsWith(".md")) {
        results.push(filePath);
      }
    });
    return results;
  };

  const localPosts: Post[] = [];
  if (fs.existsSync(BLOG_PATH)) {
    const files = getFilesRecursively(BLOG_PATH);
    files.forEach((filePath) => {
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(fileContent);
      const relativePath = path.relative(BLOG_PATH, filePath).replace(/\\/g, "/");
      const pathSegments = relativePath.split("/");
      const dirCategory = pathSegments.length > 1 ? pathSegments[0].toLowerCase() : "general";
      const filename = pathSegments[pathSegments.length - 1].replace(/\.mdx?$/, "");
      const rawSlug = typeof data.slug === "string" ? data.slug : filename;
      const slug = `${toSlug(dirCategory)}/${toSlug(rawSlug)}`;

      const folderToCategoryMap: Record<string, string> = {
        ai: "AI",
        coding: "Coding",
        news: "News",
        drama: "Drama",
        film: "Film",
        general: "General",
        health: "Health",
        shopping: "Shopping"
      };
      const category = folderToCategoryMap[dirCategory] || dirCategory.charAt(0).toUpperCase() + dirCategory.slice(1);

      localPosts.push({
        slug,
        content,
        tags: Array.isArray(data.tags) ? data.tags : [],
        featured: Boolean(data.featured),
        readingTime: typeof data.readingTime === "number" ? data.readingTime : Math.ceil(content.split(/\s+/).length / 200),
        title: typeof data.title === "string" ? data.title : filename.replace(/-/g, " "),
        excerpt: typeof data.excerpt === "string" ? data.excerpt : typeof data.description === "string" ? data.description : "",
        author: typeof data.author === "string" ? data.author : undefined,
        seoTitle: typeof data.seoTitle === "string" ? data.seoTitle : undefined,
        seoDescription: typeof data.seoDescription === "string" ? data.seoDescription : undefined,
        imageAlt: typeof data.imageAlt === "string" ? data.imageAlt : undefined,
        date: typeof data.date === "string" ? data.date : new Date().toISOString(),
        category: category,
        image: optimizeRemoteImageUrl(localEditorialCovers[slug] ?? (typeof data.image === "string" ? data.image : "")) || undefined,
        summary: Array.isArray(data.summary) ? data.summary : undefined,
      } as Post);
    });
  }

  const sortedPosts = localPosts.sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));

  // Cache the results
  postsCache = sortedPosts;
  globalForBlog.postsCache = sortedPosts;

  return sortedPosts;
}

// Helper to clear cache if needed
export function clearPostsCache() {
  postsCache = null;
  globalForBlog.postsCache = null;
}

// Async version for Strapi + Local
export const getAllPostsAsync = cache(async (): Promise<Post[]> => {
  const [strapiPosts, cmsPosts] = await Promise.all([fetchFromStrapi(), getPublishedArticles()]);
  const localPosts = getAllPosts();

  const localBySlug = new Map(localPosts.map((post) => [post.slug, post]));
  const managedPosts = cmsPosts.map((post) => {
    const original = localBySlug.get(post.slug);
    if (!original) return post;
    return {
      ...post,
      summary: original.summary,
      image: post.image === original.image ? original.image :
        post.image ? optimizeRemoteImageUrl(post.image) : undefined,
      content: post.content.trim() === original.content.trim() ? original.content : post.content,
      format: post.content.trim() === original.content.trim() ? original.format : post.format,
    };
  });
  const allPosts = [...strapiPosts, ...localPosts, ...managedPosts];
  const uniquePosts = Array.from(new Map(allPosts.map((post) => [post.slug, post])).values());

  return uniquePosts.sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));
});

export function getPostBySlug(slug: string): Post | null {
  const posts = getAllPosts();
  const normalizedSlug = slug.toLowerCase();
  return posts.find((post) => post.slug.toLowerCase() === normalizedSlug) || null;
}

export async function getPostBySlugAsync(slug: string): Promise<Post | null> {
  const posts = await getAllPostsAsync();
  const normalizedSlug = slug.toLowerCase();
  return posts.find((post) => post.slug.toLowerCase() === normalizedSlug) || null;
}

export function getCategories(): string[] {
  const posts = getAllPosts();
  const categories = posts.map((post) => post.category);
  return Array.from(new Set(categories));
}

export function getPostsByCategory(category: string): Post[] {
  const categoryLower = category.toLowerCase();
  return getAllPosts().filter((post) => post.category.toLowerCase() === categoryLower);
}

export function getPostsByCategorySlug(categorySlug: string): Post[] {
  const slugLower = categorySlug.toLowerCase();
  return getAllPosts().filter((post) => toSlug(post.category).toLowerCase() === slugLower);
}

// Keep navigation and metadata on the same 9-item archive page.
export const ARCHIVE_PAGE_SIZE = 9;
export function archivePageNumber(requestedPage: string | string[] | undefined, count: number) {
  const value = typeof requestedPage === "string" && /^\d+$/.test(requestedPage) ? Number(requestedPage) : 1;
  return Number.isSafeInteger(value) ? Math.max(1, Math.min(Math.max(1, Math.ceil(count / ARCHIVE_PAGE_SIZE)), value)) : 1;
}
export function archiveCanonical(path: string, page: number) {
  return "https://morefusion.in" + path + (page > 1 ? "?page=" + page : "");
}

/** Use raster derivatives of our SVG illustrations for social preview clients. */
export function getArticleSocialImage(image?: string): string {
  if (!image) return "https://morefusion.in/logo.png";
  if (/^\/blog\/[a-zA-Z0-9_-]+\.svg$/.test(image)) {
    const jpg = image.replace(/\.svg$/, ".jpg");
    return fs.existsSync(path.join(process.cwd(),"public",jpg)) ? "https://morefusion.in" + jpg : "https://morefusion.in/logo.png";
  }
  if (/\.svg(?:\?|$)/i.test(image)) return "https://morefusion.in/logo.png";
  return image.startsWith("/") ? "https://morefusion.in" + image : image;
}
