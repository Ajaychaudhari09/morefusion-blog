import React from "react";
import Link from "next/link";
import { Icons } from "@/lib/icons";

interface BreadcrumbProps {
  category: string;
  title: string;
}

export default function Breadcrumb({ category, title }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-xs font-bold text-text-tertiary uppercase tracking-widest mb-12">
      <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
        <Icons.home className="w-3 h-3" />
        Home
      </Link>
      <Icons.chevronRight className="w-3 h-3" />
      <Link href="/tools" className="hover:text-primary transition-colors">
        Tools
      </Link>
      <Icons.chevronRight className="w-3 h-3" />
      <span className="text-primary truncate max-w-[150px] md:max-w-none">{title.split('-')[0].trim()}</span>
    </nav>
  );
}
