import Link from "next/link";
import type { Metadata } from "next";
import { publicDatabase } from "@/lib/platform/supabase";

export const metadata: Metadata = {
  title: "Digital Store",
  description: "Digital publications and creative resources from MoreFusion.",
  alternates: { canonical: "https://morefusion.in/store" },
};

export default async function Store() {
  const db = publicDatabase();
  const { data, error } = db ? await db.from("products").select("slug,title,description,price_paise").order("publish_at", { ascending: false }) : { data: [], error: null };
  return <main className="platform-page">
    <header><h1>Digital Store</h1><Link href="/account">Your purchase library</Link></header>
    {error ? <p role="alert">The catalog could not be loaded.</p> : !data?.length ? <p>No products are available yet.</p> :
      <ul className="platform-cards">{data.map((product) => <li key={product.slug}>
        <h2><Link href={`/store/${product.slug}`}>{product.title}</Link></h2>
        <p>{product.description}</p>
        <strong>{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(product.price_paise / 100)}</strong>
      </li>)}</ul>}
  </main>;
}
