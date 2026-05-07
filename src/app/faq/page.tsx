import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  alternates: { canonical: "https://morefusion.in/faq" },
};

export default function FaqPage() {
  return (
    <main className="container mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-3xl font-bold">Help and FAQ</h1>
      <p className="mt-4 text-muted-foreground">
        Common questions about tools, blog content, and account usage.
      </p>
    </main>
  );
}

