import Link from "next/link";
import type { Metadata } from "next";
import { Icons } from "@/lib/icons";
import styles from "./comics.module.css";

export const metadata: Metadata = {
  title: "Comics · Coming soon",
  description: "MoreFusion’s original comics are coming soon.",
  alternates: { canonical: "https://morefusion.in/comics" },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

export default function Comics() {
  return (
    <main className="edition">
      <section className={styles.feature} aria-labelledby="comics-title">
        <div>
          <p className={styles.kicker}>MoreFusion · Comics</p>
          <h1 id="comics-title">Coming soon.</h1>
          <p className={styles.description}>Original stories are in the works.</p>
          <Link className={`${styles.button} ${styles.primary} mf-icon-label`} href="/blog"><Icons.bookOpen size={17} aria-hidden="true"/> Read the journal <span aria-hidden="true"> →</span></Link>
        </div>
        <div className={styles.art} aria-hidden="true">
          {[0, 1, 2].map((layer) => <div className={styles.sheet} key={layer}><span /><span /></div>)}
        </div>
      </section>
    </main>
  );
}
