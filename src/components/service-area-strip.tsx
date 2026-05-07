import { MapPin, ShieldCheck } from "lucide-react";
import type { SiteContent } from "@/lib/site-content";

interface ServiceAreaStripProps {
  content: SiteContent;
}

export function ServiceAreaStrip({ content }: ServiceAreaStripProps) {
  return (
    <section
      data-polish="service-area-strip"
      className="border-y border-[#d8c99f] bg-[#f4ead5] px-5 py-6 sm:px-8"
      aria-label="Metro Atlanta service area and insurance support"
    >
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="flex gap-3">
          <div className="grid size-11 shrink-0 place-items-center rounded-md bg-[#111] text-[#d9aa3f]">
            <MapPin aria-hidden="true" className="size-5" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#9b6b19]">
              Metro Atlanta Response Area
            </p>
            <p className="mt-2 text-base font-black leading-7 text-[#111]">
              {content.serviceAreas.join(" • ")}
            </p>
          </div>
        </div>
        <div
          data-polish="insurance-support"
          className="flex gap-3 rounded-md border border-[#d0bc87] bg-white/70 p-4"
        >
          <ShieldCheck aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#b8872a]" />
          <p className="text-sm font-semibold leading-6 text-[#332d25]">
            {content.insuranceSupport} Claim or no claim, the first priority is
            stopping secondary damage.
          </p>
        </div>
      </div>
    </section>
  );
}
