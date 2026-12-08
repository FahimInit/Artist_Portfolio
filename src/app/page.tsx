import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/work/ProjectCard";
import { artistData } from "@/data/artist";
import { getFeaturedProjects } from "@/data/projects";

export default function HomePage() {
  const featured = getFeaturedProjects();
  const [coast, tram, botanist, baker, fox, glasshouse] = featured;

  return (
    <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
      {/* Editorial Hero */}
      <section className="pt-16 pb-16 lg:pt-24 lg:pb-24">
        <p className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#6B6A65]">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#A8543B]"
          />
          <span>{artistData.availability}</span>
        </p>

        <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.06] tracking-[-0.02em] text-[#18181B] sm:text-5xl lg:text-[4rem]">
          {artistData.heroHeadline}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#6B6A65] sm:text-lg">
          {artistData.heroPositioning}
        </p>
      </section>

      {/* Selected Works — Asymmetric Editorial Grid */}
      <section
        aria-labelledby="selected-works-heading"
        className="border-t border-[#E6E3DC] py-16 lg:py-24"
      >
        <div className="mb-12 flex flex-wrap items-baseline justify-between gap-4 lg:mb-16">
          <div className="flex items-baseline gap-4">
            <h2
              id="selected-works-heading"
              className="font-serif text-3xl tracking-[-0.02em] text-[#18181B]"
            >
              Selected Works
            </h2>
            <span className="text-xs text-[#6B6A65] tabular-nums">
              06 Curated Commissions
            </span>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm text-[#6B6A65] transition-colors hover:text-[#18181B]"
          >
            <span>Explore Full Archive</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="space-y-16 md:space-y-24 lg:space-y-28">
          {/* Row 1: Portrait (5 cols) + Landscape (7 cols) */}
          {coast && tram && (
            <div className="grid grid-cols-1 items-start gap-y-16 md:grid-cols-12 md:gap-x-10 lg:gap-x-14">
              <Reveal className="md:col-span-5">
                <ProjectCard project={coast} priority />
              </Reveal>
              <Reveal delay={0.08} className="md:col-span-7 md:mt-16">
                <ProjectCard project={tram} priority />
              </Reveal>
            </div>
          )}

          {/* Row 2: Landscape (7 cols) + Portrait (5 cols) */}
          {baker && botanist && (
            <div className="grid grid-cols-1 items-start gap-y-16 md:grid-cols-12 md:gap-x-10 lg:gap-x-14">
              <Reveal className="md:col-span-7">
                <ProjectCard project={baker} />
              </Reveal>
              <Reveal delay={0.08} className="md:col-span-5 md:mt-12">
                <ProjectCard project={botanist} />
              </Reveal>
            </div>
          )}

          {/* Row 3: Portrait (5 cols) + Square (7 cols) */}
          {fox && glasshouse && (
            <div className="grid grid-cols-1 items-start gap-y-16 md:grid-cols-12 md:gap-x-10 lg:gap-x-14">
              <Reveal className="md:col-span-5">
                <ProjectCard project={fox} />
              </Reveal>
              <Reveal delay={0.08} className="md:col-span-7 md:mt-14">
                <ProjectCard project={glasshouse} />
              </Reveal>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Commission Callout */}
      <Reveal>
        <section className="border-t border-[#E6E3DC] py-20 lg:py-28">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs uppercase tracking-[0.16em] text-[#6B6A65]">
                Commissions &amp; Licensing
              </p>
              <h2 className="mt-4 max-w-2xl font-serif text-3xl leading-[1.12] tracking-[-0.02em] text-[#18181B] sm:text-4xl lg:text-[2.75rem]">
                Have an upcoming feature, jacket, or packaging brief for Q1/Q2
                2027?
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border-b border-[#18181B] pb-1 text-base font-medium text-[#18181B] transition-colors hover:border-[#A8543B] hover:text-[#A8543B]"
              >
                <span>Start a Commission Inquiry</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <a
                href={`mailto:${artistData.email}`}
                className="text-xs text-[#6B6A65] transition-colors hover:text-[#18181B]"
              >
                {artistData.email}
              </a>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
