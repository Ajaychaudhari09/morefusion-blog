"use client";

import { useEffect, useState } from "react";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export default function TableOfContents() {
  const [toc, setToc] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const headings = Array.from(document.querySelectorAll("h2, h3"));
    const items = headings.map((heading) => {
      const id = heading.id || heading.textContent?.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "";
      if (!heading.id) heading.id = id;
      return {
        id,
        text: heading.textContent || "",
        level: parseInt(heading.tagName.substring(1)),
      };
    });
    setToc(items);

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
    <div className="space-y-4">
      <h3 className="text-sm font-black uppercase tracking-widest text-text-tertiary">Table of Contents</h3>
      <nav aria-label="Table of contents" className="flex flex-col gap-2">
        {toc.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`text-sm font-bold transition-all hover:text-primary ${
              activeId === item.id ? "text-primary pl-2 border-l-2 border-primary" : "text-text-secondary"
            } ${item.level === 3 ? "ml-4 font-medium" : ""}`}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </div>
  );
}
