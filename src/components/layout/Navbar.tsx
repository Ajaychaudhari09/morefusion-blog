"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Icons } from "@/lib/icons";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Tools", href: "/tools" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled ? "nav-scrolled" : "nav-default"
      )}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div
          className={cn(
            "flex items-center justify-between px-6 py-2 rounded-2xl transition-all duration-500"
          )}
        >
          <Link href="/" className="flex items-center gap-3 group">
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
            <button className="w-10 h-10 neumorphism flex items-center justify-center text-text-secondary hover:text-primary hover:scale-110 transition-all">
              <Icons.search className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden w-10 h-10 neumorphism flex items-center justify-center text-text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <Icons.close className="w-5 h-5" /> : <Icons.menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "mx-6 mt-4 overflow-hidden md:hidden transition-all duration-500 ease-in-out",
          isOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        )}
      >
        <div className="glassmorphism rounded-3xl p-6 flex flex-col gap-4">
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
        </div>
      </div>
    </nav>
  );
}

