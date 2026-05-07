import { AnimatedSection } from "@/components/animated-section";
import type { ProcessStep } from "@/lib/site-content";

interface ProcessSectionProps {
  steps: readonly ProcessStep[];
}

export function ProcessSection({ steps }: ProcessSectionProps) {
  return (
    <AnimatedSection
      id="process"
      className="bg-white px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-[#b8872a]">
            Response Process
          </p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-[#111] sm:text-5xl">
            Clear steps from emergency call to restored peace of mind.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step.title} className="relative border-l-4 border-[#b8872a] pl-5">
              <p className="font-mono text-sm font-black text-[#b41219]">
                0{index + 1}
              </p>
              <h3 className="mt-3 text-2xl font-black text-[#111]">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#4b453c]">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
