"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Tools", href: "/tools" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const blogCategories = [
  { name: "AI & Tech", href: "/blog/ai" },
  { name: "Coding & Dev", href: "/blog/coding" },
  { name: "Tech News", href: "/blog/news" },
  { name: "Entertainment", href: "/blog/drama" },
  { name: "General", href: "/blog/general" }
];

const toolCategories = [
  { name: "Calculators", href: "/tools#calculator" },
  { name: "Generators", href: "/tools#generator" },
  { name: "Formatters", href: "/tools#formatter" },
  { name: "Converters", href: "/tools#converter" },
  { name: "Developer Tools", href: "/tools#developer" },
  { name: "SEO Tools", href: "/tools#seo" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdown on Escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "nav-scrolled" : "nav-default"
      )}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between px-6 py-2 rounded-2xl transition-all duration-300">
          <Link href="/" className="flex items-center gap-3 group" aria-label="MoreFusion Home">
            <div className="w-10 h-10 liquid-morphism flex items-center justify-center text-white font-black text-xl rounded-xl group-hover:scale-110 transition-transform">
              M
            </div>
            <span className="text-2xl font-black tracking-tighter text-gradient">
              MoreFusion
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-bold tracking-tight transition-all duration-300 hover:text-secondary relative group/link",
                  pathname === link.href ? "text-primary" : "text-text-secondary"
                )}
              >
                {link.name}
                <div className={cn(
                  "absolute -bottom-1 left-0 h-0.5 bg-secondary transition-all duration-300",
                  pathname === link.href ? "w-full" : "w-0 group-hover/link:w-full"
                )} />
              </Link>
            ))}

            {/* Categories Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={cn(
                  "text-sm font-bold tracking-tight transition-all duration-300 hover:text-secondary flex items-center gap-1 cursor-pointer",
                  isDropdownOpen ? "text-primary" : "text-text-secondary"
                )}
                aria-haspopup="true"
                aria-expanded={isDropdownOpen}
                aria-label="Toggle categories menu"
              >
                Categories
                <Icons.chevronDown className={cn("w-4 h-4 transition-transform duration-300", isDropdownOpen && "rotate-180")} />
              </button>

              {isDropdownOpen && (
                <div className="absolute right-0 mt-3 w-[520px] bg-white rounded-2xl shadow-xl border border-slate-100 p-6 grid grid-cols-2 gap-8 z-50 animate-fade-in">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-1.5">
                      <Icons.bookOpen className="w-3.5 h-3.5" />
                      Blog Categories
                    </div>
                    <ul className="space-y-1">
                      {blogCategories.map((cat) => (
                        <li key={cat.href}>
                          <Link
                            href={cat.href}
                            className="block text-sm font-semibold text-text-secondary hover:text-primary hover:bg-slate-50 px-3 py-2 rounded-lg transition-all"
                            onClick={() => setIsDropdownOpen(false)}
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-1.5">
                      <Icons.tool className="w-3.5 h-3.5" />
                      Tool Categories
                    </div>
                    <ul className="space-y-1">
                      {toolCategories.map((cat) => (
                        <li key={cat.href}>
                          <Link
                            href={cat.href}
                            className="block text-sm font-semibold text-text-secondary hover:text-primary hover:bg-slate-50 px-3 py-2 rounded-lg transition-all"
                            onClick={() => setIsDropdownOpen(false)}
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/search"
              className="w-12 h-12 neumorphism flex items-center justify-center text-text-secondary hover:text-primary hover:scale-110 transition-all"
              aria-label="Search posts and tools"
            >
              <Icons.search className="w-5 h-5" />
            </Link>
          </div>

          {/* Mobile Toggle & Search */}
          <div className="flex items-center gap-3 md:hidden">
            <Link
              href="/search"
              className="w-12 h-12 neumorphism flex items-center justify-center text-text-secondary hover:text-primary transition-all"
              aria-label="Search posts and tools"
            >
              <Icons.search className="w-5 h-5" />
            </Link>
            <button
              className="w-12 h-12 neumorphism flex items-center justify-center text-text-primary"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close main navigation menu" : "Open main navigation menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <Icons.close className="w-5 h-5" /> : <Icons.menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "mx-6 mt-4 overflow-hidden md:hidden transition-all duration-500 ease-in-out",
          isOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        )}
      >
        <div className="glassmorphism rounded-3xl p-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto bg-white border border-slate-100 shadow-xl">
          {/* Main Links */}
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-lg font-black p-4 rounded-2xl transition-all",
                pathname === link.href 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "hover:bg-primary/5 text-text-secondary"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          
          {/* Mobile Categories - Blog */}
          <div className="border-t border-slate-100 pt-4">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400 px-4 mb-2 flex items-center gap-1.5">
              <Icons.bookOpen className="w-3.5 h-3.5" />
              Blog Categories
            </div>
            <div className="grid grid-cols-2 gap-2 px-2">
              {blogCategories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="text-sm font-semibold p-2.5 rounded-xl hover:bg-slate-50 text-text-secondary"
                  onClick={() => setIsOpen(false)}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Categories - Tools */}
          <div className="border-t border-slate-100 pt-4">
            <div className="text-xs font-bold uppercase tracking-widest text-slate-400 px-4 mb-2 flex items-center gap-1.5">
              <Icons.tool className="w-3.5 h-3.5" />
              Tool Categories
            </div>
            <div className="grid grid-cols-2 gap-2 px-2">
              {toolCategories.map((cat) => (
                <Link
                  key={cat.href}
                  href={cat.href}
                  className="text-sm font-semibold p-2.5 rounded-xl hover:bg-slate-50 text-text-secondary"
                  onClick={() => setIsOpen(false)}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
