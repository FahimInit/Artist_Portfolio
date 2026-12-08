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
  const [splitPercent, setSplitPercent] = useState(50);
  const [compareSource, setCompareSource] = useState<"sketch" | "color">(
    "sketch"
  );

  const beforeStage = compareSource === "sketch" ? sketchStage : colorStage;
  const isPortraitOrSquare = finalStage.width <= finalStage.height;

  return (
    <div className="border border-[#E6E3DC] bg-[#F3F1EC] p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#DEDAD0] pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A8543B]">
            Interactive Studio Curtain · Pixel-Registered Layers
          </p>
          <p className="mt-0.5 text-sm text-[#18181B]">
            Drag horizontally across the plate to peel back{" "}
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
            className={`whitespace-nowrap px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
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
            className={`whitespace-nowrap px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
              compareSource === "color"
                ? "bg-[#18181B] text-[#FAF9F6]"
                : "text-[#6B6A65] hover:text-[#18181B]"
            }`}
          >
            02 Color Script
          </button>
        </div>
      </div>

      {/* Exact Intrinsic Aspect Ratio Stage — Zero White Side Margins */}
      <div
        className={`relative mx-auto w-full overflow-hidden border border-[#DEDAD0] bg-[#FAF9F6] shadow-[0_4px_20px_rgba(24,24,27,0.08)] ${
          isPortraitOrSquare ? "max-w-[560px]" : "max-w-[880px]"
        }`}
        style={{
          aspectRatio: `${finalStage.width} / ${finalStage.height}`,
        }}
      >
        {/* Base Layer: Final Commercial Piece */}
        <Image
          src={finalStage.image}
          alt={finalStage.alt}
          width={finalStage.width}
          height={finalStage.height}
          className="block h-full w-full object-cover"
        />

        {/* Clipped Overlay Layer: Pixel-Aligned Sketch or Color Script */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden"
          style={{
            clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
          }}
        >
          <Image
            src={beforeStage.image}
            alt={beforeStage.alt}
            width={beforeStage.width}
            height={beforeStage.height}
            className="block h-full w-full object-cover"
          />
        </div>

        {/* Vertical Hairline Curtain Divider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 z-10 w-[1.5px] bg-[#A8543B]"
          style={{ left: `${splitPercent}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-[#A8543B] bg-[#FAF9F6] text-[#A8543B] shadow-sm">
            <MoveHorizontal className="h-4 w-4" strokeWidth={1.5} />
          </div>
        </div>

        {/* Corner Labels */}
        <span className="pointer-events-none absolute top-3 left-3 border border-[#E6E3DC] bg-[#FAF9F6]/92 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#18181B]">
          {beforeStage.step} · {beforeStage.title}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 border border-[#E6E3DC] bg-[#FAF9F6]/92 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A8543B]">
          03 · Final Piece
        </span>

        {/* Accessible Range Input Covering Entire Stage */}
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

      <div
        className={`mx-auto mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65] tabular-nums ${
          isPortraitOrSquare ? "max-w-[560px]" : "max-w-[880px]"
        }`}
      >
        <span>Drag left / right across plate</span>
        <span>Split: {splitPercent}%</span>
      </div>
    </div>
  );
}
