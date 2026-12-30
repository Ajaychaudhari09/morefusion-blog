import Link from "next/link";
import { Icons } from "@/lib/icons";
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
  const Icon = Icons[tool.icon as keyof typeof Icons] || Icons.tool;
  const isServer = tool.processingLocation === "server";

  return (
    <article className={`tool-directory-card mf-tool-card mf-tool-card-art ${className}`} data-tool-category={tool.category}>
      <span className="mf-tool-art" aria-hidden="true"><Icon size={27} strokeWidth={1.8} /></span>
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
            Open <Icons.arrowRight size={15} aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}
