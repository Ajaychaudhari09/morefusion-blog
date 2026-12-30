import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/lib/icons";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How MoreFusion handles browser tools, accounts, subscriptions, and payments.",
  alternates: { canonical: "https://morefusion.in/privacy" },
};

export default function PrivacyPage() {
  return <main className="edition policy-page">
    <header><p className="edition-kicker">MoreFusion policies</p><h1 className="edition-heading mf-icon-label"><Icons.shieldCheck aria-hidden="true" /> Privacy policy</h1></header>
    <p>This page describes the information MoreFusion uses to provide its articles, comics, browser tools, and account features.</p>
    <section><h2>Browser tools</h2><p>Calculations, conversions, and document processing run in your browser. Some tools keep settings, history, or drafts in browser storage so you can return to them on the same device. Clearing site data removes those local records.</p></section>
    <section><h2>Accounts and reading</h2><p>If you create an account, Supabase handles sign-in and session cookies. MoreFusion stores your account identifier with actions you take while signed in, such as saving comic bookmarks, recording chapter progress, and placing orders. Some reading positions and saved articles are kept on your device.</p></section>
    <section><h2>Newsletter and contact</h2><p>Email newsletter sign-ups are currently paused. If the contact form is available, MoreFusion stores the details you submit so the team can respond. If you contact us using Instagram, that service processes your message under its own privacy policy.</p></section>
    <section><h2>Purchases</h2><p>When checkout is available, Razorpay handles payment on its hosted checkout page. MoreFusion stores order and payment references, amounts, and statuses to confirm purchases and grant access. MoreFusion does not collect card details through its own forms.</p></section>
    <section><h2>Analytics and advertising</h2><p>Google Analytics and AdSense are optional and disabled by default. If enabled, their scripts may use cookies and receive browsing and device information. See the <Link href="/cookie-policy">cookie policy</Link> for browser storage and preference controls.</p></section>
    <section><h2>Contact</h2><p>For privacy questions or requests about your information, use our <Link href="/contact">contact page</Link> to see the available contact channels.</p></section>
  </main>;
}
