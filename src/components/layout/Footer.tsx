import { artistData } from "@/data/artist";

export function Footer() {
  return (
    <footer className="border-t border-[#E6E3DC] bg-[#FAF9F6]">
      <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#6B6A65] sm:px-10 md:flex-row md:items-center lg:px-16">
        <div className="flex flex-wrap items-center gap-3">
          <span className="border border-[#E6E3DC] bg-[#F3F1EC] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#18181B]">
            Folio IV · 2026
          </span>
          <p>© 2026 {artistData.name}. All artwork rights reserved.</p>
        </div>

        <div className="flex items-center gap-6">
          {artistData.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#18181B]"
            >
              {social.label}
            </a>
          ))}
        </div>

        <p>Portfolio Concept — Designed &amp; Built by Fahim</p>
      </div>
    </footer>
  );
}
