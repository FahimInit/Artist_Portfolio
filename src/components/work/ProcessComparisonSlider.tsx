"use client";

import { MoveHorizontal } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { ProcessStage } from "@/data/projects";

interface ProcessComparisonSliderProps {
  sketchStage: ProcessStage;
  colorStage: ProcessStage;
  finalStage: ProcessStage;
}

export function ProcessComparisonSlider({
  sketchStage,
  colorStage,
  finalStage,
}: ProcessComparisonSliderProps) {
  const [splitPercent, setSplitPercent] = useState(48);
  const [compareSource, setCompareSource] = useState<"sketch" | "color">(
    "sketch"
  );

  const beforeStage = compareSource === "sketch" ? sketchStage : colorStage;

  return (
    <div className="border border-[#E6E3DC] bg-[#F3F1EC] p-4 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8543B]">
            Interactive Studio Curtain
          </p>
          <p className="text-sm text-[#18181B]">
            Slide horizontally to peel back{" "}
            <span className="font-medium">{beforeStage.title}</span> against{" "}
            <span className="font-medium">{finalStage.title}</span>.
          </p>
        </div>

        <div
          role="group"
          aria-label="Choose process stage to compare"
          className="inline-flex border border-[#E6E3DC] bg-[#FAF9F6] p-0.5"
        >
          <button
            type="button"
            onClick={() => setCompareSource("sketch")}
            aria-pressed={compareSource === "sketch"}
            className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
              compareSource === "sketch"
                ? "bg-[#18181B] text-[#FAF9F6]"
                : "text-[#6B6A65] hover:text-[#18181B]"
            }`}
          >
            01 Rough Sketch
          </button>
          <button
            type="button"
            onClick={() => setCompareSource("color")}
            aria-pressed={compareSource === "color"}
            className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
              compareSource === "color"
                ? "bg-[#18181B] text-[#FAF9F6]"
                : "text-[#6B6A65] hover:text-[#18181B]"
            }`}
          >
            02 Color Script
          </button>
        </div>
      </div>

      {/* Layered Comparison Canvas */}
      <div className="relative mx-auto aspect-[4/3] max-h-[540px] w-full overflow-hidden border border-[#DEDAD0] bg-[#FAF9F6]">
        {/* Base Layer: Final Commercial Piece */}
        <Image
          src={finalStage.image}
          alt={finalStage.alt}
          width={finalStage.width}
          height={finalStage.height}
          className="h-full w-full object-contain"
        />

        {/* Clipped Overlay Layer: Sketch or Color Script */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden bg-[#FAF9F6]"
          style={{
            clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
          }}
        >
          <Image
            src={beforeStage.image}
            alt={beforeStage.alt}
            width={beforeStage.width}
            height={beforeStage.height}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Vertical Hairline Curtain Divider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 z-10 w-px bg-[#A8543B]"
          style={{ left: `${splitPercent}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#A8543B] bg-[#FAF9F6] text-[#A8543B] shadow-sm">
            <MoveHorizontal className="h-4 w-4" strokeWidth={1.5} />
          </div>
        </div>

        {/* Corner Labels */}
        <span className="pointer-events-none absolute top-3 left-3 border border-[#E6E3DC] bg-[#FAF9F6]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#18181B]">
          {beforeStage.step} · {beforeStage.title}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 border border-[#E6E3DC] bg-[#FAF9F6]/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8543B]">
          03 · Final Piece
        </span>

        {/* Interactive Range Input Covering Entire Stage for Smooth Drag & Accessibility */}
        <input
          type="range"
          min={0}
          max={100}
          value={splitPercent}
          onChange={(e) => setSplitPercent(Number(e.target.value))}
          aria-label="Compare process sketch and final artwork"
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65] tabular-nums">
        <span>Drag left / right across plate</span>
        <span>Split: {splitPercent}%</span>
      </div>
    </div>
  );
}
