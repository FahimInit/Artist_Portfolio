"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BookOpen, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { artistData } from "@/data/artist";

const navChapters = [
  { href: "/", numeral: "I.", label: "Art Book", page: "p. 01" },
  { href: "/work", numeral: "II.", label: "Work", page: "p. 08" },
  { href: "/about", numeral: "III.", label: "About", page: "p. 16" },
  { href: "/contact", numeral: "IV.", label: "Contact", page: "p. 20" },
];

export function Header() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;
  const prefersReducedMotion = useReducedMotion();

  // Lock body scroll and close on Escape when drawer is open
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/work") {
      return pathname === "/work" || pathname.startsWith("/work/");
    }
    return pathname === href;
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E6E3DC] bg-[#FAF9F6]/94 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 text-[#18181B] transition-colors hover:text-[#A8543B]"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-7 w-7 items-center justify-center border border-[#E6E3DC] bg-[#F3F1EC] text-[#18181B] transition-colors group-hover:border-[#A8543B] group-hover:text-[#A8543B]"
              >
                <BookOpen className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
              <span className="font-serif text-2xl tracking-[-0.02em]">
                {artistData.name}
              </span>
            </Link>

            <span className="hidden border border-[#E6E3DC] bg-[#F3F1EC] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6A65] sm:inline-block">
              Monograph IV
            </span>
          </div>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {navChapters.map((chapter) => {
              const active = isActive(chapter.href);
              return (
                <Link
                  key={chapter.href}
                  href={chapter.href}
                  className={`relative inline-flex items-baseline gap-1.5 py-1.5 text-sm transition-colors ${
                    active
                      ? "font-medium text-[#18181B]"
                      : "text-[#6B6A65] hover:text-[#18181B]"
                  }`}
                >
                  <span className="font-mono text-[10px] text-[#A8543B]">
                    {chapter.numeral}
                  </span>
                  <span>{chapter.label}</span>
                  {active && (
                    <motion.span
                      layoutId="headerChapterLine"
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#A8543B]"
                    />
                  )}
                </Link>
              );
            })}

            <span aria-hidden="true" className="h-4 w-px bg-[#E6E3DC]" />

            <Link
              href="/contact#commission-form"
              className="inline-flex items-center gap-1.5 border border-[#A8543B] bg-[#A8543B] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#FAF9F6] transition-colors hover:border-[#18181B] hover:bg-[#18181B]"
            >
              <span>Commission Inquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpenForPath(pathname)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-drawer"
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E6E3DC] bg-[#F3F1EC] text-[#18181B] transition-colors hover:border-[#A8543B] hover:text-[#A8543B] md:hidden"
          >
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Monograph Table of Contents"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="paper-grain fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF9F6] p-6 sm:p-10 md:hidden"
          >
            <div className="flex h-10 items-center justify-between border-b border-[#E6E3DC] pb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8543B]">
                  Table of Contents · Folio IV
                </p>
                <Link
                  href="/"
                  onClick={() => setOpenForPath(null)}
                  className="font-serif text-2xl tracking-[-0.02em] text-[#18181B]"
                >
                  {artistData.name}
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setOpenForPath(null)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#E6E3DC] bg-[#F3F1EC] text-[#18181B] transition-colors hover:border-[#18181B]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <nav
              aria-label="Mobile Menu Links"
              className="flex flex-col gap-5 py-8"
            >
              {navChapters.map((chapter) => {
                const active = isActive(chapter.href);
                return (
                  <Link
                    key={chapter.href}
                    href={chapter.href}
                    onClick={() => setOpenForPath(null)}
                    className={`flex items-baseline gap-3 transition-colors ${
                      active ? "text-[#A8543B]" : "text-[#18181B]"
                    }`}
                  >
                    <span className="font-mono text-xs text-[#A8543B]">
                      {chapter.numeral}
                    </span>
                    <span className="font-serif text-4xl tracking-[-0.02em]">
                      {chapter.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex-1 border-b border-dotted border-[#D4D0C7]"
                    />
                    <span className="font-mono text-xs text-[#6B6A65] tabular-nums">
                      {chapter.page}
                    </span>
                  </Link>
                );
              })}

              <div className="mt-4 border-t border-[#E6E3DC] pt-6">
                <Link
                  href="/contact#commission-form"
                  onClick={() => setOpenForPath(null)}
                  className="inline-flex w-full items-center justify-between border border-[#18181B] bg-[#18181B] px-5 py-3.5 text-sm font-medium text-[#FAF9F6]"
                >
                  <span>Commission Inquiry</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </nav>

            <div className="space-y-2 border-t border-[#E6E3DC] pt-5 text-xs text-[#6B6A65]">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#A8543B]"
                />
                {artistData.availability}
              </p>
              <p className="font-mono text-xs">{artistData.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
