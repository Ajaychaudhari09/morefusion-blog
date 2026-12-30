"use client";

import { useEffect, useState } from "react";
import { Icons } from "@/lib/icons";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export default function TableOfContents() {
  const [toc, setToc] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const headings = Array.from(document.querySelectorAll(".article-body h2, .article-body h3"));
    const seen = new Set<string>();
    const items = headings.map((heading, index) => {
      const base = heading.id || heading.textContent?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
      let id = base;
      for (let suffix = index + 1; seen.has(id); suffix++) id = `${base}-${suffix}`;
      seen.add(id);
      if (heading.id !== id) heading.id = id;
      return {
        id,
        text: heading.textContent || "",
        level: parseInt(heading.tagName.substring(1)),
      };
    });
    setToc(items);

    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "0px 0px -80% 0px" }
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  if (toc.length === 0) return null;

  return (
    <details className="journal-toc">
      <summary><Icons.list size={17} aria-hidden="true"/> On this page</summary>
      <nav aria-label="Table of contents">
        {toc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={activeId === item.id ? "location" : undefined}
            className={item.level === 3 ? "journal-toc-sub" : undefined}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </details>
  );
}
