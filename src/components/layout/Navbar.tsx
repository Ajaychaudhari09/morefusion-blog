"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icons } from "@/lib/icons";

const mainLinks = [
  { label: "Journal", href: "/blog", Icon: Icons.fileText },
  { label: "Comics", href: "/comics", Icon: Icons.layers },
  { label: "Tools", href: "/tools", Icon: Icons.tool },
  { label: "PDF", href: "/pdf-tools", Icon: Icons.sparkles },
];
const moreLinks = [
  {label:"Projects",href:"/projects",Icon:Icons.box},
  {label:"Store",href:"/store",Icon:Icons.shoppingCart},
  {label:"About",href:"/about",Icon:Icons.info},
  {label:"Contact",href:"/contact",Icon:Icons.mail},
  {label:"Support",href:"/faq",Icon:Icons.bookOpen},
  {label:"Account",href:"/account",Icon:Icons.user},
  {label:"Studio",href:"/admin",Icon:Icons.edit},
];

export default function Navbar() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      const dropdown = menu.current;
      if (dropdown?.open && event.target instanceof Node && !dropdown.contains(event.target)) {
        dropdown.open = false;
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, []);

  useEffect(() => { if (menu.current) menu.current.open = false; }, [pathname]);

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/" className="site-wordmark" aria-label="MoreFusion home">
          <span className="wordmark-badge" aria-hidden="true">M</span>
          <span>MoreFusion</span>
          <span className="wordmark-dot">.</span>
        </Link>

        <div className="site-sections">
          {mainLinks.map(({ label, href, Icon }) => {
            const isActive =
              pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                prefetch={href === "/blog" ? true : undefined}
                className="nav-link-pill"
                aria-current={isActive ? "page" : undefined}
              >
                <Icon size={15} className="nav-icon" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>

        <div className="site-controls">
          <Link
            href="/search"
            className="nav-icon-btn"
            aria-label="Search MoreFusion"
          >
            <Icons.search size={17} className="nav-icon" aria-hidden="true" />
            <span className="nav-search-label">Search</span>
          </Link>
          <details
            ref={menu}
            onKeyDown={(event) => {
              if (event.key === "Escape" && menu.current?.open) {
                menu.current.open = false;
                menu.current.querySelector("summary")?.focus();
              }
            }}
          >
            <summary className="nav-menu-trigger" aria-label="More navigation options">
              <Icons.menu size={16} className="nav-icon" aria-hidden="true" />
              <span>More</span>
            </summary>
            <div className="site-menu">
              <div className="site-menu-secondary">
              {moreLinks.map(({label, href, Icon}) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => {
                    if (menu.current) menu.current.open = false;
                  }}
                >
                  <Icon size={15} aria-hidden="true" /> <span>{label}</span>
                </Link>
              ))}
              </div>
              <label>
                Appearance
                <select
                  defaultValue="system"
                  ref={(node) => {
                    if (node)
                      node.value =
                        document.documentElement.dataset.theme ?? "system";
                  }}
                  onChange={(event) => {
                    document.documentElement.dataset.theme =
                      event.target.value;
                    try {
                      localStorage.setItem(
                        "morefusion-theme",
                        event.target.value
                      );
                    } catch {}
                  }}
                >
                  <option value="system">System</option>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                </select>
              </label>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
