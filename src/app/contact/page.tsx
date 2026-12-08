import type { Metadata } from "next";
import { CommissionForm } from "@/components/contact/CommissionForm";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { artistData } from "@/data/artist";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Commission inquiries, commercial licensing requests, and direct studio contact for Elena Vance.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-16">
      <div className="grid grid-cols-1 items-start gap-14 pt-16 pb-24 lg:grid-cols-12 lg:gap-16 lg:pt-24 lg:pb-32">
        {/* Direct Studio Contact */}
        <div className="lg:col-span-5">
          <p className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#6B6A65]">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#A8543B]"
            />
            <span>{artistData.availability}</span>
          </p>

          <h1 className="mt-5 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#18181B] sm:text-5xl">
            Commission Inquiries &amp; Direct Contact
          </h1>

          <p className="mt-5 text-sm leading-relaxed text-[#6B6A65] sm:text-base">
            For editorial features, book jackets, character development, or
            brand packaging commissions, share your brief directly or use the
            inquiry form.
          </p>

          <div className="mt-10 border-t border-[#E6E3DC] pt-6">
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6A65]">
              Direct Studio Email
            </p>
            <CopyEmailButton email={artistData.email} />
          </div>

          <dl className="mt-8 space-y-5 border-t border-[#E6E3DC] pt-6 text-sm">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#6B6A65]">
                Typical Response Window
              </dt>
              <dd className="mt-1 text-[#18181B]">
                {artistData.responseWindow}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#6B6A65]">
                Studio Timezone
              </dt>
              <dd className="mt-1 text-[#18181B]">
                {artistData.timezone} · {artistData.location}
              </dd>
            </div>

            <div>
              <dt className="text-[11px] uppercase tracking-[0.14em] text-[#6B6A65]">
                Elsewhere
              </dt>
              <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                {artistData.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#18181B] underline decoration-[#E6E3DC] underline-offset-4 transition-colors hover:text-[#A8543B] hover:decoration-[#A8543B]"
                  >
                    {social.label}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {/* Commission Form */}
        <div
          id="commission-form"
          className="border-t border-[#E6E3DC] pt-10 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14"
        >
          <p className="mb-6 text-xs uppercase tracking-[0.16em] text-[#6B6A65]">
            Project Brief Form
          </p>
          <CommissionForm />
        </div>
      </div>
    </div>
  );
}
