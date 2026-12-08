"use client";

import { motion, useReducedMotion } from "framer-motion";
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
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return projects;
    }
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  const leftColumn = filteredProjects.filter((_, index) => index % 2 === 0);
  const rightColumn = filteredProjects.filter((_, index) => index % 2 === 1);

  const openLightboxForProject = (project: Project) => {
    const index = filteredProjects.findIndex(
      (item) => item.slug === project.slug
    );
    setLightboxIndex(index >= 0 ? index : 0);
  };

  return (
    <div>
      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[#E6E3DC] pb-4"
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
              }}
              className={`relative pb-1.5 text-sm transition-colors ${
                isSelected
                  ? "font-medium text-[#18181B]"
                  : "text-[#6B6A65] hover:text-[#18181B]"
              }`}
            >
              {category}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#A8543B]"
                />
              )}
            </button>
          );
        })}

        <span className="ml-auto text-xs text-[#6B6A65] tabular-nums">
          {String(filteredProjects.length).padStart(2, "0")}{" "}
          {filteredProjects.length === 1 ? "work" : "works"}
        </span>
      </div>

      {/* Responsive Asymmetric / Masonry 2-Column Grid */}
      <motion.div
        key={selectedCategory}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="mt-12 grid grid-cols-1 gap-y-14 md:grid-cols-2 md:gap-x-12 lg:gap-x-16"
      >
        <div className="space-y-14 lg:space-y-20">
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
          <div className="space-y-14 md:pt-14 lg:space-y-20">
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

      <LightboxModal
        projects={filteredProjects}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
      />
    </div>
  );
}
