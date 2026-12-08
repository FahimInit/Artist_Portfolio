"use client";

import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { InteractiveArtBook } from "@/components/book/InteractiveArtBook";
import { Reveal } from "@/components/ui/Reveal";
import { artistData } from "@/data/artist";
import type { Project } from "@/data/projects";

interface HomeMonographProps {
  projects: Project[];
}

export function HomeMonograph({ projects }: HomeMonographProps) {
  const [requestedSpread, setRequestedSpread] = useState<number | null>(null);
  const [activeSpread, setActiveSpread] = useState(1);
  const bookSectionRef = useRef<HTMLElement | null>(null);

  const handleOpenPlateInBook = (plateIndex: number) => {
    const spreadIndex = plateIndex + 1;
    setRequestedSpread(spreadIndex);
    bookSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
      {/* Compact Monograph Masthead */}
      <section className="pt-10 pb-8 lg:pt-12 lg:pb-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#6B6A65]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#A8543B]"
              />
              <span>{artistData.availability}</span>
            </p>

            <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.06] tracking-[-0.02em] text-[#18181B] sm:text-5xl">
              {artistData.heroHeadline}
            </h1>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-[#6B6A65] lg:text-right">
              {artistData.heroPositioning}
            </p>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#A8543B] transition-colors hover:text-[#18181B]"
            >
              <span>Browse Full Plate Archive</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive 3D Open Art Book */}
      <section
        ref={bookSectionRef}
        aria-label="Interactive Illustration Monograph"
        className="scroll-mt-20 pb-16 lg:pb-20"
      >
        <InteractiveArtBook
          projects={projects}
          requestedIndex={requestedSpread}
          onActiveIndexChange={(idx) => {
            setActiveSpread(idx);
            setRequestedSpread(null);
          }}
        />
      </section>

      {/* Contact Sheet Index — All 06 Plates at a Glance */}
      <section
        aria-labelledby="contact-sheet-heading"
        className="border-t border-[#E6E3DC] py-16 lg:py-20"
      >
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <h2
              id="contact-sheet-heading"
              className="font-serif text-3xl tracking-[-0.02em] text-[#18181B]"
            >
              Plate Contact Sheet
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#6B6A65] tabular-nums">
              06 Plates · Monograph IV
            </span>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm text-[#6B6A65] transition-colors hover:text-[#18181B]"
          >
            <span>Open Gallery &amp; Curator Index</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => {
            const isOpenInBook = activeSpread === idx + 1;
            return (
              <Reveal key={project.slug} delay={idx * 0.04}>
                <article
                  data-testid={`project-card-${project.slug}`}
                  className={`group flex h-full flex-col justify-between border p-4 transition-colors ${
                    isOpenInBook
                      ? "border-[#A8543B] bg-[#F3F1EC]/65"
                      : "border-[#E6E3DC] bg-[#FAF9F6] hover:border-[#18181B]"
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
                      <span className="text-[#A8543B] tabular-nums">
                        NO. {project.plateNumber}
                      </span>
                      <span className="tabular-nums">
                        {project.category} · {project.year}
                      </span>
                    </div>

                    <Link
                      href={`/work/${project.slug}`}
                      className="block overflow-hidden bg-[#F3F1EC] p-3.5"
                    >
                      <div className="flex aspect-square items-center justify-center">
                        <Image
                          src={project.heroImage}
                          alt={project.alt}
                          width={project.width}
                          height={project.height}
                          className="max-h-full w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                    </Link>

                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-2xl leading-snug tracking-[-0.015em] text-[#18181B]">
                        <Link
                          href={`/work/${project.slug}`}
                          className="transition-colors hover:text-[#A8543B]"
                        >
                          {project.title}
                        </Link>
                      </h3>
                    </div>

                    <p className="mt-0.5 text-xs text-[#6B6A65]">
                      {project.client}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E6E3DC] pt-3">
                    <button
                      type="button"
                      onClick={() => handleOpenPlateInBook(idx)}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#18181B] transition-colors hover:text-[#A8543B]"
                    >
                      <BookOpen className="h-3 w-3" strokeWidth={1.5} />
                      <span>{isOpenInBook ? "Currently Open" : "Open in Book"}</span>
                    </button>

                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8543B] transition-colors hover:text-[#18181B]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3 w-3" strokeWidth={1.5} />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Bottom Commission Colophon Callout */}
      <Reveal>
        <section className="border-t border-[#E6E3DC] py-20 lg:py-24">
          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A8543B]">
                Commissions &amp; Commercial Licensing
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-[1.12] tracking-[-0.02em] text-[#18181B] sm:text-4xl lg:text-[2.75rem]">
                Have an upcoming feature, jacket, or packaging brief for Q1/Q2
                2027?
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3 md:col-span-4 md:items-end">
              <Link
                href="/contact#commission-form"
                className="inline-flex items-center gap-2 whitespace-nowrap border border-[#18181B] bg-[#18181B] px-6 py-3 text-sm font-medium text-[#FAF9F6] transition-colors hover:border-[#A8543B] hover:bg-[#A8543B]"
              >
                <span>Start a Commission Inquiry</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </Link>
              <a
                href={`mailto:${artistData.email}`}
                className="font-mono text-xs text-[#6B6A65] transition-colors hover:text-[#18181B]"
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
