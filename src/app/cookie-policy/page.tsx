import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "How MoreFusion uses cookies and browser storage.",
  alternates: { canonical: "https://morefusion.in/cookie-policy" },
};

export default function CookiePolicy() {
  return <main className="edition policy-page">
    <header><p className="edition-kicker">MoreFusion policies</p><h1 className="edition-heading mf-icon-label"><Icons.lock aria-hidden="true" /> Cookie policy</h1></header>
    <section><h2>Sign-in cookies</h2><p>If you sign in, Supabase uses cookies to maintain your session. Blocking these cookies can disable account and Studio features.</p></section>
    <section><h2>Site preferences and local data</h2><p>Browser storage can remember your theme, saved articles, recent tools, and reading positions. Some tools also store settings, drafts, or calculation history locally. Clearing browser data for MoreFusion removes these records and can sign you out.</p></section>
    <section><h2>Optional services</h2><p>Google Analytics and AdSense are configured separately and disabled by default. When an operator enables them, Google may set or read cookies. You can change browser cookie permissions or manage Google ad preferences in <a href="https://myadcenter.google.com">My Ad Center</a>.</p></section>
    <p>Read the <Link href="/privacy">privacy policy</Link> for details about account, newsletter, and payment data.</p>
  </main>;
}
