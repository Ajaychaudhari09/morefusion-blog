import type { Metadata } from "next";
import { redirect } from "next/navigation";
import ArticleArchive from "@/components/blog/ArticleArchive";
import { getAllPostsAsync, archivePageNumber, archiveCanonical } from "@/lib/blog";

export async function generateMetadata({searchParams}: {searchParams: Promise<{page?: string}>}): Promise<Metadata> {
  const [{page}, posts] = await Promise.all([searchParams, getAllPostsAsync()]);
  const number = archivePageNumber(page, posts.length);
  return {
    title: number === 1 ? "The journal" : "The journal — Page " + number,
    description: "Reporting, guides, and essays on technology and digital culture." + (number > 1 ? " Browse page " + number + "." : ""),
    alternates: { canonical: archiveCanonical("/blog", number) },
  };
}

export default async function BlogArchive({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const [{ page }, posts] = await Promise.all([searchParams, getAllPostsAsync()]);
  const number = archivePageNumber(page, posts.length);
  if (page !== undefined && (number === 1 || page !== String(number))) redirect(number === 1 ? "/blog" : `/blog?page=${number}`);
  return <ArticleArchive posts={posts} categories={[...new Set(posts.map((post) => post.category))]} requestedPage={page} />;
}
