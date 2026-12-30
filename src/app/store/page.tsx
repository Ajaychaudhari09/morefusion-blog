import Link from "next/link";
import type { Metadata } from "next";
import { cache } from "react";
import { Icons } from "@/lib/icons";
import { publicDatabase } from "@/lib/platform/supabase";

const catalog = cache(async () => {
  const db = publicDatabase();
  return db ? await db.from("products").select("slug,title,description,price_paise").order("publish_at", { ascending: false }) : { data: [], error: null };
});
export async function generateMetadata(): Promise<Metadata> {
  const {data} = await catalog();
  return {
    title: "Digital Store", description: "Digital publications and creative resources from MoreFusion.",
    alternates: {canonical:"https://morefusion.in/store"},
    ...(data?.length ? {} : {robots:{index:false,follow:true,googleBot:{index:false,follow:true}}}),
  };
}
export default async function Store() {
  const {data,error} = await catalog();
  return <main className="platform-page">
    <header><h1 className="mf-icon-label"><Icons.shoppingCart aria-hidden="true" /> Digital Store</h1><Link className="mf-icon-label" href="/account"><Icons.bookOpen size={18} aria-hidden="true"/> Your purchase library</Link></header>
    {error ? <p role="alert">The catalog could not be loaded.</p> : !data?.length ? <p>No products are available yet.</p> :
      <ul className="platform-cards">{data.map((product) => <li key={product.slug}>
        <h2><Link href={`/store/${product.slug}`}>{product.title}</Link></h2>
        <p>{product.description}</p>
        <strong>{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(product.price_paise / 100)}</strong>
      </li>)}</ul>}
  </main>;
}
