import Link from "next/link";
import BrandMark from "./BrandMark";
import { Icons } from "@/lib/icons";

const groups = [
  { title: "Explore", links: [
    {label:"Articles",href:"/blog",Icon:Icons.newspaper}, {label:"Movies",href:"/blog/film",Icon:Icons.movies},
    {label:"Web series",href:"/blog/drama",Icon:Icons.tv}, {label:"Comics",href:"/comics",Icon:Icons.comics},
    {label:"Tools",href:"/tools",Icon:Icons.tool}, {label:"PDF tools",href:"/pdf-tools",Icon:Icons.files},
    {label:"Projects",href:"/projects",Icon:Icons.box}, {label:"Store",href:"/store",Icon:Icons.shoppingCart},
  ] },
  { title: "MoreFusion", links: [
    {label:"About",href:"/about",Icon:Icons.info}, {label:"Contact",href:"/contact",Icon:Icons.mail},
    {label:"Support",href:"/faq",Icon:Icons.support}, {label:"Account",href:"/account",Icon:Icons.user},
  ] },
  { title: "Policies", links: [
    {label:"Privacy",href:"/privacy",Icon:Icons.shieldCheck}, {label:"Terms",href:"/terms",Icon:Icons.fileText},
    {label:"Cookies",href:"/cookie-policy",Icon:Icons.settings}, {label:"Disclaimer",href:"/disclaimer",Icon:Icons.info},
  ] },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-newsletter">
          <div><Link href="/" className="site-wordmark" aria-label="MoreFusion home"><BrandMark/><span className="brand-name">MoreFusion</span><span className="wordmark-dot">.</span></Link><p>An independent journal and a toolkit for the open web.</p></div>
          <section><h2>Keep learning</h2><p>New practical guides and tool tutorials in the journal.</p><Link className="edition-button" href="/blog"><Icons.newspaper size={16} aria-hidden="true" /> Read latest articles <Icons.arrowRight size={16} aria-hidden="true"/></Link></section>
        </div>
        <div className="site-footer-links">
          {groups.map(({ title, links }) => <section key={title}><h2>{title}</h2>
            {links.map(({label,href,Icon}) => <Link key={href} href={href}><span className="footer-symbol"><Icon size={16} aria-hidden="true"/></span>{label}</Link>)}
          </section>)}
          <section><h2>Follow</h2>
            <a href="https://github.com/Ajaychaudhari09"><span className="footer-symbol"><Icons.github className="w-4 h-4" /></span> GitHub</a>
            <a href="https://instagram.com/ajaychaudhari09"><span className="footer-symbol"><Icons.instagram className="w-4 h-4" /></span> Instagram</a>
            <Link href="/contact"><span className="footer-symbol"><Icons.info size={16} aria-hidden="true" /></span> Contact</Link>
          </section>
        </div>
        <p className="site-footer-legal">© {new Date().getFullYear()} MoreFusion</p>
      </div>
    </footer>
  );
}
