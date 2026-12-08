"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import type { PigmentSwatch } from "@/data/projects";

export function PigmentPaletteStrip({
  palette,
}: {
  palette: PigmentSwatch[];
}) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    if (!copiedHex) return;
    const id = window.setTimeout(() => setCopiedHex(null), 2000);
    return () => window.clearTimeout(id);
  }, [copiedHex]);

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
    } catch {
      setCopiedHex(hex);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      {palette.map((swatch) => {
        const isCopied = copiedHex === swatch.hex;
        return (
          <button
            key={swatch.hex}
            type="button"
            onClick={() => handleCopy(swatch.hex)}
            className="inline-flex items-center gap-2.5 border border-[#E6E3DC] bg-[#FAF9F6] px-3 py-1.5 text-left transition-colors hover:border-[#18181B]"
          >
            <span
              aria-hidden="true"
              className="inline-block h-4 w-4 rounded-full border border-[#DEDAD0]"
              style={{ backgroundColor: swatch.hex }}
            />
            <span className="text-xs text-[#18181B]">{swatch.name}</span>
            <span className="font-mono text-[10px] text-[#6B6A65] tabular-nums">
              {isCopied ? (
                <span className="inline-flex items-center gap-1 text-[#A8543B]">
                  <Check className="h-3 w-3" strokeWidth={1.5} />
                  Copied
                </span>
              ) : (
                swatch.hex
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
