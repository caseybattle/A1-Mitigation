import { AnimatedSection } from "@/components/animated-section";
import type { SiteContent } from "@/lib/site-content";

interface OwnerStoryProps {
  content: SiteContent;
}

export function OwnerStory({ content }: OwnerStoryProps) {
  return (
    <AnimatedSection
      id="about"
      className="bg-[#f2ead9] px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#b8872a]">
            Mission & Owner Story
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-[#111] sm:text-5xl">
            A mitigation company built one client at a time.
          </h2>
        </div>
        <div className="space-y-6 text-lg leading-8 text-[#332d25]">
          <p>{content.mission}</p>
          <p>{content.ownerStory}</p>
          <p>{content.ownerPromise}</p>
          <p className="border-l-4 border-[#b8872a] pl-5 text-xl font-black italic text-[#111]">
            Allow us to earn your business.
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
}
