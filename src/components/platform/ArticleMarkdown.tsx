import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function ArticleMarkdown({ source }: { source: string }) {
  return <Markdown components={{
    pre: ({ children }) => <pre className="overflow-x-auto rounded-lg bg-slate-950 p-4 text-white">{children}</pre>,
    table: ({ children }) => <div className="overflow-x-auto"><table>{children}</table></div>,
    img: ({ src, alt }) => <img src={src} alt={alt ?? ""} loading="lazy" decoding="async" />,
  }} remarkPlugins={[remarkGfm]} skipHtml>{source}</Markdown>;
}
