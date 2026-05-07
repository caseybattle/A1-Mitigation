import { Phone } from "lucide-react";
import type { SiteContent } from "@/lib/site-content";

interface SiteHeaderProps {
  content: SiteContent;
}

export function SiteHeader({ content }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070707]/94 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="A1 Mitigation home">
          <span className="grid size-11 place-items-center rounded-md border border-[#b8872a] bg-white text-xl font-black text-black">
            A1
          </span>
          <span className="leading-none">
            <span className="block text-sm font-black uppercase tracking-[0.18em] text-[#d9aa3f]">
              Mitigation
            </span>
            <span className="mt-1 hidden text-xs font-semibold uppercase tracking-[0.18em] text-white/70 sm:block">
              24/7 Metro Atlanta
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-white/75 md:flex">
          <a className="transition hover:text-[#d9aa3f]" href="#services">
            Services
          </a>
          <a className="transition hover:text-[#d9aa3f]" href="#process">
            Process
          </a>
          <a className="transition hover:text-[#d9aa3f]" href="#about">
            About
          </a>
        </nav>

        <a
          href={content.phoneHref}
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-[#b41219] px-4 py-2 text-sm font-black text-white shadow-lg shadow-black/25 transition hover:bg-[#941117] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
        >
          <Phone aria-hidden="true" className="size-4" />
          <span className="hidden lg:inline">Call Now </span>
          {content.phoneDisplay}
        </a>
      </div>
    </header>
  );
}
