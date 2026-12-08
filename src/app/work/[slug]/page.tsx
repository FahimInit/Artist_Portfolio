import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { PigmentPaletteStrip } from "@/components/work/PigmentPaletteStrip";
import { ProcessComparisonSlider } from "@/components/work/ProcessComparisonSlider";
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
  "use cache";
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
  "use cache";
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);
  const isPortraitOrSquare = project.width <= project.height;

  return (
    <article className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
      {/* Monograph Plate Header */}
      <header className="pt-12 pb-10 lg:pt-16 lg:pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6B6A65] transition-colors hover:text-[#18181B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Back to Archive</span>
          </Link>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B6A65] tabular-nums">
            Monograph IV · Plate {project.plateNumber} of 06 ·{" "}
            {project.folioPages}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#A8543B] tabular-nums">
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

      {/* Framed Hero Plate */}
      <section aria-label="Hero Artwork" className="pb-10">
        <div className="border border-[#E6E3DC] bg-[#F3F1EC] p-4 sm:p-8 lg:p-14">
          <div className="flex justify-center">
            <Image
              src={project.heroImage}
              alt={project.alt}
              width={project.width}
              height={project.height}
              priority
              className={
                isPortraitOrSquare
                  ? "block h-auto max-h-[78vh] w-auto max-w-full shadow-[0_4px_18px_rgba(24,24,27,0.08)]"
                  : "block h-auto w-full max-w-5xl shadow-[0_4px_18px_rgba(24,24,27,0.08)]"
              }
            />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#DEDAD0] pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
            <span>{project.editionStamp}</span>
            <span>Fig. {project.plateNumber} · Archival Plate</span>
          </div>
        </div>
      </section>

      {/* Clickable Pigment Palette Strip */}
      <section
        aria-label="Pigment Swatches"
        className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B6A65]">
          Pigment Palette (Click to Copy Hex)
        </p>
        <PigmentPaletteStrip palette={project.palette} />
      </section>

      {/* Metadata Grid */}
      <section
        aria-label="Commission Metadata"
        className="grid grid-cols-2 gap-6 border-y border-[#E6E3DC] py-8 sm:grid-cols-3 lg:grid-cols-5"
      >
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Client
          </p>
          <p className="mt-1.5 text-sm font-medium text-[#18181B]">
            {project.client}
          </p>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Role
          </p>
          <p className="mt-1.5 text-sm text-[#18181B]">{project.role}</p>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Year
          </p>
          <p className="mt-1.5 font-mono text-sm text-[#18181B] tabular-nums">
            {project.year}
          </p>
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Deliverables
          </p>
          <ul className="mt-1.5 space-y-0.5 text-sm text-[#18181B]">
            {project.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Tools
          </p>
          <ul className="mt-1.5 space-y-0.5 text-sm text-[#18181B]">
            {project.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Creative Brief + Curator Note */}
      <Reveal>
        <section
          aria-labelledby="creative-brief-heading"
          className="grid grid-cols-1 gap-8 py-16 lg:grid-cols-12 lg:py-20"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8543B]">
              Curator Notes
            </p>
            <h2
              id="creative-brief-heading"
              className="mt-2 font-serif text-3xl tracking-[-0.02em] text-[#18181B]"
            >
              Creative Brief
            </h2>

            <blockquote className="mt-6 border-l-2 border-[#A8543B] pl-4 font-serif text-lg italic text-[#18181B]">
              “{project.curatorNote}”
            </blockquote>
          </div>

          <div className="space-y-5 text-base leading-relaxed text-[#6B6A65] lg:col-span-8">
            {project.creativeBrief.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Visual Process + Interactive Comparison Curtain */}
      <section
        aria-labelledby="visual-process-heading"
        className="border-t border-[#E6E3DC] py-16 lg:py-24"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8543B]">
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
            Peel back the studio layers interactively or examine each milestone
            plate in sequence.
          </p>
        </div>

        {/* Interactive Curtain Slider */}
        <div className="mb-16">
          <ProcessComparisonSlider
            sketchStage={project.process[0]}
            colorStage={project.process[1]}
            finalStage={project.process[2]}
          />
        </div>

        {/* 3 Numbered Milestone Cards */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-3">
          {project.process.map((stage, index) => (
            <Reveal key={stage.step} delay={index * 0.05} className="h-full">
              <figure className="flex h-full flex-col border border-[#E6E3DC] bg-[#FAF9F6] p-4">
                <div className="bg-[#F3F1EC] p-3">
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    width={stage.width}
                    height={stage.height}
                    className="block h-auto w-full"
                  />
                </div>
                <figcaption className="flex flex-1 flex-col pt-4">
                  <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#A8543B] tabular-nums">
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
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.16em] text-[#6B6A65]">
            Detail &amp; Brushwork Studies
          </p>

          <div className="grid grid-cols-1 items-stretch gap-10 md:grid-cols-2 lg:gap-14">
            {project.detailCrops.map((crop, index) => (
              <Reveal key={crop.label} delay={index * 0.05} className="h-full">
                <figure className="group flex h-full flex-col border border-[#E6E3DC] bg-[#FAF9F6] p-4">
                  <div className="overflow-hidden bg-[#F3F1EC]">
                    <Image
                      src={crop.image}
                      alt={crop.alt}
                      width={crop.width}
                      height={crop.height}
                      className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="flex flex-1 flex-col pt-4">
                    <p className="font-mono text-xs font-medium text-[#18181B]">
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

      {/* Previous / Next Folio Page-Turn Cards */}
      <nav
        aria-label="Adjacent Projects"
        className="grid grid-cols-1 gap-6 border-t border-[#E6E3DC] py-14 sm:grid-cols-2 lg:py-16"
      >
        <Link
          href={`/work/${previous.slug}`}
          className="group flex flex-col items-start border border-[#E6E3DC] bg-[#FAF9F6] p-6 transition-colors hover:border-[#18181B]"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65] transition-colors group-hover:text-[#A8543B]">
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Previous Project · Plate {previous.plateNumber}</span>
          </span>
          <span className="mt-2 font-serif text-2xl tracking-[-0.015em] text-[#18181B] transition-colors group-hover:text-[#A8543B] sm:text-3xl">
            {previous.title}
          </span>
          <span className="mt-1 font-mono text-xs text-[#6B6A65] tabular-nums">
            {previous.category} · {previous.year}
          </span>
        </Link>

        <Link
          href={`/work/${next.slug}`}
          className="group flex flex-col items-start border border-[#E6E3DC] bg-[#FAF9F6] p-6 transition-colors hover:border-[#18181B] sm:items-end sm:text-right"
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65] transition-colors group-hover:text-[#A8543B]">
            <span>Next Project · Plate {next.plateNumber}</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </span>
          <span className="mt-2 font-serif text-2xl tracking-[-0.015em] text-[#18181B] transition-colors group-hover:text-[#A8543B] sm:text-3xl">
            {next.title}
          </span>
          <span className="mt-1 font-mono text-xs text-[#6B6A65] tabular-nums">
            {next.category} · {next.year}
          </span>
        </Link>
      </nav>
    </article>
  );
}
