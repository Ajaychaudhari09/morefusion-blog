import Link from "next/link";
import ToolCardArt from "./ToolCardArt";
import type { Tool } from "@/lib/tools";
import "./tools-workspace.css";
import "./tool-card-art.css";

export default function ToolCard({
  tool,
  className = "",
}: {
  tool: Tool;
  className?: string;
}) {
  const isServer = tool.processingLocation === "server";

  return (
    <article className={`tool-directory-card mf-tool-card mf-tool-card-art ${className}`} data-tool-category={tool.category}>
      <ToolCardArt slug={tool.slug} />
      <div className="tool-directory-body">
        <div className="tool-directory-top">
          <h3>
            <Link href={`/tools/${tool.slug}`}>{tool.title}</Link>
          </h3>
          {isServer && <span className="badge-ai">AI</span>}
        </div>
        <p className="tool-directory-desc">{tool.shortDescription}</p>
        <div className="tool-directory-foot">
          <span className="tool-directory-meta">
            {tool.difficulty ?? "Utility"}
          </span>
          <span className="tool-directory-go" aria-hidden="true">
            Open <span>→</span>
          </span>
        </div>
      </div>
    </article>
  );
}
