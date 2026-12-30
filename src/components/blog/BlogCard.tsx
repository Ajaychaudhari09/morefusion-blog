import "./journal.css";
import Link from "next/link";
import StoryCover from "./StoryCover";
import { toSlug } from "@/lib/utils";
import type { Post } from "@/lib/blog";
import { Icons, TopicIcon, topicLabel } from "@/lib/icons";

type BlogCardPost = Pick<Post, "slug" | "title" | "excerpt" | "date" | "category" | "readingTime" | "image">;

const dateFormatter = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

export default function BlogCard({ post, priority, lead, headingLevel, journal = false, compact = false }: {
  post: BlogCardPost;
  priority?: boolean;
  lead?: boolean;
  journal?: boolean;
  compact?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const date = new Date(post.date);
  const Heading = headingLevel ?? (lead ? "h2" : "h3");
  return (
    <article className={`story-card${lead ? " story-card-lead" : ""}${journal ? " journal-card" : ""}${compact ? " journal-card-compact" : ""}`}>
      {(post.image || journal) && <StoryCover href={journal ? undefined : `/blog/${post.slug}`} image={post.image} category={journal ? post.category : undefined} priority={priority} lead={lead} compact={compact} />}
      <div className="story-copy">
        <Link className="edition-kicker" href={`/blog/${toSlug(post.category)}`}><TopicIcon topic={post.category} size={14}/> {topicLabel(post.category)}</Link>
        <Heading><Link className={journal ? "journal-card-link" : undefined} href={`/blog/${post.slug}`}>{post.title}</Link></Heading>
        <p>{post.excerpt}</p>
        <p className="edition-meta">
          <Icons.calendar size={13} aria-hidden="true"/><time dateTime={post.date}>{Number.isNaN(date.getTime()) ? post.date : dateFormatter.format(date)}</time>
          <span className="mf-card-time"><Icons.clock size={13} aria-hidden="true"/> {post.readingTime} min</span>
          {journal && <span className="journal-card-arrow" aria-hidden="true"><Icons.arrowUpRight size={17} aria-hidden="true"/></span>}
        </p>
      </div>
    </article>
  );
}
