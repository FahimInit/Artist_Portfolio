"use client";

import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Layers,
  ZoomIn,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { artistData } from "@/data/artist";
import type { Project } from "@/data/projects";

type PlateLayerMode = "final" | "sketch" | "color";

interface FlipState {
  targetIndex: number;
  direction: "next" | "prev";
}

interface InteractiveArtBookProps {
  projects: Project[];
  requestedIndex?: number | null;
  onActiveIndexChange?: (index: number) => void;
}

const LAYER_OPTIONS: { id: PlateLayerMode; label: string }[] = [
  { id: "sketch", label: "01 Pencil Rough" },
  { id: "color", label: "02 Color Script" },
  { id: "final", label: "03 Final Plate" },
];

export function InteractiveArtBook({
  projects,
  requestedIndex = null,
  onActiveIndexChange,
}: InteractiveArtBookProps) {
  // Spread 0 = Foreword, Spreads 1..6 = Projects 01..06, Spread 7 = Colophon
  const totalSpreads = projects.length + 2;
  const [currentIndex, setCurrentIndex] = useState(1);
  const [flipState, setFlipState] = useState<FlipState | null>(null);
  const [layerBySlug, setLayerBySlug] = useState<
    Record<string, PlateLayerMode>
  >({});
  const [activeSwatchBySlug, setActiveSwatchBySlug] = useState<
    Record<string, number>
  >({});
  const [loupeEnabled, setLoupeEnabled] = useState(false);
  const [loupePos, setLoupePos] = useState<{
    x: number;
    y: number;
    visible: boolean;
  }>({ x: 50, y: 50, visible: false });

  const prefersReducedMotion = useReducedMotion();
  const flipTimeoutRef = useRef<number | null>(null);

  const commitFlip = useCallback(
    (target: number) => {
      if (flipTimeoutRef.current !== null) {
        window.clearTimeout(flipTimeoutRef.current);
        flipTimeoutRef.current = null;
      }
      setCurrentIndex(target);
      setFlipState(null);
      setLoupePos((prev) => ({ ...prev, visible: false }));
      onActiveIndexChange?.(target);
    },
    [onActiveIndexChange]
  );

  const goToSpread = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(totalSpreads - 1, target));
      if (clamped === currentIndex || flipState !== null) return;

      if (prefersReducedMotion) {
        commitFlip(clamped);
        return;
      }

      const direction: "next" | "prev" =
        clamped > currentIndex ? "next" : "prev";
      setFlipState({ targetIndex: clamped, direction });

      if (flipTimeoutRef.current !== null) {
        window.clearTimeout(flipTimeoutRef.current);
      }
      flipTimeoutRef.current = window.setTimeout(() => {
        commitFlip(clamped);
      }, 720);
    },
    [currentIndex, flipState, totalSpreads, prefersReducedMotion, commitFlip]
  );

  const turnNext = useCallback(() => {
    if (currentIndex < totalSpreads - 1) {
      goToSpread(currentIndex + 1);
    }
  }, [currentIndex, totalSpreads, goToSpread]);

  const turnPrev = useCallback(() => {
    if (currentIndex > 0) {
      goToSpread(currentIndex - 1);
    }
  }, [currentIndex, goToSpread]);

  // Allow external Contact Sheet buttons to flip the book to a requested spread
  useEffect(() => {
    if (
      requestedIndex !== null &&
      requestedIndex !== undefined &&
      requestedIndex !== currentIndex
    ) {
      const id = window.setTimeout(() => {
        goToSpread(requestedIndex);
      }, 20);
      return () => window.clearTimeout(id);
    }
  }, [requestedIndex, currentIndex, goToSpread]);

  useEffect(() => {
    return () => {
      if (flipTimeoutRef.current !== null) {
        window.clearTimeout(flipTimeoutRef.current);
      }
    };
  }, []);

  // Keyboard navigation (ArrowLeft / ArrowRight)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === "ArrowRight") {
        turnNext();
      } else if (event.key === "ArrowLeft") {
        turnPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [turnNext, turnPrev]);

  const getSpreadLabel = (index: number) => {
    if (index === 0) return "Foreword";
    if (index === totalSpreads - 1) return "Colophon";
    return projects[index - 1]?.plateNumber ?? String(index).padStart(2, "0");
  };

  const getActiveLayerImage = (project: Project) => {
    const mode = layerBySlug[project.slug] ?? "final";
    if (mode === "sketch") {
      return {
        src: project.process[0].image,
        width: project.process[0].width,
        height: project.process[0].height,
        alt: project.process[0].alt,
        modeLabel: "01 Pencil Rough",
      };
    }
    if (mode === "color") {
      return {
        src: project.process[1].image,
        width: project.process[1].width,
        height: project.process[1].height,
        alt: project.process[1].alt,
        modeLabel: "02 Color Script",
      };
    }
    return {
      src: project.heroImage,
      width: project.width,
      height: project.height,
      alt: project.alt,
      modeLabel: "03 Final Plate",
    };
  };

  const renderLeftPage = (index: number, interactive = true) => {
    // Index 0: Foreword Ex-Libris
    if (index === 0) {
      return (
        <div className="paper-grain relative flex h-full flex-col justify-between p-7 lg:p-10">
          <div className="flex items-center justify-between border-b border-[#E6E3DC] pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6A65]">
            <span>Ex Libris · Edition IV</span>
            <span>pp. 02 — 03</span>
          </div>

          <div className="my-auto py-8">
            <div className="border border-[#E6E3DC] bg-[#F3F1EC] p-7 lg:p-9">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A8543B]">
                Archival Monograph
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-[1.05] tracking-[-0.02em] text-[#18181B]">
                Elena Vance
              </h2>
              <p className="mt-2 font-serif text-xl italic text-[#6B6A65]">
                Selected Commercial &amp; Studio Works, 2025–2026
              </p>

              <div className="mt-8 border-t border-[#E6E3DC] pt-5 font-mono text-[11px] leading-relaxed text-[#6B6A65]">
                <p>PORTLAND, OREGON · DAYLIGHT STUDIO</p>
                <p>EDITORIAL · CHARACTER · BOOK &amp; PACKAGING</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E6E3DC] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
            <span>Frontispiece</span>
            <span>600 DPI Archival Edition</span>
          </div>
        </div>
      );
    }

    // Index 7: Colophon Left
    if (index === totalSpreads - 1) {
      return (
        <div className="paper-grain relative flex h-full flex-col justify-between p-7 lg:p-10">
          <div className="flex items-center justify-between border-b border-[#E6E3DC] pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6A65]">
            <span>Studio Colophon</span>
            <span>pp. 16 — 17</span>
          </div>

          <div className="my-auto space-y-5 py-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A8543B]">
              Production Notes
            </p>
            <h2 className="font-serif text-3xl leading-[1.1] tracking-[-0.02em] text-[#18181B] lg:text-4xl">
              Crafted for print ink, uncoated stock &amp; editorial longevity.
            </h2>
            <p className="text-sm leading-relaxed text-[#6B6A65]">
              Every plate in Monograph IV is delivered with layered press
              separations, calibrated CMYK/Pantone swatches, and modular crop
              variants ready for art directors and packaging teams.
            </p>

            <div className="grid grid-cols-2 gap-4 border-t border-[#E6E3DC] pt-5 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
                  Primary Mediums
                </p>
                <p className="mt-1 text-[#18181B]">
                  {artistData.primaryMediums}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
                  Studio Base
                </p>
                <p className="mt-1 text-[#18181B]">{artistData.location}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E6E3DC] pt-3">
            {interactive ? (
              <button
                type="button"
                onClick={turnPrev}
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65] transition-colors hover:text-[#A8543B]"
              >
                <ArrowLeft className="h-3 w-3" strokeWidth={1.5} />
                <span>Back to Plate 06</span>
              </button>
            ) : (
              <span className="font-mono text-[10px] text-[#6B6A65]">
                Plate 06
              </span>
            )}
            <Link
              href="/about"
              className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#18181B] underline decoration-[#E6E3DC] underline-offset-4 hover:text-[#A8543B]"
            >
              Read Full Bio →
            </Link>
          </div>
        </div>
      );
    }

    // Indices 1..6: Project Verso Curatorial Folio
    const project = projects[index - 1];
    if (!project) return null;

    const currentLayer = layerBySlug[project.slug] ?? "final";
    const activeSwatchIndex = activeSwatchBySlug[project.slug] ?? 0;
    const activeSwatch = project.palette[activeSwatchIndex] ?? project.palette[0];

    return (
      <div className="paper-grain relative flex h-full flex-col justify-between p-7 lg:p-10">
        {/* Top Running Folio Bar */}
        <div className="flex items-center justify-between border-b border-[#E6E3DC] pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
          <span>Folio IV · {artistData.name}</span>
          <span className="tabular-nums">{project.folioPages}</span>
        </div>

        {/* Main Curatorial Content */}
        <div className="my-auto py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#A8543B] tabular-nums">
              <span>
                PLATE {project.plateNumber} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
            </span>
            <span className="font-mono text-[11px] text-[#6B6A65] tabular-nums">
              {project.category} · {project.year}
            </span>
          </div>

          <h2 className="mt-3 font-serif text-3xl leading-[1.06] tracking-[-0.02em] text-[#18181B] lg:text-[2.5rem]">
            {project.title}
          </h2>

          <p className="mt-1.5 text-xs text-[#6B6A65]">
            <span className="font-medium text-[#18181B]">{project.client}</span>{" "}
            — {project.role}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#6B6A65]">
            {project.summary}
          </p>

          <blockquote className="mt-4 border-l-2 border-[#A8543B]/60 pl-3.5 font-serif text-[17px] leading-snug italic text-[#18181B]">
            “{project.curatorNote}”
          </blockquote>

          {/* Interactive Pigment Swatches */}
          <div className="mt-5 border-t border-[#E6E3DC] pt-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
                Pigment Study
              </span>
              {activeSwatch && (
                <span className="font-mono text-[10px] text-[#18181B] tabular-nums">
                  {activeSwatch.name} · {activeSwatch.hex}
                </span>
              )}
            </div>

            <div className="mt-2.5 flex items-center gap-2.5">
              {project.palette.map((swatch, sIdx) => {
                const selected = sIdx === activeSwatchIndex;
                return (
                  <button
                    key={swatch.hex}
                    type="button"
                    disabled={!interactive}
                    onClick={() =>
                      setActiveSwatchBySlug((prev) => ({
                        ...prev,
                        [project.slug]: sIdx,
                      }))
                    }
                    aria-label={`${swatch.name} ${swatch.hex}`}
                    title={`${swatch.name} (${swatch.hex})`}
                    className={`h-6 w-6 rounded-full border transition-transform ${
                      selected
                        ? "scale-110 border-[#18181B] ring-2 ring-[#A8543B]/35 ring-offset-2 ring-offset-[#FAF9F6]"
                        : "border-[#DEDAD0] hover:scale-105"
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Interactive Process Layer Toggle */}
          <div className="mt-5 border-t border-[#E6E3DC] pt-4">
            <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
              <Layers className="h-3 w-3 text-[#A8543B]" strokeWidth={1.5} />
              <span>Inspect Studio Layer</span>
            </div>

            <div className="mt-2 flex flex-wrap gap-1.5">
              {LAYER_OPTIONS.map((option) => {
                const active = currentLayer === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    disabled={!interactive}
                    onClick={() =>
                      setLayerBySlug((prev) => ({
                        ...prev,
                        [project.slug]: option.id,
                      }))
                    }
                    className={`border px-2.5 py-1 font-mono text-[10px] tracking-wide transition-colors ${
                      active
                        ? "border-[#18181B] bg-[#18181B] text-[#FAF9F6]"
                        : "border-[#E6E3DC] bg-[#F3F1EC] text-[#6B6A65] hover:border-[#18181B] hover:text-[#18181B]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Footer & Page-Corner Turn Prev */}
        <div className="flex items-center justify-between border-t border-[#E6E3DC] pt-3">
          {interactive ? (
            <button
              type="button"
              onClick={turnPrev}
              aria-label="Flip to previous spread"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65] transition-colors hover:text-[#A8543B]"
            >
              <ArrowLeft className="h-3 w-3" strokeWidth={1.5} />
              <span>Prev</span>
            </button>
          ) : (
            <span className="font-mono text-[10px] text-[#6B6A65]">Prev</span>
          )}

          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#A8543B] transition-colors hover:text-[#18181B]"
          >
            <span>Open Full Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    );
  };

  const renderRightPage = (index: number, interactive = true) => {
    // Index 0: Foreword Right
    if (index === 0) {
      return (
        <div className="paper-grain relative flex h-full flex-col justify-between p-7 lg:p-10">
          <div className="flex items-center justify-between border-b border-[#E6E3DC] pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6A65]">
            <span>Curatorial Foreword</span>
            <span>Q1/Q2 2027</span>
          </div>

          <div className="my-auto space-y-5 py-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A8543B]">
              Curator’s Note
            </p>
            <h2 className="font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-[#18181B] lg:text-4xl">
              Six narrative worlds drawn between daylight ink and press-ready
              gouache.
            </h2>
            <p className="text-sm leading-relaxed text-[#6B6A65]">
              Compiled from recent magazine dispatches, literary character
              folios, and apothecary packaging editions painted in Portland,
              Oregon.
            </p>

            <div className="border-t border-[#E6E3DC] pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
                How to Explore This Book
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#6B6A65]">
                <li>
                  • Flip spreads via arrow keys, page corners, or the spine
                  index below.
                </li>
                <li>
                  • Switch between Pencil Rough, Color Script, and Final Plate
                  on any page.
                </li>
                <li>
                  • Activate the 2.2× Loupe on the right leaf to inspect
                  gouache brushwork.
                </li>
              </ul>
            </div>

            {interactive && (
              <button
                type="button"
                onClick={turnNext}
                className="inline-flex items-center gap-2 border border-[#18181B] bg-[#18181B] px-5 py-2.5 text-xs font-medium tracking-wide text-[#FAF9F6] transition-colors hover:border-[#A8543B] hover:bg-[#A8543B]"
              >
                <span>Turn to Plate 01</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[#E6E3DC] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
            <span>6 Commercial Plates</span>
            <span>Page 03 →</span>
          </div>
        </div>
      );
    }

    // Index 7: Colophon Right — Library Card
    if (index === totalSpreads - 1) {
      return (
        <div className="paper-grain relative flex h-full flex-col justify-between p-7 lg:p-10">
          <div className="flex items-center justify-between border-b border-[#E6E3DC] pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6B6A65]">
            <span>Commission Borrowing Card</span>
            <span>Endpaper</span>
          </div>

          <div className="my-auto py-6">
            <div className="border border-[#DEDAD0] bg-[#F3F1EC] p-6 lg:p-8">
              <div className="flex items-center justify-between gap-2 border-b border-[#DEDAD0] pb-3">
                <span className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8543B]">
                  ● Booking Q1/Q2 2027
                </span>
                <span className="shrink-0 whitespace-nowrap font-mono text-[10px] text-[#6B6A65]">
                  CARD NO. 0427
                </span>
              </div>

              <h3 className="mt-5 font-serif text-3xl leading-tight text-[#18181B]">
                Commission a New World
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6B6A65]">
                Accepting inquiries for editorial openers, illustrated book
                jackets, character development, and seasonal brand packaging.
              </p>

              <div className="mt-6 space-y-2 border-y border-[#DEDAD0] py-4 font-mono text-xs text-[#18181B]">
                <div className="flex justify-between">
                  <span className="text-[#6B6A65]">DIRECT DESK</span>
                  <span>{artistData.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B6A65]">RESPONSE</span>
                  <span>1–2 Business Days</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact#commission-form"
                  className="inline-flex items-center gap-2 whitespace-nowrap border border-[#18181B] bg-[#18181B] px-4 py-2.5 text-xs font-medium tracking-wide text-[#FAF9F6] transition-colors hover:border-[#A8543B] hover:bg-[#A8543B]"
                >
                  <span>Start Commission Brief</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center whitespace-nowrap border border-[#DEDAD0] bg-[#FAF9F6] px-3.5 py-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#18181B] transition-colors hover:border-[#18181B]"
                >
                  Full Archive →
                </Link>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-[#E6E3DC] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
            <span>End of Monograph IV</span>
            <span>{artistData.location}</span>
          </div>
        </div>
      );
    }

    // Indices 1..6: Tipped-In Artwork Plate + Loupe
    const project = projects[index - 1];
    if (!project) return null;
    const plateMedia = getActiveLayerImage(project);

    return (
      <div className="paper-grain relative flex h-full flex-col justify-between p-7 lg:p-10">
        {/* Top Running Bar + Loupe Toggle */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E6E3DC] pb-3">
          <span className="min-w-0 truncate font-mono text-[10px] uppercase tracking-[0.15em] text-[#6B6A65]">
            {project.editionStamp}
          </span>

          {interactive ? (
            <button
              type="button"
              onClick={() => setLoupeEnabled((prev) => !prev)}
              aria-pressed={loupeEnabled}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                loupeEnabled
                  ? "border-[#A8543B] bg-[#A8543B] text-[#FAF9F6]"
                  : "border-[#E6E3DC] bg-[#F3F1EC] text-[#6B6A65] hover:border-[#18181B] hover:text-[#18181B]"
              }`}
            >
              <ZoomIn className="h-3 w-3" strokeWidth={1.5} />
              <span>{loupeEnabled ? "Loupe: 2.2×" : "Loupe: Off"}</span>
            </button>
          ) : (
            <span className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
              {plateMedia.modeLabel}
            </span>
          )}
        </div>

        {/* Tipped-In Mat & True Aspect Artwork */}
        <div className="my-auto flex flex-1 items-center justify-center py-5">
          <div
            onMouseMove={(e) => {
              if (!interactive || !loupeEnabled) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              const y = ((e.clientY - rect.top) / rect.height) * 100;
              setLoupePos({
                x: Math.max(0, Math.min(100, x)),
                y: Math.max(0, Math.min(100, y)),
                visible: true,
              });
            }}
            onMouseLeave={() =>
              setLoupePos((prev) => ({ ...prev, visible: false }))
            }
            className={`relative flex max-h-[450px] items-center justify-center bg-[#F3F1EC] p-3.5 shadow-[inset_0_0_0_1px_#E6E3DC] ${
              interactive && loupeEnabled ? "cursor-crosshair" : ""
            }`}
          >
            <Image
              src={plateMedia.src}
              alt={plateMedia.alt}
              width={plateMedia.width}
              height={plateMedia.height}
              priority={index === 1}
              className="block max-h-[410px] w-auto max-w-full object-contain shadow-[0_2px_10px_rgba(24,24,27,0.08)]"
            />

            {/* Magnifier Lens */}
            {interactive && loupeEnabled && loupePos.visible && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute z-30 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#18181B] shadow-[0_10px_30px_rgba(24,24,27,0.28)]"
                style={{
                  left: `${loupePos.x}%`,
                  top: `${loupePos.y}%`,
                  backgroundImage: `url(${plateMedia.src})`,
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "240%",
                  backgroundPosition: `${loupePos.x}% ${loupePos.y}%`,
                }}
              />
            )}
          </div>
        </div>

        {/* Bottom Caption & Tactile Page-Corner Curl */}
        <div className="flex items-center justify-between border-t border-[#E6E3DC] pt-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
            Fig. {project.plateNumber} · {plateMedia.modeLabel}
          </span>

          {interactive && index < totalSpreads - 1 ? (
            <button
              type="button"
              onClick={turnNext}
              aria-label="Turn to next page"
              className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#18181B] transition-colors hover:text-[#A8543B]"
            >
              <span>Turn Page</span>
              <span className="inline-flex h-5 w-5 items-center justify-center border border-[#DEDAD0] bg-[#F3F1EC] transition-colors group-hover:border-[#A8543B] group-hover:bg-[#A8543B] group-hover:text-[#FAF9F6]">
                <ArrowRight className="h-3 w-3" strokeWidth={1.5} />
              </span>
            </button>
          ) : (
            <span className="font-mono text-[10px] text-[#6B6A65]">
              {project.folioPages}
            </span>
          )}
        </div>

        {/* Diagonal Corner Fold Cue */}
        {interactive && index < totalSpreads - 1 && (
          <button
            type="button"
            onClick={turnNext}
            tabIndex={-1}
            aria-hidden="true"
            title="Turn page"
            className="absolute right-0 bottom-0 h-8 w-8 cursor-pointer bg-gradient-to-tl from-[#E6E3DC] via-[#F3F1EC] to-transparent opacity-70 transition-all hover:h-11 hover:w-11 hover:opacity-100"
          />
        )}
      </div>
    );
  };

  // Determine which static sides show behind the 3D turning leaf
  const baseLeftIndex =
    flipState && flipState.direction === "prev"
      ? flipState.targetIndex
      : currentIndex;
  const baseRightIndex =
    flipState && flipState.direction === "next"
      ? flipState.targetIndex
      : currentIndex;

  // Mobile pan swipe handler
  const handleMobilePanEnd = (
    _event: PointerEvent | MouseEvent | TouchEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -50 && currentIndex < totalSpreads - 1) {
      turnNext();
    } else if (info.offset.x > 50 && currentIndex > 0) {
      turnPrev();
    }
  };

  const activeMobileProject =
    currentIndex >= 1 && currentIndex <= projects.length
      ? projects[currentIndex - 1]
      : null;

  return (
    <div data-testid="interactive-art-book">
      {/* Book Table Stage */}
      <div className="relative overflow-hidden border border-[#E6E3DC] bg-[#F3F1EC] p-3 sm:p-6 lg:p-8">
        {/* DESKTOP TWO-PAGE OPEN 3D BOOK */}
        <div className="perspective-book relative mx-auto hidden md:block">
          <div className="book-stack-shadow relative grid h-[640px] w-full grid-cols-2 border border-[#DEDAD0] bg-[#FAF9F6] lg:h-[670px]">
            {/* Top Center Bookmark Ribbon */}
            <div
              aria-hidden="true"
              className="clip-bookmark pointer-events-none absolute -top-1 left-1/2 z-40 h-7 w-3.5 -translate-x-1/2 bg-[#A8543B]"
            />

            {/* Center Spine Gutter Shadow */}
            <div
              aria-hidden="true"
              className="book-spine-shadow pointer-events-none absolute top-0 bottom-0 left-1/2 z-20 w-10 -translate-x-1/2"
            />

            {/* Base Left Page (Verso) */}
            <div className="relative h-full overflow-hidden border-r border-[#E6E3DC]">
              {renderLeftPage(baseLeftIndex, flipState === null)}
            </div>

            {/* Base Right Page (Recto) */}
            <div className="relative h-full overflow-hidden">
              {renderRightPage(baseRightIndex, flipState === null)}
            </div>

            {/* Active 3D Turning Page Leaf */}
            {flipState && flipState.direction === "next" && (
              <motion.div
                key={`flip-next-${currentIndex}-${flipState.targetIndex}`}
                initial={{ rotateY: 0 }}
                animate={{ rotateY: -180 }}
                transition={{
                  duration: 0.65,
                  ease: [0.645, 0.045, 0.355, 1],
                }}
                onAnimationComplete={() => commitFlip(flipState.targetIndex)}
                style={{ transformOrigin: "left center" }}
                className="preserve-3d pointer-events-none absolute top-0 left-1/2 z-30 h-full w-1/2"
              >
                <div className="backface-hidden absolute inset-0 overflow-hidden border-l border-[#E6E3DC] bg-[#FAF9F6] shadow-[-10px_0_30px_rgba(24,24,27,0.12)]">
                  {renderRightPage(currentIndex, false)}
                </div>
                <div
                  className="backface-hidden absolute inset-0 overflow-hidden border-r border-[#E6E3DC] bg-[#FAF9F6] shadow-[10px_0_30px_rgba(24,24,27,0.12)]"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  {renderLeftPage(flipState.targetIndex, false)}
                </div>
              </motion.div>
            )}

            {flipState && flipState.direction === "prev" && (
              <motion.div
                key={`flip-prev-${currentIndex}-${flipState.targetIndex}`}
                initial={{ rotateY: 0 }}
                animate={{ rotateY: 180 }}
                transition={{
                  duration: 0.65,
                  ease: [0.645, 0.045, 0.355, 1],
                }}
                onAnimationComplete={() => commitFlip(flipState.targetIndex)}
                style={{ transformOrigin: "right center" }}
                className="preserve-3d pointer-events-none absolute top-0 left-0 z-30 h-full w-1/2"
              >
                <div className="backface-hidden absolute inset-0 overflow-hidden border-r border-[#E6E3DC] bg-[#FAF9F6] shadow-[10px_0_30px_rgba(24,24,27,0.12)]">
                  {renderLeftPage(currentIndex, false)}
                </div>
                <div
                  className="backface-hidden absolute inset-0 overflow-hidden border-l border-[#E6E3DC] bg-[#FAF9F6] shadow-[-10px_0_30px_rgba(24,24,27,0.12)]"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  {renderRightPage(flipState.targetIndex, false)}
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* MOBILE BOUND SKETCHBOOK VIEW */}
        <motion.div
          onPanEnd={handleMobilePanEnd}
          className="relative overflow-hidden border border-[#DEDAD0] bg-[#FAF9F6] md:hidden"
        >
          {/* Left Stitched Binding Edge */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-2.5 border-r border-[#E6E3DC] bg-[#F3F1EC]"
          />

          {activeMobileProject ? (
            <div className="paper-grain space-y-5 p-5 pl-7">
              <div className="flex items-center justify-between border-b border-[#E6E3DC] pb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
                <span className="text-[#A8543B]">
                  PLATE {activeMobileProject.plateNumber} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </span>
                <span>{activeMobileProject.folioPages}</span>
              </div>

              <div className="bg-[#F3F1EC] p-2.5">
                {(() => {
                  const mobileMedia = getActiveLayerImage(activeMobileProject);
                  return (
                    <Image
                      src={mobileMedia.src}
                      alt={mobileMedia.alt}
                      width={mobileMedia.width}
                      height={mobileMedia.height}
                      priority={currentIndex === 1}
                      className="block h-auto w-full"
                    />
                  );
                })()}
              </div>

              <div>
                <h2 className="font-serif text-3xl leading-tight text-[#18181B]">
                  {activeMobileProject.title}
                </h2>
                <p className="mt-1 text-xs text-[#6B6A65]">
                  {activeMobileProject.client} · {activeMobileProject.category}{" "}
                  · {activeMobileProject.year}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#6B6A65]">
                  {activeMobileProject.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {LAYER_OPTIONS.map((option) => {
                  const active =
                    (layerBySlug[activeMobileProject.slug] ?? "final") ===
                    option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() =>
                        setLayerBySlug((prev) => ({
                          ...prev,
                          [activeMobileProject.slug]: option.id,
                        }))
                      }
                      className={`border px-2.5 py-1 font-mono text-[10px] ${
                        active
                          ? "border-[#18181B] bg-[#18181B] text-[#FAF9F6]"
                          : "border-[#E6E3DC] bg-[#F3F1EC] text-[#6B6A65]"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-[#E6E3DC] pt-3">
                <div className="flex items-center gap-2">
                  {activeMobileProject.palette.map((swatch) => (
                    <span
                      key={swatch.hex}
                      title={swatch.name}
                      className="inline-block h-4 w-4 rounded-full border border-[#DEDAD0]"
                      style={{ backgroundColor: swatch.hex }}
                    />
                  ))}
                </div>
                <Link
                  href={`/work/${activeMobileProject.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#A8543B]"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          ) : (
            <div className="pl-3">
              {currentIndex === 0
                ? renderRightPage(0, true)
                : renderRightPage(totalSpreads - 1, true)}
            </div>
          )}
        </motion.div>
      </div>

      {/* Spine Signature Navigation Bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E3DC] pb-5">
        <button
          type="button"
          onClick={turnPrev}
          disabled={currentIndex === 0 || flipState !== null}
          data-testid="book-prev-page"
          className="inline-flex items-center gap-2 border border-[#E6E3DC] bg-[#FAF9F6] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#18181B] transition-colors hover:border-[#18181B] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          <span>Previous Page</span>
        </button>

        {/* Page Signature Tabs */}
        <div
          role="tablist"
          aria-label="Art Book Spreads"
          className="flex flex-wrap items-center gap-1.5"
        >
          {Array.from({ length: totalSpreads }).map((_, idx) => {
            const active = currentIndex === idx;
            const label = getSpreadLabel(idx);
            return (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => goToSpread(idx)}
                className={`border px-2.5 py-1.5 font-mono text-[11px] tracking-wider transition-colors tabular-nums ${
                  active
                    ? "border-[#A8543B] bg-[#A8543B] text-[#FAF9F6]"
                    : "border-[#E6E3DC] bg-[#F3F1EC] text-[#6B6A65] hover:border-[#18181B] hover:text-[#18181B]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={turnNext}
          disabled={currentIndex === totalSpreads - 1 || flipState !== null}
          data-testid="book-next-page"
          className="inline-flex items-center gap-2 border border-[#18181B] bg-[#18181B] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[#FAF9F6] transition-colors hover:border-[#A8543B] hover:bg-[#A8543B] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span>Turn Page</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Subtle Active Spread Indicator */}
      <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
        <span className="inline-flex items-center gap-1.5">
          <BookOpen className="h-3 w-3 text-[#A8543B]" strokeWidth={1.5} />
          <span>
            Open Spread {String(currentIndex + 1).padStart(2, "0")} of{" "}
            {String(totalSpreads).padStart(2, "0")}
          </span>
        </span>
        <span className="hidden sm:inline">
          Use ← / → Arrow Keys or Click Page Corners to Flip
        </span>
      </div>
    </div>
  );
}
