import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/lib/blog";

const dateFormatter = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "UTC",
});

export default function CutawayLead({ post }: { post: Post }) {
  const date = new Date(post.date);
  const formattedDate = Number.isNaN(date.getTime())
    ? post.date
    : dateFormatter.format(date);

  return (
    <article className="cutaway-stage" aria-labelledby="cutaway-lead-title">
      <div className="cutaway-sheet">
        <p className="edition-kicker">
          {post.category} · Featured
        </p>
        <h2 id="cutaway-lead-title">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>
        <p className="cutaway-deck">{post.excerpt}</p>
        <Link href={`/blog/${post.slug}`} className="cutaway-cta">
          Read the story <span aria-hidden="true">→</span>
        </Link>
      </div>

      {post.image && (
        <div className="cutaway-plate">
          <Image
            src={post.image}
            alt={post.title}
            fill
            loading="lazy"
            sizes="(max-width: 960px) 100vw, 45vw"
            unoptimized={post.image.startsWith("http")}
          />
          <div className="cutaway-halftone" aria-hidden="true" />
        </div>
      )}

      <aside className="cutaway-annotation" aria-label="Figure annotation">
        FIG. 01 · {post.category.toUpperCase()}
        <br />
        {formattedDate} · {post.readingTime} MIN READ
      </aside>
    </article>
  );
}
