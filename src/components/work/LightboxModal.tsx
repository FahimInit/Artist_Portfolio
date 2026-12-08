"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Project } from "@/data/projects";

interface LightboxModalProps {
  projects: Project[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  projects,
  activeIndex,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [zoomed, setZoomed] = useState(false);
  const isOpen = activeIndex !== null && projects[activeIndex] !== undefined;
  const activeProject = isOpen ? projects[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setZoomed(false);
        onClose();
      } else if (event.key === "ArrowLeft") {
        setZoomed(false);
        onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
      } else if (event.key === "ArrowRight") {
        setZoomed(false);
        onSelectIndex((activeIndex + 1) % projects.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, projects.length, onClose, onSelectIndex]);

  const handlePrevious = () => {
    if (activeIndex === null) return;
    setZoomed(false);
    onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    setZoomed(false);
    onSelectIndex((activeIndex + 1) % projects.length);
  };

  return (
    <AnimatePresence>
      {isOpen && activeProject && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Artwork preview: ${activeProject.title}`}
          data-testid="lightbox-modal"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#FAF9F6]/97 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] text-[#6B6A65] tabular-nums">
              <span>
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
              <span className="hidden text-[#A8543B] sm:inline">
                PLATE {activeProject.plateNumber}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                aria-pressed={zoomed}
                className={`inline-flex h-10 items-center gap-1.5 whitespace-nowrap border px-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  zoomed
                    ? "border-[#A8543B] bg-[#A8543B] text-[#FAF9F6]"
                    : "border-[#E6E3DC] bg-[#FAF9F6] text-[#18181B] hover:border-[#18181B]"
                }`}
              >
                {zoomed ? (
                  <>
                    <ZoomOut className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>1× Fit</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.5} />
                    <span>1.6× Zoom</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setZoomed(false);
                  onClose();
                }}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#E6E3DC] bg-[#FAF9F6] text-[#18181B] transition-colors hover:border-[#18181B]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="relative mx-auto flex min-h-0 w-full max-w-[1280px] flex-1 items-center justify-between gap-2 py-4 sm:gap-6">
            <button
              type="button"
              onClick={handlePrevious}
              aria-label="Previous artwork"
              disabled={projects.length <= 1}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#E6E3DC] bg-[#FAF9F6] text-[#18181B] transition-colors hover:border-[#18181B] disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>

            {zoomed ? (
              <div className="h-full min-h-0 flex-1 overflow-auto border border-[#E6E3DC] bg-[#F3F1EC]/60 p-4 text-center">
                <Image
                  key={`${activeProject.slug}-zoomed`}
                  src={activeProject.heroImage}
                  alt={activeProject.alt}
                  width={activeProject.width}
                  height={activeProject.height}
                  onClick={() => setZoomed(false)}
                  className="mx-auto block h-[116vh] w-auto max-w-none cursor-zoom-out object-contain"
                />
              </div>
            ) : (
              <div className="flex h-full min-h-0 flex-1 items-center justify-center overflow-hidden">
                <Image
                  key={`${activeProject.slug}-fit`}
                  src={activeProject.heroImage}
                  alt={activeProject.alt}
                  width={activeProject.width}
                  height={activeProject.height}
                  onClick={() => setZoomed(true)}
                  className="max-h-[72vh] w-auto max-w-full cursor-zoom-in object-contain"
                />
              </div>
            )}

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next artwork"
              disabled={projects.length <= 1}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#E6E3DC] bg-[#FAF9F6] text-[#18181B] transition-colors hover:border-[#18181B] disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mx-auto flex w-full max-w-[1280px] flex-col items-start justify-between gap-3 border-t border-[#E6E3DC] pt-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-serif text-2xl tracking-[-0.015em] text-[#18181B]">
                {activeProject.title}
              </h2>
              <p className="text-xs text-[#6B6A65] tabular-nums">
                {activeProject.client} — {activeProject.category} ·{" "}
                {activeProject.year}
              </p>
            </div>

            <Link
              href={`/work/${activeProject.slug}`}
              onClick={() => {
                setZoomed(false);
                onClose();
              }}
              className="inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#A8543B] transition-colors hover:text-[#18181B]"
            >
              <span>View Full Case Study</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
