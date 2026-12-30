import { MetadataRoute } from "next";
import { getAllPostsAsync, toSlug } from "@/lib/blog";
import { TOOLS_REGISTRY } from "@/lib/tools";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPostsAsync();
  const baseUrl = "https://morefusion.in";

  // Blog post URLs
  const postUrls = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    ...(post.updatedAt || post.date ? {lastModified: new Date(post.updatedAt || post.date)} : {}),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Tool URLs — high priority (monetizable pages)
  const toolUrls = TOOLS_REGISTRY.map((tool) => ({
    url: `${baseUrl}/tools/${tool.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // Blog category URLs
  const categories = [...new Set(posts.map((post) => toSlug(post.category)))];
  const categoryUrls = categories.map((category) => {
    const slug = toSlug(category);
    return {
      url: `${baseUrl}/blog/${slug}`,
        changeFrequency: "weekly" as const,
      priority: 0.7,
    };
  });

  // Core static routes
  const staticRoutes = [
    { route: "", priority: 1.0, changeFrequency: "daily" as const },
    { route: "/blog", priority: 0.9, changeFrequency: "daily" as const },
    { route: "/tools", priority: 0.9, changeFrequency: "weekly" as const },
    { route: "/projects", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/cookie-policy", priority: 0.5, changeFrequency: "yearly" as const },
    { route: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/faq", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/terms", priority: 0.5, changeFrequency: "yearly" as const },
    { route: "/privacy", priority: 0.5, changeFrequency: "yearly" as const },
    { route: "/disclaimer", priority: 0.5, changeFrequency: "yearly" as const },
    { route: "/pdf-tools", priority: 0.8, changeFrequency: "weekly" as const },
    { route: "/pdf-tools/jpg-to-pdf", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/pdf-tools/pdf-to-jpg", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/pdf-tools/split-pdf", priority: 0.8, changeFrequency: "monthly" as const },
    { route: "/pdf-tools/merge-pdf", priority: 0.8, changeFrequency: "monthly" as const },
  ].map(({ route, priority, changeFrequency }) => ({
    url: `${baseUrl}${route}`,
    changeFrequency,
    priority,
  }));

  return [...staticRoutes, ...categoryUrls, ...postUrls, ...toolUrls];
}
