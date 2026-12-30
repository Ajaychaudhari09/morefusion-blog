import type { Metadata } from "next";
import ArticleArchive from "@/components/blog/ArticleArchive";
import { getAllPostsAsync } from "@/lib/blog";

export const metadata: Metadata = {
  title: "The journal",
  description: "Reporting, guides, and essays on technology and digital culture.",
  alternates: { canonical: "https://morefusion.in/blog" },
};

export default async function BlogArchive({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const [{ page }, posts] = await Promise.all([searchParams, getAllPostsAsync()]);
  return <ArticleArchive posts={posts} categories={[...new Set(posts.map((post) => post.category))]} requestedPage={page} />;
}
