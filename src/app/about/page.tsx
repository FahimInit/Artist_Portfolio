import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { artistData } from "@/data/artist";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Elena Vance — commercial 2D illustrator partnering with editorial art directors, book publishers, and tactile brands.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
      {/* Portrait & Bio */}
      <section className="grid grid-cols-1 items-start gap-12 pt-16 pb-20 lg:grid-cols-12 lg:gap-16 lg:pt-24 lg:pb-24">
        <div className="lg:col-span-5">
          <div className="bg-[#F3F1EC] p-3 sm:p-4">
            <Image
              src={artistData.portrait.src}
              alt={artistData.portrait.alt}
              width={artistData.portrait.width}
              height={artistData.portrait.height}
              priority
              className="block h-auto w-full"
            />
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E6E3DC] pt-5 text-xs">
            <div>
              <dt className="uppercase tracking-[0.14em] text-[#6B6A65]">
                Studio
              </dt>
              <dd className="mt-1 text-[#18181B]">{artistData.location}</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[#6B6A65]">
                Booking
              </dt>
              <dd className="mt-1 text-[#18181B]">Q1 / Q2 2027</dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[#6B6A65]">
                Mediums
              </dt>
              <dd className="mt-1 text-[#18181B]">
                {artistData.primaryMediums}
              </dd>
            </div>
            <div>
              <dt className="uppercase tracking-[0.14em] text-[#6B6A65]">
                Inquiries
              </dt>
              <dd className="mt-1 text-[#18181B]">
                {artistData.representation}
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7 lg:pt-4">
          <p className="text-xs uppercase tracking-[0.16em] text-[#6B6A65]">
            About the Illustrator
          </p>

          <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#18181B] sm:text-5xl">
            {artistData.aboutHeadline}
          </h1>

          <div className="mt-8 space-y-5 text-base leading-relaxed text-[#6B6A65]">
            {artistData.bio.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#E6E3DC] pt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#18181B] transition-colors hover:text-[#A8543B]"
            >
              <span>Inquire About Availability</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link
              href="/work"
              className="text-sm text-[#6B6A65] transition-colors hover:text-[#18181B]"
            >
              View Portfolio Archive
            </Link>
          </div>
        </div>
      </section>

      {/* Selected Clients & Publications */}
      <Reveal>
        <section
          aria-labelledby="clients-heading"
          className="border-t border-[#E6E3DC] py-16 lg:py-24"
        >
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#6B6A65]">
                Collaborations
              </p>
              <h2
                id="clients-heading"
                className="mt-2 font-serif text-3xl tracking-[-0.02em] text-[#18181B] sm:text-4xl"
              >
                Selected Clients &amp; Publications
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#6B6A65]">
              Editorial periodicals, literary imprints, and craft-focused consumer
              brands.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-14">
            {artistData.clientGroups.map((group) => (
              <div
                key={group.category}
                className="border-t border-[#E6E3DC] pt-5"
              >
                <h3 className="text-xs uppercase tracking-[0.14em] text-[#A8543B]">
                  {group.category}
                </h3>
                <ul className="mt-4 space-y-2.5 text-base text-[#18181B]">
                  {group.clients.map((client) => (
                    <li key={client}>{client}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Commission Process & Licensing */}
      <Reveal>
        <section
          aria-labelledby="commission-process-heading"
          className="border-t border-[#E6E3DC] py-16 lg:py-24"
        >
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[#6B6A65]">
                Working Together
              </p>
              <h2
                id="commission-process-heading"
                className="mt-2 font-serif text-3xl tracking-[-0.02em] text-[#18181B] sm:text-4xl"
              >
                Commission Process
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#6B6A65]">
              Predictable milestones built around art director schedules and
              print press dates.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {artistData.commissionProcess.map((item) => (
              <div key={item.step} className="border-t border-[#E6E3DC] pt-5">
                <p className="text-xs font-medium tracking-[0.14em] text-[#A8543B] tabular-nums">
                  {item.step}
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#18181B]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6B6A65]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 border border-[#E6E3DC] bg-[#F3F1EC] p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs uppercase tracking-[0.16em] text-[#A8543B]">
                  Licensing &amp; Usage Rights
                </p>
                <h3 className="mt-1.5 font-serif text-2xl text-[#18181B]">
                  Transparent Commercial Terms
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[#6B6A65] lg:col-span-8">
                {artistData.licensingNote}
              </p>
            </div>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
