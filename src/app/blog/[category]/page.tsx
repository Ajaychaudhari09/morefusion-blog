import ArticleArchive from "@/components/blog/ArticleArchive";
import { notFound, redirect } from "next/navigation";
import type { Metadata } from "next";

import { getCategories, getAllPostsAsync, toSlug, archivePageNumber, archiveCanonical } from "@/lib/blog";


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

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [resolvedParams, {page}, posts] = await Promise.all([params, searchParams, getAllPostsAsync()]);
  const count = posts.filter(post => toSlug(post.category) === resolvedParams.category).length;
  if (!count) notFound();
  const number = archivePageNumber(page, count);
  const categoryName = resolvedParams.category
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const url = archiveCanonical(`/blog/${resolvedParams.category}`, number);
  const labels: Record<string, {title:string; description:string}> = {
    film: {title:"Film and movie release news", description:"Upcoming Bollywood, Hollywood and Indian cinema releases, official date announcements and film storytelling."},
    drama: {title:"Web series and OTT release news", description:"Discover announced web series premieres, streaming releases, and guides to digital entertainment."},
    coding: {title:"Coding tutorials and developer guides", description:"Practical programming tutorials, browser tools, debugging examples and web development guides."},
    ai: {title:"AI tools and practical guides", description:"Understand AI software, local model workflows and useful technical guides."},
    news: {title:"Technology and digital culture news", description:"Verified announcements, software updates and useful technology news for readers in India."},
  };
  const label = labels[resolvedParams.category] ?? {title:categoryName,description:`Read useful guides and articles about ${categoryName}.`};
  const title = label.title + (number > 1 ? " — Page " + number : "");


  return {
    title,
    description: label.description + (number > 1 ? " Browse page " + number + "." : ""),
    alternates: { canonical: url },
    openGraph: {
      title,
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
  const number = archivePageNumber(page, matching.length);
  if (page !== undefined && (number === 1 || page !== String(number))) redirect(number === 1 ? `/blog/${category}` : `/blog/${category}?page=${number}`);
  return <ArticleArchive posts={matching} category={matching[0].category}
    categories={[...new Set(posts.map((post) => post.category))]} requestedPage={page} />;
}
