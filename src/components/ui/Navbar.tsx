"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";

const NAV_LINKS = [
  { label: "Systems", href: "#systems" },
  { label: "Archive", href: "#archive" },
  { label: "Endgame", href: "#footer" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/[0.06] bg-[rgba(8,8,10,0.82)] backdrop-blur-2xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10 md:py-5">
        {/* Brand */}
        <Link
          href="/"
          id="nav-brand"
          className="group flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-foreground transition-opacity hover:opacity-80"
        >
          <span className="relative flex h-2 w-2 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent shadow-[0_0_14px_rgba(201,152,31,0.9)]" />
          </span>
          <span className="hidden sm:block">Stark</span>
          <span className="text-white/30">/</span>
          <span className="text-accent/80 hidden sm:block">Industries</span>
          <span className="sm:hidden">SI</span>
        </Link>

        {/* Nav links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative font-mono text-[10px] uppercase tracking-[0.26em] text-zinc-500 transition-colors duration-200 hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-[width] after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          id="nav-cta"
          href="#systems"
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-foreground backdrop-blur-md transition-all duration-250 hover:border-accent/40 hover:bg-accent/[0.07] hover:text-accent active:translate-y-[1px]"
        >
          Engage
          <ArrowUpRight
            size={12}
            weight="bold"
            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </a>
      </div>
    </header>
  );
}
