import { Phone } from "lucide-react";
import type { SiteContent } from "@/lib/site-content";

interface ContactCtaProps {
  content: SiteContent;
}

export function ContactCta({ content }: ContactCtaProps) {
  return (
    <section className="bg-[#070707] px-5 py-16 text-white sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-[#b8872a] pt-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#d9aa3f]">
            Too Small for Claim? Call A1M.
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
            Water, fire, smoke, or mold damage in Metro Atlanta?
          </h2>
          <p className="mt-4 text-lg text-white/75">
            {content.insuranceSupport} Call first so the drying and documentation
            can start quickly.
          </p>
        </div>
        <a
          href={content.phoneHref}
          className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-[#b41219] px-6 py-3 text-lg font-black text-white shadow-xl shadow-black/30 transition hover:bg-[#941117] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
        >
          <Phone aria-hidden="true" className="size-5" />
          <span>
            <span className="block text-sm font-bold text-white/85">{content.phoneDisplay}</span>
            <span className="block">{content.primaryCta}</span>
          </span>
        </a>
      </div>
    </section>
  );
}
