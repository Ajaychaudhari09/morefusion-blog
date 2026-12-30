import Link from "next/link";
import { Icons } from "@/lib/icons";

const groups = [
  { title: "Explore", links: [["Journal", "/blog"], ["Comics", "/comics"], ["Tools", "/tools"], ["PDF tools", "/pdf-tools"], ["Projects", "/projects"], ["Store", "/store"]] },
  { title: "MoreFusion", links: [["About", "/about"], ["Contact", "/contact"], ["Support", "/faq"], ["Account", "/account"]] },
  { title: "Policies", links: [["Privacy", "/privacy"], ["Terms", "/terms"], ["Cookies", "/cookie-policy"], ["Disclaimer", "/disclaimer"]] },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-newsletter">
          <div><Link href="/" className="site-wordmark">MoreFusion<span>.</span></Link><p>An independent journal and a toolkit for the open web.</p></div>
          <section><h2>Keep learning</h2><p>New practical guides and tool tutorials in the journal.</p><Link className="edition-button" href="/blog"><Icons.bookOpen size={16} aria-hidden="true" /> Read latest articles →</Link></section>
        </div>
        <div className="site-footer-links">
          {groups.map(({ title, links }) => <section key={title}><h2>{title}</h2>
            {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </section>)}
          <section><h2>Follow</h2>
            <a href="https://github.com/Ajaychaudhari09"><Icons.github className="w-4 h-4 mr-2" /> GitHub</a>
            <a href="https://instagram.com/ajaychaudhari09"><Icons.instagram className="w-4 h-4 mr-2" /> Instagram</a>
            <Link href="/contact"><Icons.info size={16} className="mr-2" aria-hidden="true" /> Contact</Link>
          </section>
        </div>
        <p className="site-footer-legal">© {new Date().getFullYear()} MoreFusion</p>
      </div>
    </footer>
  );
}
