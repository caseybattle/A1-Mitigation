import {
  CheckCircle2,
  Flame,
  Hammer,
  Home,
  PackageCheck,
  ShieldAlert,
  Sparkles,
  Waves,
  Wind,
} from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import type { Service } from "@/lib/site-content";

interface ServiceGridProps {
  services: readonly Service[];
}

const serviceIcons = [
  Waves,
  Wind,
  ShieldAlert,
  Flame,
  Sparkles,
  PackageCheck,
  Hammer,
  Home,
];

export function ServiceGrid({ services }: ServiceGridProps) {
  return (
    <AnimatedSection className="bg-[#fffaf0] px-5 py-20 sm:px-8 lg:py-28" delay={0.05}>
      <div id="services" className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#b8872a]">
            Our Services
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-[#111] sm:text-5xl">
            Fast response for the damage that spreads when it waits.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#3c3529]">
            A1 Mitigation focuses on urgent property damage work: extraction, drying,
            cleanup, remediation, and restoration coordination.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = serviceIcons[index] ?? CheckCircle2;

            return (
              <article
                key={service.title}
                data-polish="service-card"
                className="group relative overflow-hidden rounded-md border border-[#d6bd7b] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#b8872a] hover:shadow-xl hover:shadow-[#2a1b04]/10"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-[#b8872a]" />
                <div className="flex items-center justify-between gap-4">
                  <div className="grid size-12 place-items-center rounded-md bg-[#111] text-[#d9aa3f] transition group-hover:bg-[#b8872a] group-hover:text-white">
                    <Icon aria-hidden="true" className="size-6" />
                  </div>
                  <CheckCircle2 aria-hidden="true" className="size-5 text-[#b8872a]" />
                </div>
                <h3 className="mt-6 text-xl font-black text-[#111]">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#4b453c]">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
