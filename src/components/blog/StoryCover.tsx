"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

function TopicArt({ category }: { category: string }) {
  const key = category.toLowerCase();
  const kind = /\b(?:ai|code|coding|web|dev|developer)\b/.test(key) ? "code"
    : /film|drama|culture|entertainment/.test(key) ? "film"
    : /health|fitness/.test(key) ? "health"
    : /gadget|shopping/.test(key) ? "gadget" : "news";
  const motif = {
    code: <><path d="m55 31-12 11 12 11m25-22 12 11-12 11m-9-26-8 30"/><rect x="32" y="17" width="72" height="53" rx="9"/></>,
    film: <><rect x="32" y="19" width="72" height="50" rx="7"/><path d="m63 33 17 11-17 10zM41 27h8m-8 34h8m38-34h8m-8 34h8"/></>,
    health: <><path d="M32 45h18l10-17 13 31 10-14h21"/><circle cx="68" cy="44" r="34" opacity=".35"/></>,
    gadget: <><rect x="52" y="11" width="32" height="66" rx="8"/><path d="M61 18h14m-10 52h6"/><rect x="42" y="22" width="52" height="44" rx="8" opacity=".35"/></>,
    news: <><rect x="34" y="18" width="68" height="52" rx="7"/><path d="M46 30h44M46 39h17v20H46zm26 1h18M72 49h18M72 58h18"/></>,
  }[kind];
  return <div aria-hidden="true" className={"journal-cover-art journal-cover-" + kind}>
    <svg viewBox="0 0 136 88" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">{motif}</svg>
  </div>;
}

export default function StoryCover({ href, image, category, priority, lead, compact }: {
  href?: string; image?: string; category?: string; priority?: boolean; lead?: boolean; compact?: boolean;
}) {
  const [failed, setFailed] = useState<string>();
  const usable = image && failed !== image;
  if (!usable && category === undefined) return null;
  const cover = <>
    {category !== undefined && <TopicArt category={category} />}
    {usable && <Image src={image} alt="" fill preload={priority}
      sizes={compact ? "(max-width: 639px) 29vw, 140px" : lead ? "(max-width: 800px) 100vw, 65vw" : "(max-width: 639px) 100vw, (max-width: 979px) 50vw, 33vw"}
      unoptimized={image.startsWith("http")} onError={() => setFailed(image)} />}
  </>;
  return href
    ? <Link href={href} className="story-image" tabIndex={-1} aria-hidden="true">{cover}</Link>
    : <div className="story-image">{cover}</div>;
}
