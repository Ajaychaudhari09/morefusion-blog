import type { Metadata } from "next";
import Link from "next/link";
import DimensionalIcon from "@/components/ui/DimensionalIcon";
import FounderAvatar from "@/components/shared/FounderAvatar";
import { Icons } from "@/lib/icons";
import { ArrowUpRight, Code, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "About MoreFusion",
  description: "Meet Ajay Chaudhari and learn why he builds MoreFusion, an independent journal and browser toolkit.",
  alternates: { canonical: "https://morefusion.in/about" },
};

export default function AboutPage() {
  return (
    <main className="edition mf-about-page">
      <header className="mf-service-intro">
        <div><p className="edition-kicker">MoreFusion / About</p><h1>About MoreFusion</h1></div>
        <p>An independent journal and toolkit for people building, learning, and creating on the web.</p>
      </header>
      <div className="fusion-about-grid">
        <section className="fusion-about-panel">
          <div className="mf-founder-heading"><FounderAvatar sizeClassName="w-20 h-20" /><div><p className="edition-kicker">Founder</p><h2>Ajay Chaudhari</h2></div></div>
          <p>Ajay Chaudhari is a developer and creator. He founded MoreFusion to make practical technology easier to understand, with useful browser tools, clear tutorials and original stories.</p>
          <div className="mf-about-cta">
            <a className="edition-button" href="https://github.com/Ajaychaudhari09"><Icons.github className="w-5 h-5"/> GitHub <ArrowUpRight size={14} aria-hidden="true"/></a>
            <a className="edition-button" href="https://instagram.com/ajaychaudhari09"><Icons.instagram className="w-5 h-5"/> Instagram <ArrowUpRight size={14} aria-hidden="true"/></a>
            <Link className="edition-button" href="/contact"><MessageSquare size={18} aria-hidden="true"/> Contact Ajay →</Link>
          </div>
        </section>
        <section className="fusion-about-panel">
          <h2>Explore MoreFusion</h2>
          <p>Choose a starting point based on what you want to do.</p>
          <ul className="mf-about-links">
            <li><Link href="/tools"><DimensionalIcon name="tool"/><span><strong>Free browser tools</strong><small>Format, calculate, generate and convert.</small></span><ArrowUpRight size={17} aria-hidden="true"/></Link></li>
            <li><Link href="/blog"><DimensionalIcon name="newspaper"/><span><strong>Articles and guides</strong><small>Technology and entertainment news.</small></span><ArrowUpRight size={17} aria-hidden="true"/></Link></li>
            <li><Link href="/privacy"><span className="mf-about-plain-icon"><Icons.shieldCheck size={26} aria-hidden="true"/></span><span><strong>Privacy policy</strong><small>Understand how your data is handled.</small></span><ArrowUpRight size={17} aria-hidden="true"/></Link></li>
          </ul>
        </section>
      </div>
      <section className="fusion-about-panel mf-editorial-panel">
        <h2><Code size={22} aria-hidden="true"/> How we publish</h2>
        <p>MoreFusion aims to explain what a reader can actually do. We check factual claims against primary documentation, distinguish examples from real-world tests, and update guides when important details change. Some articles use AI assistance in drafting and research; they are published with source links, without pretending to be first-hand reviews.</p>
        <Link className="edition-button" href="/contact">Suggest a correction →</Link>
      </section>
    </main>
  );
}
