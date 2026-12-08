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
      <div className="grid grid-cols-1 items-stretch gap-12 pt-14 pb-24 lg:grid-cols-12 lg:gap-14 lg:pt-20 lg:pb-32">
        {/* Direct Studio Contact Dossier */}
        <div className="flex lg:col-span-5">
          <div className="flex w-full flex-col justify-between border border-[#E6E3DC] bg-[#F3F1EC] p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between border-b border-[#DEDAD0] pb-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
                <span className="text-[#A8543B]">Chapter IV · Commissions</span>
                <span>pp. 20 — 21</span>
              </div>

              <p className="mt-5 inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B6A65]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#A8543B]"
                />
                <span>{artistData.availability}</span>
              </p>

              <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#18181B] sm:text-[2.75rem]">
                Commission Inquiries &amp; Direct Contact
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-[#6B6A65]">
                For editorial features, book jackets, character development, or
                brand packaging commissions, share your brief directly or via
                the studio intake sheet.
              </p>

              <div className="mt-8 border-t border-[#DEDAD0] pt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
                  Direct Studio Email
                </p>
                <CopyEmailButton email={artistData.email} />
              </div>
            </div>

            <dl className="mt-8 space-y-5 border-t border-[#DEDAD0] pt-6 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
                  Typical Response Window
                </dt>
                <dd className="mt-1 text-[#18181B]">
                  {artistData.responseWindow}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
                  Studio Timezone
                </dt>
                <dd className="mt-1 text-[#18181B]">
                  {artistData.timezone} · {artistData.location}
                </dd>
              </div>

              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B6A65]">
                  Elsewhere
                </dt>
                <dd className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
                  {artistData.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#18181B] underline decoration-[#D4D0C7] underline-offset-4 transition-colors hover:text-[#A8543B] hover:decoration-[#A8543B]"
                    >
                      {social.label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Commission Form */}
        <div id="commission-form" className="lg:col-span-7">
          <CommissionForm />
        </div>
      </div>
    </div>
  );
}
