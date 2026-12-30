import type { Metadata } from "next";
import Link from "next/link";
import FounderAvatar from "@/components/shared/FounderAvatar";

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
          <p>I’m a developer and creator. MoreFusion brings the things I work on together: practical guides, browser utilities, and original stories.</p>
          <a href="https://github.com/Ajaychaudhari09">GitHub profile <span aria-hidden="true">↗</span></a><br /><Link href="/contact">Get in touch <span aria-hidden="true">→</span></Link>
        </section>
        <section className="fusion-about-panel">
          <p className="edition-kicker">How to use MoreFusion</p>
          <h2>Find a useful starting point.</h2>
          <p>Open a formatter, calculator, or PDF tool when you have a task to finish. Browse the journal when you want the steps behind it.</p>
          <ul>
            <li><Link href="/tools">Browse the tools</Link></li>
            <li><Link href="/blog">Read the journal</Link></li>
            <li><Link href="/privacy">Read the privacy policy</Link></li>
          </ul>
        </section>
      </div>
    </main>
  );
}
