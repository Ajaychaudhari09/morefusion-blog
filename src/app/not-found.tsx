import Link from "next/link";

export default function NotFound() {
  return <main className="edition state-page">
    <p className="edition-kicker">404</p>
    <h1 className="edition-heading">Page not found</h1>
    <p>The address may have changed. Search MoreFusion or browse one of its sections.</p>
    <nav className="edition-topics" aria-label="Find another page">
      <Link href="/search">Search</Link><Link href="/blog">Journal</Link><Link href="/comics">Comics</Link><Link href="/tools">Tools</Link>
    </nav>
  </main>;
}
