import type { Metadata } from "next";
import { WorkGallery } from "@/components/work/WorkGallery";
import { getAllProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected commercial 2D illustration across editorial features, character design, book & packaging art, and personal studies.",
};

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
      <section className="pt-16 pb-10 lg:pt-24 lg:pb-14">
        <p className="text-xs uppercase tracking-[0.16em] text-[#6B6A65]">
          Portfolio Archive
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#18181B] sm:text-5xl">
          Selected Commercial &amp; Studio Works
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#6B6A65] sm:text-base">
          Filter by discipline or select any piece for a full-bleed inspection.
          Open any case study to review rough sketches, color scripts, and
          brushwork crops.
        </p>
      </section>

      <section className="pb-24 lg:pb-32">
        <WorkGallery projects={projects} />
      </section>
    </div>
  );
}
