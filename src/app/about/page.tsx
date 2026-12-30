import type { Metadata } from "next";
import Link from "next/link";
import FounderAvatar from "@/components/shared/FounderAvatar";
import { Icons } from "@/lib/icons";
import { ArrowUpRight, BookOpen, Code, MessageSquare, ShieldCheck, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "About MoreFusion",
  description: "Meet Ajay Chaudhari and learn why he builds MoreFusion, an independent journal and browser toolkit.",
  alternates: { canonical: "https://morefusion.in/about" },
};

export default function AboutPage() {
  return (
    <main className="edition">
      <header className="fusion-hub-header">
        <div><p className="edition-kicker">MoreFusion · About</p><h1>Useful first. Always.</h1></div>
        <p>An independent journal and toolkit for people building, learning, and creating on the web.</p>
      </header>
      <div className="fusion-about-grid">
        <section className="fusion-about-panel">
          <FounderAvatar sizeClassName="w-24 h-24" />
          <p className="edition-kicker">Founder</p>
          <h2>Ajay Chaudhari</h2>
          <p>Ajay Chaudhari is a developer and creator. He founded MoreFusion to make practical technology easier to understand, with useful browser tools, clear tutorials and original stories.</p>
          <div className="mf-about-cta">
            <a className="edition-button" href="https://github.com/Ajaychaudhari09"><Icons.github className="w-5 h-5"/> GitHub <ArrowUpRight size={14} aria-hidden="true"/></a>
            <a className="edition-button" href="https://instagram.com/ajaychaudhari09"><Icons.instagram className="w-5 h-5"/> Instagram <ArrowUpRight size={14} aria-hidden="true"/></a>
            <Link className="edition-button" href="/contact"><MessageSquare size={18} aria-hidden="true"/> Contact Ajay →</Link>
          </div>
        </section>
        <section className="fusion-about-panel">
          <p className="edition-kicker">How to use MoreFusion</p>
          <h2>Find a useful starting point.</h2>
          <p>Open a formatter, calculator, or PDF tool when you have a task to finish. Browse the journal when you want the steps behind it.</p>
          <ul>
            <li><Link href="/tools"><Wrench size={20} aria-hidden="true"/> Browse browser tools →</Link></li>
            <li><Link href="/blog"><BookOpen size={20} aria-hidden="true"/> Read the journal →</Link></li>
            <li><Link href="/privacy"><ShieldCheck size={20} aria-hidden="true"/> Read our privacy policy →</Link></li>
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
