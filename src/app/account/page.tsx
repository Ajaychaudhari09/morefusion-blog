import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import { sessionDatabase } from "@/lib/platform/supabase";
import { accountSignOut } from "./actions";
import AccountForm from "./form";

export const metadata: Metadata = { title: "Your Account", robots: { index: false, follow: false } };

export default async function Account({ searchParams }: { searchParams: Promise<{ confirmation?: string }> }) {
  const { confirmation } = await searchParams;
  const database = await sessionDatabase();
  if (!database) return <main className="platform-page"><h1 className="mf-icon-label"><Icons.user aria-hidden="true"/> Your account</h1><p>Accounts are currently unavailable.</p></main>;
  const { data: { user } } = await database.auth.getUser();
  if (!user) return <main className="platform-page"><h1 className="mf-icon-label"><Icons.user aria-hidden="true"/> Your account</h1>{confirmation === "failed" && <p role="alert">The confirmation link could not be verified. Request a new sign-up link.</p>}<AccountForm /></main>;

  const [orders, files, bookmarks] = await Promise.all([
    database.from("orders").select("id,amount,status,created_at,products(title)").eq("user_id", user.id).order("created_at", { ascending: false }),
    database.from("product_files").select("id,filename,product_id,products(title)"),
    database.from("comic_bookmarks").select("series:comic_series!inner(id,slug,title)").eq("user_id", user.id),
  ]);
  return <main className="platform-page">
    <h1 className="mf-icon-label"><Icons.bookOpen aria-hidden="true"/> Your purchase library</h1>
    <form action={accountSignOut} className="platform-actions"><button>Sign out</button></form>
    <h2 className="mf-icon-label"><Icons.bookmark size={18} aria-hidden="true"/> Saved comics</h2>
    {bookmarks.error ? <p role="alert">Bookmarks could not be loaded.</p> : !bookmarks.data.length ? <p>No bookmarked series yet.</p> :
      <ul>{bookmarks.data.map(({ series }) => {
        const item = Array.isArray(series) ? series[0] : series;
        return item && <li key={item.id}><Link href={`/comics/${item.slug}`}>{item.title}</Link></li>;
      })}</ul>}
    <h2 className="mf-icon-label"><Icons.download size={18} aria-hidden="true"/> Downloads</h2>
    {files.error ? <p role="alert">Downloads could not be loaded.</p> : files.data.length ? <ul>
      {files.data.map((file) => <li key={file.id}><a href={`/account/download/${file.id}`}>{file.filename}</a></li>)}
    </ul> : <p>Your downloads appear here after your payment is confirmed.</p>}
    <h2 className="mf-icon-label"><Icons.shoppingCart size={18} aria-hidden="true"/> Orders</h2>
    {orders.error ? <p role="alert">Orders could not be loaded.</p> : !orders.data.length ? <p>No orders yet.</p> :
      <ul className="platform-cards">{orders.data.map((order) => <li key={order.id}>
        <strong>{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(order.amount / 100)}</strong>
        <p>{new Date(order.created_at).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })} · {order.status}</p>
        <small>Order {order.id}</small>
      </li>)}</ul>}
    <p><Link href="/store">Browse the store</Link></p>
  </main>;
}
