import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getToolBySlug, TOOLS_REGISTRY } from "@/lib/tools";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolRenderer from "@/components/tools/ToolRenderer";
import { getAllPosts } from "@/lib/blog";

interface ToolPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return TOOLS_REGISTRY.map((tool) => ({
    slug: tool.slug,
  }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {
      title: "Tool Not Found",
    };
  }

  const url = `https://morefusion.in/tools/${slug}`;

  return {
    title: tool.seo.title,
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
    },
    twitter: {
      card: "summary_large_image",
      title: tool.seo.title,
      description: tool.seo.description,
    },
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  // Fetch related posts based on tool category or tags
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
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "All",
    "browserRequirements": "Requires JavaScript. Requires HTML5.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "features": tool.shortDescription,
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ToolLayout tool={tool as any} relatedPosts={relatedPosts}>
        <ToolRenderer slug={slug} />
      </ToolLayout>
    </>
  );
}
