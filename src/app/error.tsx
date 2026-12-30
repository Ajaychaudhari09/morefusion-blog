"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return <main className="edition state-page">
    <h1 className="edition-heading">This page couldn’t load</h1>
    <p>Try opening it again or return to the homepage.</p>
    <nav className="edition-topics" aria-label="Recovery options">
      <button className="edition-button" onClick={reset}>Try again</button><Link href="/">Home</Link>
    </nav>
    {error.digest && <p className="edition-meta">Reference {error.digest}</p>}
  </main>;
}
