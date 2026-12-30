import type { Metadata } from "next";
import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import DimensionalIcon from "@/components/ui/DimensionalIcon";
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
  const lead = posts[0];
  const picks = posts.slice(1, 4);
  const latest = posts.slice(4, 10);
  const topics = [
    ...new Map(posts.map((post) => [toSlug(post.category), post.category])),
  ];
  const highlightedTools = [
    ...tools.filter((tool) => tool.isTrending),
    ...tools.filter((tool) => !tool.isTrending),
  ].slice(0, 4);

  return (
    <main className="edition edition-home">
      <header className="mf-editorial-intro">
        <div>
          <p className="edition-kicker"><span/> YOUR DAILY DIGITAL EDITION</p>
          <h1 id="fusion-title">Stay curious<span>.</span></h1>
          <p>Stories worth your time. Tools that make life easier.</p>
        </div>
        <div className="mf-editorial-intro-actions">
          <Link href="/blog"><DimensionalIcon name="newspaper"/> <span>Read the latest<small>News, culture & tech</small></span><Icons.arrowUpRight size={18}/></Link>
          <Link href="/tools"><DimensionalIcon name="tool"/> <span>Open the toolkit<small>{tools.length} free browser tools</small></span><Icons.arrowUpRight size={18}/></Link>
        </div>
      </header>
      <nav className="edition-topics mf-home-topics" aria-label="Journal topics" style={{ marginTop: 0 }}>
        <Link href="/blog"><TopicIcon topic="all"/> All articles</Link>
        {topics.map(([slug, label]) => (
          <Link key={slug} href={`/blog/${slug}`}>
            <TopicIcon topic={slug}/> {topicLabel(label)}
          </Link>
        ))}
      </nav>

      {lead && (
        <section className="mf-home-feature-grid" aria-label="Today's edition">
          <div className="mf-lead-area"><div className="mf-section-label"><span/> THE LATEST</div><BlogCard post={lead} journal lead priority headingLevel="h2"/></div>
          <aside className="mf-home-picks">
            <div className="mf-section-label"><span/> MORE TO EXPLORE</div>
            {picks.map((post) => <BlogCard key={post.slug} post={post} journal compact />)}
          </aside>
        </section>
      )}
      <section className="mf-quick-dock">
        <div className="mf-dock-heading"><p className="edition-kicker">YOUR WORKSPACE</p><h2>Make work lighter.</h2><p>Free, practical tools. No installation.</p><Link href="/tools">All {tools.length} tools <Icons.arrowRight size={16}/></Link></div>
        <div className="mf-dock-grid">
          {highlightedTools.map(tool => <Link key={tool.slug} href={"/tools/"+tool.slug}><DimensionalIcon name={tool.icon}/><strong>{tool.title}</strong><Icons.arrowUpRight size={16}/></Link>)}
          <Link href="/pdf-tools"><DimensionalIcon name="files"/><strong>PDF tools</strong><Icons.arrowUpRight size={16}/></Link>
        </div>
      </section>
      {latest.length > 0 && <section className="edition-section">
        <header><h2>Latest stories</h2><Link href="/blog">See all articles <Icons.arrowRight size={16} aria-hidden="true"/></Link></header>
        <div className="mf-home-latest">
          {latest.map((post) => <BlogCard key={post.slug} post={post} journal />)}
        </div>
      </section>}

      <section className="edition-section edition-comics">
        <header><h2><Icons.comics size={21} aria-hidden="true"/> Original comics</h2><Link href="/comics">Coming soon <Icons.arrowRight size={15} aria-hidden="true"/></Link></header>
      </section>

    </main>
  );
}
