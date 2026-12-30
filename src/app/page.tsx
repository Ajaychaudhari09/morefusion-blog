import type { Metadata } from "next";
import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import ToolCard from "@/components/tools/ToolCard";
import { Icons, TopicIcon, topicLabel } from "@/lib/icons";
import { getAllPostsAsync, toSlug } from "@/lib/blog";
import { getToolDirectory } from "@/lib/platform/tool-metadata";

export const metadata: Metadata = {
  title: { absolute: "MoreFusion | Journal, Comics & Tools" },
  description:
    "An independent digital publication for technology and culture, with original comics and practical browser tools.",
  alternates: { canonical: "https://morefusion.in" },
};

export default async function Home() {
  const [posts, tools] = await Promise.all([
    getAllPostsAsync(),
    getToolDirectory(),
  ]);
  const lead =
    posts.find((post) => post.featured && post.image?.startsWith("/")) ??
    posts.find((post) => post.image?.startsWith("/")) ??
    posts[0];
  const remaining = posts.filter((post) => post.slug !== lead?.slug);
  const featuredPicks = remaining.filter((post) => post.featured).slice(0, 2);
  const picks = [...featuredPicks, ...remaining.filter((post) => !featuredPicks.includes(post))].slice(0, 2);
  const latest = remaining.filter((post) => !picks.includes(post)).slice(0, 4);
  const topics = [
    ...new Map(posts.map((post) => [toSlug(post.category), post.category])),
  ];
  const highlightedTools = [
    ...tools.filter((tool) => tool.isTrending),
    ...tools.filter((tool) => !tool.isTrending),
  ].slice(0, 4);

  return (
    <main className="edition edition-home">
      <section className="fusion-hero" aria-labelledby="fusion-title">
        <div className="fusion-hero-copy">
          <p className="edition-kicker">YOUR DIGITAL DESK</p>
          <h1 id="fusion-title">Read. Create. Get things done.</h1>
          <p>Technology, entertainment and practical guides. Plus free tools for everyday work.</p>
          <div className="fusion-hero-actions">
            <Link className="fusion-primary" href="/tools"><Icons.tool size={18} aria-hidden="true"/> Browse {tools.length} tools <Icons.arrowRight size={16} aria-hidden="true"/></Link>
            <Link className="fusion-text-link" href="/blog"><Icons.newspaper size={18} aria-hidden="true"/> Latest articles</Link>
          </div>
        </div>
        <div className="mf-hero-launch">
          <p className="edition-kicker">Quick launch</p>
          <div className="mf-hero-launch-grid">
            {highlightedTools.map(tool => {
              const Icon = Icons[tool.icon as keyof typeof Icons] || Icons.tool;
              return <Link className="mf-launch-item" key={tool.slug} href={`/tools/${tool.slug}`}><Icon className="mf-launch-icon" aria-hidden="true"/><strong>{tool.title}</strong><Icons.arrowRight size={15} aria-hidden="true"/></Link>;
            })}
          </div>
          <Link className="fusion-text-link" href="/pdf-tools"><Icons.files size={17} aria-hidden="true"/> All PDF tools <Icons.arrowRight size={15} aria-hidden="true"/></Link>
        </div>
      </section>
      <nav className="edition-topics mf-home-topics" aria-label="Journal topics" style={{ marginTop: 0 }}>
        <Link href="/blog"><TopicIcon topic="all"/> All articles</Link>
        {topics.map(([slug, label]) => (
          <Link key={slug} href={`/blog/${slug}`}>
            <TopicIcon topic={slug}/> {topicLabel(label)}
          </Link>
        ))}
      </nav>

      {lead && (
        <section className="mf-home-feature-grid" aria-label="Featured and recommended articles">
          <BlogCard post={lead} journal lead priority headingLevel="h2" />
          {picks.length > 0 && <aside className="mf-home-picks">
            <h2>Editor’s picks</h2>
            {picks.map((post) => <BlogCard key={post.slug} post={post} journal compact />)}
          </aside>}
        </section>
      )}

      {latest.length > 0 && <section className="edition-section">
        <header><h2>Latest stories</h2><Link href="/blog">See all articles <Icons.arrowRight size={16} aria-hidden="true"/></Link></header>
        <div className="mf-home-latest">
          {latest.map((post) => <BlogCard key={post.slug} post={post} journal compact />)}
        </div>
      </section>}

      <section className="edition-section edition-comics">
        <header><h2><Icons.comics size={21} aria-hidden="true"/> Original comics</h2><Link href="/comics">Coming soon <Icons.arrowRight size={15} aria-hidden="true"/></Link></header>
      </section>

      <section className="edition-section mf-home-tools">
        <header>
          <h2>Browser tools</h2>
          <Link href="/tools">See all {tools.length} tools <Icons.arrowRight size={16} aria-hidden="true"/></Link>
        </header>
        <div className="tools-quick-grid">
          {highlightedTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>
    </main>
  );
}
