import Link from "next/link";
import type { Metadata } from "next";
import { cache } from "react";
import DimensionalIcon from "@/components/ui/DimensionalIcon";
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
  return <main className="edition mf-store-page">
    <header className="mf-service-intro"><div><p className="edition-kicker">MoreFusion / Store</p><h1>Digital store</h1><p>Digital publications and creative resources from MoreFusion.</p></div><Link className="edition-button mf-icon-label" href="/account"><Icons.bookOpen size={18} aria-hidden="true"/> Purchase library <Icons.arrowRight size={16} aria-hidden="true"/></Link></header>
    {error ? <p role="alert">The catalog could not be loaded.</p> : !data?.length ? <section className="mf-store-empty"><DimensionalIcon name="files"/><div><h2>No products available yet</h2><p>The store has no listed products at the moment. The free tools and articles remain available.</p><div className="mf-store-actions"><Link href="/tools" className="edition-button"><Icons.tool size={18} aria-hidden="true"/> Free tools <Icons.arrowRight size={16} aria-hidden="true"/></Link><Link href="/blog" className="edition-button"><Icons.newspaper size={18} aria-hidden="true"/> Latest articles</Link></div></div></section> :
      <ul className="platform-cards">{data.map((product) => <li key={product.slug}>
        <h2><Link href={`/store/${product.slug}`}>{product.title}</Link></h2>
        <p>{product.description}</p>
        <strong>{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(product.price_paise / 100)}</strong>
      </li>)}</ul>}
  </main>;
}
