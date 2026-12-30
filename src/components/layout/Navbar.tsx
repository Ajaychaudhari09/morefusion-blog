"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import BrandMark from "./BrandMark";
import { usePathname } from "next/navigation";
import DimensionalIcon from "@/components/ui/DimensionalIcon";
import { Icons } from "@/lib/icons";

const mainLinks = [
  { label: "Articles", href: "/blog", icon: "newspaper" },
  { label: "Movies", href: "/blog/film", icon: "movies" },
  { label: "Web series", href: "/blog/drama", icon: "tv" },
  { label: "Comics", href: "/comics", icon: "comics" },
  { label: "Tools", href: "/tools", icon: "tool" },
  { label: "PDF", href: "/pdf-tools", icon: "files" },
];
const moreLinks = [
  {label:"Projects",href:"/projects",Icon:Icons.box,detail:"What we build"},
  {label:"Store",href:"/store",Icon:Icons.shoppingCart,detail:"Digital resources"},
  {label:"About",href:"/about",Icon:Icons.info,detail:"Meet MoreFusion"},
  {label:"Contact",href:"/contact",Icon:Icons.mail,detail:"Send feedback"},
  {label:"Support",href:"/faq",Icon:Icons.support,detail:"Find help"},
  {label:"Account",href:"/account",Icon:Icons.user,detail:"Your library"},
  {label:"Studio",href:"/admin",Icon:Icons.edit,detail:"Editorial workspace"},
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
          <BrandMark/>
          <span className="brand-name">MoreFusion</span>
          <span className="wordmark-dot">.</span>
        </Link>

        <div className="site-sections">
          {mainLinks.map(({ label, href, icon }) => {
            const matches = pathname === href || pathname.startsWith(href + "/");
            const isActive = matches && (href !== "/blog" || !["/blog/film","/blog/drama"].some(section => pathname === section || pathname.startsWith(section + "/")));
            return (
              <Link
                key={href}
                href={href}
                prefetch={href === "/blog" ? true : undefined}
                className="nav-link-pill"
                aria-current={isActive ? "page" : undefined}
              >
                <span className="nav-symbol"><DimensionalIcon name={icon}/></span>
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
            <Icons.search size={19} className="nav-icon" aria-hidden="true" />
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
              <Icons.grid size={19} className="nav-icon" aria-hidden="true" />
              <span>More</span><Icons.chevronDown size={14} className="nav-more-arrow" aria-hidden="true"/>
            </summary>
            <div className="site-menu">
              <p className="nav-menu-heading">Explore MoreFusion</p>
              <div className="site-menu-secondary">
              {moreLinks.map(({label, href, Icon, detail}) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  onClick={() => {
                    if (menu.current) menu.current.open = false;
                  }}
                >
                  <span className="nav-menu-symbol"><Icon size={19} aria-hidden="true" /></span><span className="nav-menu-copy"><strong>{label}</strong><small>{detail}</small></span>
                </Link>
              ))}
              </div>
              <label>
                <span className="nav-appearance"><Icons.settings size={17} aria-hidden="true"/> Appearance</span>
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
