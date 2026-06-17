import { MetadataRoute } from "next";
import { getAllPosts, getCategories, toSlug } from "@/lib/blog";
import { TOOLS_REGISTRY } from "@/lib/tools";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const baseUrl = "https://morefusion.in";
  const now = new Date();

  // Blog post URLs
  const postUrls = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Tool URLs — high priority (monetizable pages)
  const toolUrls = TOOLS_REGISTRY.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // Blog category URLs
  const categories = getCategories();
  const categoryUrls = categories.map((category) => {
    const slug = toSlug(category);
    return {
      url: `${baseUrl}/blog/${slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    };
  });

  // Core static routes
  const staticRoutes = [
    { route: "", priority: 1.0, changeFrequency: "daily" as const },
    { route: "/blog", priority: 0.9, changeFrequency: "daily" as const },
    { route: "/tools", priority: 0.9, changeFrequency: "weekly" as const },
    { route: "/search", priority: 0.7, changeFrequency: "weekly" as const },
    { route: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/faq", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/terms", priority: 0.5, changeFrequency: "yearly" as const },
    { route: "/privacy", priority: 0.5, changeFrequency: "yearly" as const },
    { route: "/disclaimer", priority: 0.5, changeFrequency: "yearly" as const },
    { route: "/pdf-tools", priority: 0.8, changeFrequency: "weekly" as const },
    { route: "/pdf-tools/jpg-to-pdf", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/pdf-tools/pdf-to-jpg", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/pdf-tools/merge-pdf", priority: 0.8, changeFrequency: "monthly" as const },
  ].map(({ route, priority, changeFrequency }) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  return [...staticRoutes, ...categoryUrls, ...postUrls, ...toolUrls];
}
