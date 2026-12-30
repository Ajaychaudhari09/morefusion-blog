import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import FAQClient from "@/components/features/FAQClient";

export const metadata: Metadata = {
  title: "Help and frequently asked questions",
  description: "Find help with MoreFusion’s tools, PDFs, privacy, and article corrections.",
  alternates: { canonical: "https://morefusion.in/faq" },
};

export default function FaqPage() {
  return (
    <main className="edition mf-information">
      <header className="mf-info-heading">
        <p className="edition-kicker">MoreFusion · Support</p>
        <h1>How can I help?</h1>
        <p>Find a tool answer or tell me what didn’t work.</p>
      </header>
      <FAQClient />
      <section className="mf-info-panel mf-help-contact">
        <h2><Icons.info size={18} aria-hidden="true"/> Still stuck?</h2>
        <p>Include the link and what you expected to happen. Leave out private files and passwords.</p>
        <Link href="/contact"><Icons.mail size={16} aria-hidden="true"/> Contact MoreFusion <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
