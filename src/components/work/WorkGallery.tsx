"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  PROJECT_CATEGORIES,
  type Project,
  type ProjectFilterCategory,
} from "@/data/projects";
import { LightboxModal } from "./LightboxModal";
import { ProjectCard } from "./ProjectCard";

interface WorkGalleryProps {
  projects: Project[];
}

export function WorkGallery({ projects }: WorkGalleryProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectFilterCategory>("All");
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");
  const [hoveredIndexSlug, setHoveredIndexSlug] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return projects;
    }
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  // Height-balanced 2-column masonry distribution so bottom edges align naturally
  const { leftColumn, rightColumn } = useMemo(() => {
    const left: Project[] = [];
    const right: Project[] = [];
    let leftHeight = 0;
    let rightHeight = filteredProjects.length > 1 ? 0.14 : 0; // Account for subtle right stagger

    for (const project of filteredProjects) {
      const cardRatio = project.height / project.width + 0.28;
      if (leftHeight <= rightHeight) {
        left.push(project);
        leftHeight += cardRatio;
      } else {
        right.push(project);
        rightHeight += cardRatio;
      }
    }

    return { leftColumn: left, rightColumn: right };
  }, [filteredProjects]);

  const previewProject =
    filteredProjects.find((item) => item.slug === hoveredIndexSlug) ??
    filteredProjects[0] ??
    null;

  const openLightboxForProject = (project: Project) => {
    const index = filteredProjects.findIndex(
      (item) => item.slug === project.slug
    );
    setLightboxIndex(index >= 0 ? index : 0);
  };

  return (
    <div>
      {/* Category Filter Bar + View Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E3DC] pb-4">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                  setHoveredIndexSlug(null);
                }}
                className={`relative pb-1.5 text-sm transition-colors ${
                  isSelected
                    ? "font-medium text-[#18181B]"
                    : "text-[#6B6A65] hover:text-[#18181B]"
                }`}
              >
                {category}
                {isSelected && (
                  <motion.span
                    layoutId="workFilterActive"
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#A8543B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-[#6B6A65] tabular-nums">
            {String(filteredProjects.length).padStart(2, "0")}{" "}
            {filteredProjects.length === 1 ? "work" : "works"}
          </span>

          <div
            role="group"
            aria-label="Gallery View Mode"
            className="inline-flex border border-[#E6E3DC] bg-[#F3F1EC] p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                viewMode === "grid"
                  ? "bg-[#FAF9F6] text-[#18181B]"
                  : "text-[#6B6A65] hover:text-[#18181B]"
              }`}
            >
              <LayoutGrid className="h-3 w-3" strokeWidth={1.5} />
              <span>Plate Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              aria-pressed={viewMode === "index"}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                viewMode === "index"
                  ? "bg-[#FAF9F6] text-[#18181B]"
                  : "text-[#6B6A65] hover:text-[#18181B]"
              }`}
            >
              <List className="h-3 w-3" strokeWidth={1.5} />
              <span>Curator Index</span>
            </button>
          </div>
        </div>
      </div>

      {viewMode === "grid" ? (
        <motion.div
          key={`grid-${selectedCategory}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-y-14 md:grid-cols-2 md:gap-x-10 lg:gap-x-14"
        >
          <div className="space-y-14 lg:space-y-16">
            {leftColumn.map((project, idx) => (
              <ProjectCard
                key={project.slug}
                project={project}
                priority={idx === 0}
                onOpenLightbox={openLightboxForProject}
              />
            ))}
          </div>

          {rightColumn.length > 0 && (
            <div className="space-y-14 md:pt-10 lg:space-y-16">
              {rightColumn.map((project, idx) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  priority={idx === 0}
                  onOpenLightbox={openLightboxForProject}
                />
              ))}
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div
          key={`index-${selectedCategory}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid grid-cols-1 items-start gap-8 md:grid-cols-12 lg:gap-12"
        >
          {/* Curator Ledger Rows */}
          <div className="divide-y divide-[#E6E3DC] border-b border-[#E6E3DC] md:col-span-7">
            {filteredProjects.map((project) => {
              const active = previewProject?.slug === project.slug;
              return (
                <div
                  key={project.slug}
                  onMouseEnter={() => setHoveredIndexSlug(project.slug)}
                  onFocus={() => setHoveredIndexSlug(project.slug)}
                  className={`group flex flex-col justify-between gap-3 py-5 transition-colors sm:flex-row sm:items-center ${
                    active
                      ? "bg-[#F3F1EC]/65 px-3"
                      : "px-2 hover:bg-[#F3F1EC]/45"
                  }`}
                >
                  <div className="flex min-w-0 items-baseline gap-3.5">
                    <span className="shrink-0 font-mono text-xs text-[#A8543B] tabular-nums">
                      {project.plateNumber}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-serif text-2xl text-[#18181B]">
                        <Link
                          href={`/work/${project.slug}`}
                          className="transition-colors hover:text-[#A8543B]"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="truncate text-xs text-[#6B6A65]">
                        {project.client} · {project.category} · {project.year}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => openLightboxForProject(project)}
                      className="whitespace-nowrap border border-[#E6E3DC] bg-[#FAF9F6] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#18181B] transition-colors hover:border-[#18181B]"
                    >
                      Quick View
                    </button>
                    <Link
                      href={`/work/${project.slug}`}
                      aria-label={`Open ${project.title} case study`}
                      className="inline-flex h-7 w-7 items-center justify-center border border-[#E6E3DC] bg-[#FAF9F6] text-[#A8543B] transition-colors hover:border-[#A8543B]"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Framed Preview Plate */}
          {previewProject && (
            <div className="hidden border border-[#E6E3DC] bg-[#F3F1EC] p-5 md:sticky md:top-24 md:col-span-5 md:block lg:p-6">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
                <span className="text-[#A8543B]">
                  PREVIEW · PLATE {previewProject.plateNumber}
                </span>
                <span>{previewProject.folioPages}</span>
              </div>

              <Link
                href={`/work/${previewProject.slug}`}
                className="flex aspect-square items-center justify-center bg-[#FAF9F6] p-4"
              >
                <Image
                  src={previewProject.heroImage}
                  alt={previewProject.alt}
                  width={previewProject.width}
                  height={previewProject.height}
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </Link>

              <p className="mt-4 font-serif text-lg leading-snug italic text-[#18181B]">
                “{previewProject.curatorNote}”
              </p>
            </div>
          )}
        </motion.div>
      )}

      <LightboxModal
        projects={filteredProjects}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
      />
    </div>
  );
}
