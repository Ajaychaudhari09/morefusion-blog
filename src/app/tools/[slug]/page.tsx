import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getToolBySlug, TOOLS_REGISTRY } from "@/lib/tools";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolRenderer from "@/components/tools/ToolRenderer";
import { getAllPosts } from "@/lib/blog";

interface ToolPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  if (process.env.NODE_ENV === "development") {
    return [];
  }
  return TOOLS_REGISTRY.map((tool) => ({
    slug: tool.slug,
  }));
}

export const dynamicParams = true;

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: "Tool Not Found",
    };
  }

  const cleanTitle = tool.seo.title
    .replace(/\s*[\|-]\s*MoreFusion$/i, "")
    .trim();

  const url = `https://morefusion.in/tools/${slug}`;

  return {
    title: cleanTitle,
    description: tool.seo.description,
    keywords: tool.seo.keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: tool.seo.title,
      description: tool.seo.description,
      url: url,
      type: "website",
      images: ["https://morefusion.in/logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: tool.seo.title,
      description: tool.seo.description,
      images: ["https://morefusion.in/logo.png"],
    },
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  // A utility can render independently of the editorial services.
  const allPosts = getAllPosts();
  const relatedPosts = allPosts.filter(post =>
    post.category.toLowerCase() === tool.category.toLowerCase() ||
    post.tags.some(tag => tool.tags.includes(tag))
  ).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": tool.title,
    "description": tool.description,
    "applicationCategory": ["developer", "formatter"].includes(tool.category) ? "DeveloperApplication" : ["calculator", "converter", "generator", "productivity", "writing"].includes(tool.category) ? "UtilitiesApplication" : "BusinessApplication",
    "operatingSystem": "All",
    "browserRequirements": "Requires JavaScript. Requires HTML5.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "featureList": tool.shortDescription,
    "publisher": {
      "@type": "Organization",
      "name": "MoreFusion",
      "logo": {
        "@type": "ImageObject",
        "url": "https://morefusion.in/logo.png"
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://morefusion.in"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Tools",
                "item": "https://morefusion.in/tools"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": tool.title,
                "item": `https://morefusion.in/tools/${slug}`
              }
            ]
          })
        }}
      />
      <ToolLayout tool={tool} relatedPosts={relatedPosts}>
        <ToolRenderer slug={slug} />
      </ToolLayout>
    </>
  );
}
