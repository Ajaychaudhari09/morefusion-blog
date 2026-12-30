import Link from "next/link";
import type { Metadata } from "next";
import { studioDatabase } from "@/lib/platform/supabase";
import "../studio.css";

export const metadata: Metadata = { title: "Studio Activity", robots: { index: false, follow: false } };

export default async function Activity() {
  const database = await studioDatabase();
  if (!database) return <main className="studio"><h1>Activity</h1><Link href="/admin">Sign in to Studio</Link></main>;

  const [articles, series, paid, newsletter, messages, orders] = await Promise.all([
    database.from("cms_posts").select("id", { count: "exact", head: true }),
    database.from("comic_series").select("id", { count: "exact", head: true }),
    database.from("orders").select("id", { count: "exact", head: true }).eq("status", "paid"),
    database.from("newsletter_subscribers").select("email", { count: "exact" }).order("subscribed_at", { ascending: false }).limit(25),
    database.from("contact_messages").select("id,email,message,received_at").order("received_at", { ascending: false }).limit(25),
    database.from("orders").select("id,status,amount,created_at").order("created_at", { ascending: false }).limit(25),
  ]);
  return <main className="studio">
    <header className="studio-heading"><h1>Activity</h1><Link href="/admin">Studio</Link></header>
    <dl className="studio-fields">
      {[
        { label: "Managed articles", count: articles.count },
        { label: "Comic series", count: series.count },
        { label: "Paid test orders", count: paid.count },
        { label: "Newsletter subscribers", count: newsletter.count },
      ].map(({ label, count }) => <div key={label}><dt>{label}</dt><dd>{count ?? "Unavailable"}</dd></div>)}
    </dl>
    <section className="studio-revisions">
      <h2>Contact inbox</h2>
      {messages.error ? <p role="alert">Could not load messages.</p> : messages.data.length ? messages.data.map((item) => (
        <details key={item.id}>
          <summary>{item.email} · {new Date(item.received_at).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</summary>
          <pre>{item.message}</pre>
        </details>
      )) : <p>No messages yet.</p>}
    </section>
    <section className="studio-revisions">
      <h2>Recent subscribers</h2>
      <p><a href="/admin/activity/subscribers">Export newsletter CSV</a></p>
      {newsletter.error ? <p role="alert">Could not load subscribers.</p> : <ul>{newsletter.data.map(({ email }) => <li key={email}>{email}</li>)}</ul>}
    </section>
    <section className="studio-revisions">
      <h2>Recent test orders</h2>
      {orders.error ? <p role="alert">Could not load orders.</p> : <ul>{orders.data.map(({ id, status, amount }) => <li key={id}>
        {id} · {status} · {new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(amount / 100)}
      </li>)}</ul>}
    </section>
  </main>;
}
