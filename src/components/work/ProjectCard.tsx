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
    <div className="relative overflow-hidden bg-[#F3F1EC] p-3.5 sm:p-4">
      <div className="overflow-hidden">
        <Image
          src={project.heroImage}
          alt={project.alt}
          width={project.width}
          height={project.height}
          priority={priority}
          className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.016]"
        />
      </div>
      {onOpenLightbox && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-6 bottom-6 inline-flex h-8 w-8 items-center justify-center border border-[#E6E3DC] bg-[#FAF9F6]/95 text-[#18181B] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.5} />
        </span>
      )}
    </div>
  );

  return (
    <article
      className="group border border-[#E6E3DC] bg-[#FAF9F6] p-4 transition-colors hover:border-[#18181B]"
      data-testid={`project-card-${project.slug}`}
    >
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
        <span className="text-[#A8543B] tabular-nums">
          PLATE {project.plateNumber}
        </span>
        <span className="tabular-nums">{project.folioPages}</span>
      </div>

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

      <div className="flex items-baseline justify-between gap-4 pt-4">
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

        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <span className="font-mono text-[11px] tracking-wide text-[#6B6A65] tabular-nums">
            {project.category} · {project.year}
          </span>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1 sm:flex">
              {project.palette.map((swatch) => (
                <span
                  key={swatch.hex}
                  title={swatch.name}
                  className="inline-block h-2.5 w-2.5 rounded-full border border-[#DEDAD0]"
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
            </div>
            {onOpenLightbox && (
              <Link
                href={`/work/${project.slug}`}
                className="inline-flex items-center gap-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#A8543B] transition-colors hover:text-[#18181B]"
              >
                <span>Case Study</span>
                <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
