import { ArrowUpRight, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  priority?: boolean;
  onOpenLightbox?: (project: Project) => void;
}

export function ProjectCard({
  project,
  priority = false,
  onOpenLightbox,
}: ProjectCardProps) {
  const artworkImage = (
    <div className="relative overflow-hidden bg-[#F3F1EC]">
      <Image
        src={project.heroImage}
        alt={project.alt}
        width={project.width}
        height={project.height}
        priority={priority}
        className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.014]"
      />
      {onOpenLightbox && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center bg-[#FAF9F6]/90 text-[#18181B] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
      )}
    </div>
  );

  return (
    <article className="group" data-testid={`project-card-${project.slug}`}>
      {onOpenLightbox ? (
        <button
          type="button"
          onClick={() => onOpenLightbox(project)}
          aria-label={`Inspect ${project.title} in lightbox`}
          className="block w-full cursor-zoom-in text-left"
        >
          {artworkImage}
        </button>
      ) : (
        <Link href={`/work/${project.slug}`} className="block">
          {artworkImage}
        </Link>
      )}

      <div className="flex items-baseline justify-between gap-4 pt-3.5">
        <div>
          <h3 className="font-serif text-2xl leading-snug tracking-[-0.015em] text-[#18181B]">
            <Link
              href={`/work/${project.slug}`}
              className="transition-colors hover:text-[#A8543B]"
            >
              {project.title}
            </Link>
          </h3>
          <p className="mt-0.5 text-xs text-[#6B6A65]">{project.client}</p>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1">
          <span className="text-xs tracking-wide text-[#6B6A65] tabular-nums">
            {project.category} · {project.year}
          </span>
          {onOpenLightbox && (
            <Link
              href={`/work/${project.slug}`}
              className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#A8543B] transition-colors hover:text-[#18181B]"
            >
              <span>Case Study</span>
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
