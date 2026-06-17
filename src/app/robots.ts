import { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Allow all well-behaved crawlers
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      // Explicitly allow Google AI agents for GEO (Generative Engine Optimization)
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      // Allow GPTBot (ChatGPT) — GEO reach
      {
        userAgent: "GPTBot",
        allow: "/",
      },
      // Allow Claude (Anthropic) — GEO reach
      {
        userAgent: "ClaudeBot",
        allow: "/",
      },
      // Allow Gemini / Google Bard
      {
        userAgent: "Google-Extended",
        allow: "/",
      },
      // Allow Perplexity
      {
        userAgent: "PerplexityBot",
        allow: "/",
      },
      // Allow Bing AI
      {
        userAgent: "Bingbot",
        allow: "/",
      },
      // Allow Meta AI
      {
        userAgent: "FacebookBot",
        allow: "/",
      },
    ],
    sitemap: "https://morefusion.in/sitemap.xml",
    host: "https://morefusion.in",
  };
}
