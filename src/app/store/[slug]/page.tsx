import { cache } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { publicDatabase } from "@/lib/platform/supabase";
import { razorpayAvailable } from "@/lib/platform/razorpay";
import Purchase from "../purchase";

const productBySlug = cache(async (slug: string) => {
  const database = publicDatabase();
  if (!database) return null;
  const { data, error } = await database.from("products").select("id,slug,title,description,price_paise").eq("slug", slug).maybeSingle();
  if (error) throw new Error("Could not load the product");
  return data;
});

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await productBySlug((await params).slug);
  if (!product) notFound();
  return { title: product.title, description: product.description, alternates: { canonical: `https://morefusion.in/store/${product.slug}` } };
}

export default async function Product({ params }: Props) {
  const product = await productBySlug((await params).slug);
  if (!product) notFound();
  return <main className="platform-page">
    <Link href="/store">Digital Store</Link>
    <h1>{product.title}</h1>
    <p>{product.description}</p>
    <p><strong>{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(product.price_paise / 100)}</strong></p>
    {razorpayAvailable() ? <Purchase product={product.id} /> : <p>Checkout is currently unavailable.</p>}
  </main>;
}
