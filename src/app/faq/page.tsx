import type { Metadata } from "next";
import Link from "next/link";
import { Icons } from "@/lib/icons";
import DimensionalIcon from "@/components/ui/DimensionalIcon";
import FAQClient from "@/components/features/FAQClient";

export const metadata: Metadata = {
  title: "Help and frequently asked questions",
  description: "Find help with MoreFusion’s tools, PDFs, privacy, and article corrections.",
  alternates: { canonical: "https://morefusion.in/faq" },
};

export default function FaqPage() {
  return (
    <main className="edition mf-information mf-support-page">
      <header className="mf-info-heading">
        <p className="edition-kicker">MoreFusion · Support</p>
        <h1>Help center</h1>
        <p>Find answers about tools, PDF processing, privacy and articles.</p>
      </header>
      <div className="mf-help-shortcuts">
        <Link href="/tools"><DimensionalIcon name="tool"/><span>Browse tools</span><Icons.arrowRight size={15}/></Link>
        <Link href="/pdf-tools"><DimensionalIcon name="files"/><span>PDF tools</span><Icons.arrowRight size={15}/></Link>
        <Link href="/contact"><DimensionalIcon name="support"/><span>Contact support</span><Icons.arrowRight size={15}/></Link>
      </div>
      <FAQClient />
      <section className="mf-info-panel mf-help-contact">
        <h2><Icons.info size={18} aria-hidden="true"/> Still stuck?</h2>
        <p>Include the link and what you expected to happen. Leave out private files and passwords.</p>
        <Link href="/contact"><Icons.mail size={16} aria-hidden="true"/> Contact MoreFusion <span aria-hidden="true">→</span></Link>
      </section>
    </main>
  );
}
