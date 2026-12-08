import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import {
  getAdjacentProjects,
  getAllProjects,
  getProjectBySlug,
} from "@/data/projects";

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);
  const isPortraitOrSquare = project.width <= project.height;

  return (
    <article className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
      {/* Header */}
      <header className="pt-12 pb-10 lg:pt-16 lg:pb-12">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#6B6A65] transition-colors hover:text-[#18181B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Back to Work</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs uppercase tracking-[0.16em] text-[#A8543B] tabular-nums">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.06] tracking-[-0.02em] text-[#18181B] sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
          </div>

          <p className="text-sm leading-relaxed text-[#6B6A65] sm:text-base lg:col-span-4">
            {project.summary}
          </p>
        </div>
      </header>

      {/* Framed Hero Artwork */}
      <section aria-label="Hero Artwork" className="pb-12">
        <div className="flex justify-center bg-[#F3F1EC] p-4 sm:p-8 lg:p-14">
          <Image
            src={project.heroImage}
            alt={project.alt}
            width={project.width}
            height={project.height}
            priority
            className={
              isPortraitOrSquare
                ? "block h-auto max-h-[78vh] w-auto max-w-full"
                : "block h-auto w-full max-w-5xl"
            }
          />
        </div>
      </section>

      {/* Metadata Grid */}
      <section
        aria-label="Commission Metadata"
        className="grid grid-cols-2 gap-6 border-y border-[#E6E3DC] py-8 sm:grid-cols-3 lg:grid-cols-5"
      >
        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Client
          </p>
          <p className="mt-1.5 text-sm font-medium text-[#18181B]">
            {project.client}
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Role
          </p>
          <p className="mt-1.5 text-sm text-[#18181B]">{project.role}</p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Year
          </p>
          <p className="mt-1.5 text-sm text-[#18181B] tabular-nums">
            {project.year}
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Deliverables
          </p>
          <ul className="mt-1.5 space-y-0.5 text-sm text-[#18181B]">
            {project.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Tools
          </p>
          <ul className="mt-1.5 space-y-0.5 text-sm text-[#18181B]">
            {project.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Creative Brief */}
      <Reveal>
        <section
          aria-labelledby="creative-brief-heading"
          className="grid grid-cols-1 gap-8 py-16 lg:grid-cols-12 lg:py-24"
        >
          <div className="lg:col-span-4">
            <h2
              id="creative-brief-heading"
              className="font-serif text-3xl tracking-[-0.02em] text-[#18181B]"
            >
              Creative Brief
            </h2>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-[#6B6A65] lg:col-span-8">
            {project.creativeBrief.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Visual Process (3 Stages) */}
      <section
        aria-labelledby="visual-process-heading"
        className="border-t border-[#E6E3DC] py-16 lg:py-24"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#6B6A65]">
              Studio Workflow
            </p>
            <h2
              id="visual-process-heading"
              className="mt-2 font-serif text-3xl tracking-[-0.02em] text-[#18181B]"
            >
              Visual Process
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#6B6A65]">
            Three structured milestones from initial composition studies through
            color calibration and final press artwork.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-3 lg:gap-10">
          {project.process.map((stage, index) => (
            <Reveal key={stage.step} delay={index * 0.06}>
              <figure>
                <div className="bg-[#F3F1EC] p-3">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    width={stage.width}
                    height={stage.height}
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="pt-4">
                  <p className="text-xs font-medium tracking-[0.14em] text-[#A8543B] tabular-nums">
                    {stage.step}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-[#18181B]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B6A65]">
                    {stage.description}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        {/* Detail Crops */}
        <div className="mt-20 border-t border-[#E6E3DC] pt-14">
          <p className="mb-8 text-xs uppercase tracking-[0.16em] text-[#6B6A65]">
            Detail &amp; Brushwork Studies
          </p>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-14">
            {project.detailCrops.map((crop, index) => (
              <Reveal key={crop.label} delay={index * 0.06}>
                <figure>
                  <div className="bg-[#F3F1EC]">
                    <Image
                      src={crop.image}
                      alt={crop.alt}
                      width={crop.width}
                      height={crop.height}
                      className="block h-auto w-full"
                    />
                  </div>
                  <figcaption className="pt-3.5">
                    <p className="text-xs font-medium text-[#18181B]">
                      {crop.label}
                    </p>
                    <p className="mt-1 text-sm text-[#6B6A65]">
                      {crop.caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Previous / Next Navigation */}
      <nav
        aria-label="Adjacent Projects"
        className="grid grid-cols-1 gap-8 border-t border-[#E6E3DC] py-14 sm:grid-cols-2 lg:py-16"
      >
        <Link
          href={`/work/${previous.slug}`}
          className="group flex flex-col items-start"
        >
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#6B6A65] transition-colors group-hover:text-[#A8543B]">
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Previous Project</span>
          </span>
          <span className="mt-2 font-serif text-2xl tracking-[-0.015em] text-[#18181B] transition-colors group-hover:text-[#A8543B] sm:text-3xl">
            {previous.title}
          </span>
          <span className="mt-1 text-xs text-[#6B6A65] tabular-nums">
            {previous.category} · {previous.year}
          </span>
        </Link>

        <Link
          href={`/work/${next.slug}`}
          className="group flex flex-col items-start sm:items-end sm:text-right"
        >
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#6B6A65] transition-colors group-hover:text-[#A8543B]">
            <span>Next Project</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
          <span className="mt-2 font-serif text-2xl tracking-[-0.015em] text-[#18181B] transition-colors group-hover:text-[#A8543B] sm:text-3xl">
            {next.title}
          </span>
          <span className="mt-1 text-xs text-[#6B6A65] tabular-nums">
            {next.category} · {next.year}
          </span>
        </Link>
      </nav>
    </article>
  );
}
