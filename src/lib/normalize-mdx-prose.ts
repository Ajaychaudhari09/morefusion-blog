type MarkdownNode = { type: string; name?: string; children?: MarkdownNode[] };

// MDX wraps multiline prose inside JSX in a Markdown paragraph. An explicit
// paragraph or heading already supplies its own wrapper.
export default function normalizeMdxProse() {
  return (tree: MarkdownNode) => {
    function visit(node: MarkdownNode) {
      if (!node.children) return;
      if (node.type === "mdxJsxFlowElement" && /^(p|h[1-6])$/.test(node.name ?? "")) {
        node.children = node.children.flatMap((child) =>
          child.type === "paragraph" ? child.children ?? [] : [child]);
      }
      node.children.forEach(visit);
    }
    visit(tree);
  };
}
