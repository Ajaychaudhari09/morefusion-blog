import ArticleArchive from "@/components/blog/ArticleArchive";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getCategories, getAllPostsAsync, toSlug } from "@/lib/blog";


export const dynamicParams = true;

export async function generateStaticParams() {
  if (process.env.NODE_ENV === "development") {
    return [];
  }
  const categories = getCategories();
  return categories.map((category) => ({ category: toSlug(category) }));
}

interface Props {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const categoryName = resolvedParams.category
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const url = `https://morefusion.in/blog/${resolvedParams.category}`;

  return {
    title: `${categoryName} | MoreFusion Blog`,
    description: `Discover the latest insights, trends, and tutorials about ${categoryName} on MoreFusion.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${categoryName} | MoreFusion Blog`,
      url,
      siteName: "MoreFusion",
      type: "website",
    },
  };
}


export default async function BlogCategoryPage({ params, searchParams }: Props) {
  const [{ category }, { page }, posts] = await Promise.all([params, searchParams, getAllPostsAsync()]);
  const matching = posts.filter((post) => toSlug(post.category) === category);
  if (!matching.length) notFound();
  return <ArticleArchive posts={matching} category={matching[0].category}
    categories={[...new Set(posts.map((post) => post.category))]} requestedPage={page} />;
}
