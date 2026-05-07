import Link from "next/link";
import { Icons } from "@/lib/icons";
import BlogCard from "@/components/blog/BlogCard";
import { getCategories, getPostsByCategorySlug, toSlug } from "@/lib/blog";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const categories = getCategories();
  return categories.map((category) => ({
    slug: toSlug(category),
  }));
}

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const categoryName = resolvedParams.slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const url = `https://morefusion.in/category/${resolvedParams.slug}`;

  return {
    title: `${categoryName} | Morefusion`,
    openGraph: {
      title: `${categoryName} | Morefusion`,
      description: `Explore our latest insights and articles in ${categoryName.toLowerCase()}`,
      url: url,
      siteName: "Morefusion",
      images: [
        {
          url: "https://morefusion.in/default-og-image.jpg", // Ensure you have a generic fallback image hosted here
          width: 1200,
          height: 630,
          alt: `${categoryName} Category on Morefusion`,
        }
      ],
      type: "website",
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const resolvedParams = await params;
  const posts = getPostsByCategorySlug(resolvedParams.slug);

  const categoryName = resolvedParams.slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <main className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glassmorphism text-primary font-bold mb-8 mx-auto max-w-max">
            <Icons.tag className="w-4 h-4" />
            <span>{categoryName}</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">
            {categoryName} <span className="text-gradient">Collection</span>
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Explore our latest insights and articles in {categoryName.toLowerCase()}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-24">
            <Icons.tag className="w-16 h-16 text-text-tertiary mx-auto mb-8 opacity-50" />
            <h2 className="text-3xl font-black mb-4">No posts yet</h2>
            <p className="text-xl text-text-secondary mb-12 max-w-md mx-auto">
              This category is empty. Check back later for new content.
            </p>
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 neumorphism px-8 py-4 font-bold rounded-2xl hover:text-primary transition-colors"
            >
              <Icons.arrowLeft className="w-4 h-4" />
              Browse All Categories
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
