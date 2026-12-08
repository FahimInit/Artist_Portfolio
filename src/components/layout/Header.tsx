"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { artistData } from "@/data/artist";

const navLinks = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Close mobile drawer when pathname changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Lock body scroll and close on Escape when drawer is open
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/work") {
      return pathname === "/work" || pathname.startsWith("/work/");
    }
    return pathname === href;
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E6E3DC] bg-[#FAF9F6]/92 backdrop-blur-sm">
        <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-6 sm:px-10 lg:px-16">
          <Link
            href="/"
            className="font-serif text-2xl tracking-[-0.02em] text-[#18181B] transition-colors hover:text-[#A8543B]"
          >
            {artistData.name}
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-sm transition-colors ${
                    active
                      ? "font-medium text-[#18181B]"
                      : "text-[#6B6A65] hover:text-[#18181B]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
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
              className="inline-flex items-center gap-1 text-sm font-medium text-[#A8543B] transition-colors hover:text-[#18181B]"
            >
              <span>Commission Inquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-drawer"
            className="inline-flex h-10 w-10 items-center justify-center text-[#18181B] transition-colors hover:text-[#A8543B] md:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF9F6] p-6 sm:p-10 md:hidden"
          >
            <div className="flex h-10 items-center justify-between">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="font-serif text-2xl tracking-[-0.02em] text-[#18181B]"
              >
                {artistData.name}
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center text-[#18181B] transition-colors hover:text-[#A8543B]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav
              aria-label="Mobile Menu Links"
              className="flex flex-col gap-6 py-10"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`font-serif text-4xl tracking-[-0.02em] transition-colors ${
                      active ? "text-[#A8543B]" : "text-[#18181B]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="mt-4 border-t border-[#E6E3DC] pt-6">
                <Link
                  href="/contact#commission-form"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 font-serif text-3xl text-[#A8543B]"
                >
                  <span>Commission Inquiry</span>
                  <ArrowUpRight className="h-5 w-5" strokeWidth={1.5} />
                </Link>
              </div>
            </nav>

            <div className="space-y-2 border-t border-[#E6E3DC] pt-6 text-xs text-[#6B6A65]">
              <p className="flex items-center gap-2 uppercase tracking-[0.14em]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#A8543B]"
                />
                {artistData.availability}
              </p>
              <p>{artistData.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
