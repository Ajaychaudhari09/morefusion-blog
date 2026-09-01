"use client";

import { toolRegistry } from "@/components/tools/registry";

export default function ToolRenderer({ slug }: { slug: string }) {
  const ToolComponent = toolRegistry[slug];

  if (!ToolComponent) return null;

  return <ToolComponent />;
}

