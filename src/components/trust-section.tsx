import { Award, BadgeCheck, FileCheck2, Medal, ShieldCheck, Siren, Star } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import type { SiteContent } from "@/lib/site-content";

const icons = [Medal, ShieldCheck, Star, Award];

interface TrustSectionProps {
  content: SiteContent;
}

export function TrustSection({ content }: TrustSectionProps) {
  return (
    <AnimatedSection
      data-polish="premium-trust"
      className="bg-[#070707] px-5 py-20 text-white sm:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 rounded-md border border-[#d9aa3f]/50 bg-[#d9aa3f]/10 p-5">
          <p className="text-center text-sm font-black tracking-[0.16em] text-[#f7d890]">
            {content.proofLine}
          </p>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#d9aa3f]">
            Built on Service
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">
            Veteran-led mitigation with disciplined follow-through.
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {content.trustBadges.map((badge, index) => {
            const Icon = icons[index] ?? ShieldCheck;

            return (
              <div
                key={badge}
                className="rounded-md border border-white/12 bg-white/[0.06] p-5"
              >
                <Icon aria-hidden="true" className="size-7 text-[#d9aa3f]" />
                <p className="mt-4 text-lg font-black">{badge}</p>
              </div>
            );
          })}
        </div>
      </div>
      <div className="mx-auto mt-10 grid max-w-7xl gap-4 md:grid-cols-3">
        {content.proofPoints.map((point, index) => {
          const ProofIcon = [BadgeCheck, Siren, FileCheck2][index] ?? ShieldCheck;

          return (
            <article
              key={point.label}
              className="rounded-md border border-white/12 bg-white/[0.06] p-5"
            >
              <ProofIcon aria-hidden="true" className="size-6 text-[#d9aa3f]" />
              <p className="mt-5 font-mono text-2xl font-black text-white">{point.value}</p>
              <h3 className="mt-2 text-lg font-black">{point.label}</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">{point.description}</p>
            </article>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
