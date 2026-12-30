import Link from "next/link";
import type { Metadata } from "next";
import { Icons } from "@/lib/icons";
import DimensionalIcon from "@/components/ui/DimensionalIcon";

export const metadata: Metadata = {
  title: "Comics · Coming soon",
  description: "MoreFusion’s original comics are coming soon.",
  alternates: { canonical: "https://morefusion.in/comics" },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function Comics() {
  return (
    <main className="edition mf-comics-soon">
      <section className="mf-comics-placeholder" aria-labelledby="comics-title">
        <div>
          <p className="edition-kicker">MoreFusion · Comics</p>
          <h1 id="comics-title">Coming soon.</h1>
          <p className="mf-comics-description">Original stories are in the works.</p>
          <Link className="edition-button mf-icon-label" href="/blog"><Icons.bookOpen size={17} aria-hidden="true"/> Read latest articles <Icons.arrowRight size={16} aria-hidden="true"/></Link>
        </div>
        <DimensionalIcon name="comics" className="mf-comics-object"/>
      </section>
    </main>
  );
}
